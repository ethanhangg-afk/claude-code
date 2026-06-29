import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// MIME body decoder for Gmail parts
function getEmailBody(payload: any): string {
  if (!payload) return "";
  if (payload.body && payload.body.data) {
    return Buffer.from(payload.body.data, "base64").toString("utf-8");
  }
  if (payload.parts) {
    for (const part of payload.parts) {
      if (part.mimeType === "text/plain" && part.body && part.body.data) {
        return Buffer.from(part.body.data, "base64").toString("utf-8");
      }
    }
    // Fallback to text/html
    for (const part of payload.parts) {
      if (part.mimeType === "text/html" && part.body && part.body.data) {
        return Buffer.from(part.body.data, "base64").toString("utf-8");
      }
      if (part.parts) {
        const nested = getEmailBody(part);
        if (nested) return nested;
      }
    }
  }
  return "";
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Sync Emails and parse via Gemini
  app.post("/api/sync-emails", async (req, res) => {
    const { accessToken, limit = 15 } = req.body;

    if (!accessToken) {
      res.status(400).json({ error: "accessToken is required" });
      return;
    }

    try {
      // 1. Search for application-related medical school emails in Gmail
      const query = "subject:(application OR admission OR secondary OR interview OR waitlist OR decision OR status OR AMCAS OR AACOMAS OR TMDSAS OR \"medical school\" OR \"med school\")";
      const listUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages?q=${encodeURIComponent(query)}&maxResults=${limit}`;
      
      const listResponse = await fetch(listUrl, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!listResponse.ok) {
        const errText = await listResponse.text();
        console.error("Gmail list error:", errText);
        res.status(listResponse.status).json({ error: `Gmail API list failed: ${errText}` });
        return;
      }

      const listData = await listResponse.json() as { messages?: Array<{ id: string; threadId: string }> };
      const messages = listData.messages || [];

      if (messages.length === 0) {
        res.json({ updates: [] });
        return;
      }

      // 2. Fetch full details of the messages in parallel
      const detailedMessages = await Promise.all(
        messages.map(async (msg) => {
          try {
            const detailUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=full`;
            const detailResponse = await fetch(detailUrl, {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            });

            if (!detailResponse.ok) {
              return null;
            }

            const detailData = await detailResponse.json() as any;
            const headers = detailData.payload?.headers || [];
            const subject = headers.find((h: any) => h.name?.toLowerCase() === "subject")?.value || "No Subject";
            const from = headers.find((h: any) => h.name?.toLowerCase() === "from")?.value || "Unknown Sender";
            const date = headers.find((h: any) => h.name?.toLowerCase() === "date")?.value || "Unknown Date";
            const snippet = detailData.snippet || "";
            const body = getEmailBody(detailData.payload);

            return {
              id: msg.id,
              subject,
              from,
              date,
              snippet,
              // Truncate email body to preserve tokens and focus on content
              body: body.substring(0, 1500),
            };
          } catch (e) {
            console.error(`Error fetching message ${msg.id}:`, e);
            return null;
          }
        })
      );

      // Filter out failed message fetches
      const validMessages = detailedMessages.filter((m) => m !== null);

      if (validMessages.length === 0) {
        res.json({ updates: [] });
        return;
      }

      // 3. Send detailed message info to Gemini for parsing
      const ai = getAi();
      const prompt = `
You are an expert medical school admissions coordinator AI.
Analyze the following list of emails and extract updates regarding medical school applications.
Only include actual medical schools (e.g. 'Johns Hopkins School of Medicine', 'Harvard Medical School', 'UT Southwestern', etc.). Do not include test prep, tutoring, advertisements, general listservs, generic newsletters, or general portals (like AMCAS or AACOMAS) unless the message specifically indicates a status update or action item for a particular medical school application.

For each email, extract:
- Unique Email ID
- The name of the medical school
- The type of the update (Must match exactly one of: SECONDARY_REQUEST, INTERVIEW_INVITE, DECISION_ACCEPTED, DECISION_REJECTED, DECISION_WAITLIST, STATUS_UPDATE, OTHER)
- A clean, professional, human-readable status description (e.g., "Secondary Application Requested", "Interview Invitation", "Admitted", "Waitlisted", "Rejected", "Application Complete / Under Review")
- A confidence level (decimal from 0.0 to 1.0) on whether this represents a real status update for that school.
- Key details (e.g., deadlines, date of interview, specific next steps)
- Action requirement: Is there an explicit deadline or action required? (boolean)
- Action Deadline (date in YYYY-MM-DD format if mentioned in the email, otherwise leave empty or omitted)
- Action Link (any specific application portal link or action link found in the email, otherwise leave empty or omitted)

List of emails:
${validMessages
  .map(
    (m, idx) => `
--- EMAIL #${idx + 1} ---
ID: ${m.id}
From: ${m.from}
Subject: ${m.subject}
Date: ${m.date}
Snippet: ${m.snippet}
Body snippet:
${m.body}
`
  )
  .join("\n")}
`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a professional assistant specialized in extracting medical school admissions details from emails.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              updates: {
                type: Type.ARRAY,
                description: "List of extracted medical school application updates from the emails.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    emailId: { type: Type.STRING, description: "The original email's unique ID." },
                    schoolName: { type: Type.STRING, description: "The clean name of the medical school (e.g. 'Yale School of Medicine')." },
                    updateType: { 
                      type: Type.STRING, 
                      description: "The type of the update. Must be one of: SECONDARY_REQUEST, INTERVIEW_INVITE, DECISION_ACCEPTED, DECISION_REJECTED, DECISION_WAITLIST, STATUS_UPDATE, OTHER.",
                    },
                    extractedStatus: { type: Type.STRING, description: "A clean, concise human-readable status matching the email (e.g., 'Interview Invitation', 'Secondary Received', 'Accepted', 'Waitlisted', 'Rejected', 'Under Review')." },
                    confidence: { type: Type.NUMBER, description: "Confidence score between 0.0 and 1.0." },
                    keyDetails: { type: Type.STRING, description: "Key details extracted (e.g., 'Secondary portal deadline: July 31', 'Interview dates offered: Oct 12, Oct 14')." },
                    sender: { type: Type.STRING, description: "The email sender address." },
                    date: { type: Type.STRING, description: "The date of the email." },
                    snippet: { type: Type.STRING, description: "A brief summary of the email context." },
                    actionRequired: { type: Type.BOOLEAN, description: "True if the email demands immediate user action (e.g., booking an interview, completing a secondary form, paying an app fee)." },
                    actionDeadline: { type: Type.STRING, description: "The deadline date in YYYY-MM-DD format if mentioned, otherwise leave empty." },
                    actionLink: { type: Type.STRING, description: "The link/URL to the portal or application action if mentioned, otherwise leave empty." }
                  },
                  required: [
                    "emailId",
                    "schoolName",
                    "updateType",
                    "extractedStatus",
                    "confidence",
                    "keyDetails",
                    "sender",
                    "date",
                    "snippet",
                    "actionRequired"
                  ]
                }
              }
            },
            required: ["updates"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini");
      }

      const parsedData = JSON.parse(responseText.trim());
      res.json(parsedData);
    } catch (error: any) {
      console.error("Sync emails error:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // API Route: Lookup school information (prompts & costs) via Gemini with Google Search grounding
  app.post("/api/lookup-school", async (req, res) => {
    const { schoolName } = req.body;

    if (!schoolName || !schoolName.trim()) {
      res.status(400).json({ error: "schoolName is required" });
      return;
    }

    try {
      const ai = getAi();
      const prompt = `Search the web to find:
1. The secondary application fee for "${schoolName}".
2. The primary application fee or standard application cost associated with applying to "${schoolName}" (e.g. AMCAS first school fee is $175, AACOMAS is $180, TMDSAS is $200 flat, or a direct fee).
3. The official secondary essay prompts for "${schoolName}" for the current or most recent application cycle. For each essay prompt, identify the precise text of the prompt and the maximum word count or character limit (convert to maximum words if it's specified as characters, e.g., 2000 characters is roughly 300-400 words, or just put the word count if given).
4. The official application portal URL or applicant login website for "${schoolName}" (e.g., secondary application portal, admissions portal, or status check login portal).

Ensure your answers are accurate and up-to-date by utilizing Google Search grounding. Return the results in the requested JSON structure.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an expert medical school admissions assistant. Use Google Search to retrieve current, real-world data about the school's fees, portal URL, and secondary essay prompts.",
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              primaryFee: { 
                type: Type.NUMBER, 
                description: "The primary application fee in dollars (e.g. 175 for AMCAS, 180 for AACOMAS, 200 for TMDSAS). Use a number." 
              },
              secondaryFee: { 
                type: Type.NUMBER, 
                description: "The school-specific secondary application fee in dollars (e.g., 100, 130). Use a number." 
              },
              portalUrl: {
                type: Type.STRING,
                description: "The official web URL of the applicant portal, secondary application portal, or admissions login page for this school. This must be a direct complete URL."
              },
              essays: {
                type: Type.ARRAY,
                description: "The list of official secondary essay prompts for this school.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    prompt: { 
                      type: Type.STRING, 
                      description: "The full, exact text of the essay prompt." 
                    },
                    maxWords: { 
                      type: Type.NUMBER, 
                      description: "The maximum word limit for the essay. If only a character limit is specified, estimate the word equivalent (e.g., divide characters by 6) and use that number, or set if explicitly mentioned." 
                    }
                  },
                  required: ["prompt"]
                }
              },
              notes: { 
                type: Type.STRING, 
                description: "Any additional useful application fee/prompt notes or interview cost tips discovered during search." 
              }
            },
            required: ["primaryFee", "secondaryFee", "portalUrl", "essays"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini lookup");
      }

      const parsedData = JSON.parse(responseText.trim());
      res.json(parsedData);
    } catch (error: any) {
      console.error("Lookup school error:", error);
      res.status(500).json({ error: error.message || "Failed to lookup school information" });
    }
  });

  // Serve Vite app or static assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

startServer();
