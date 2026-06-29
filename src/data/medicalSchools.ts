import { ProgramType, ApplicationType } from '../types';

export interface MedicalSchoolPreset {
  name: string;
  programType: ProgramType;
  applicationType: ApplicationType;
  primaryDeadline: string;
  secondaryDeadline: string;
  notes: string;
}

export const MEDICAL_SCHOOLS_PRESETS: MedicalSchoolPreset[] = [
  // AMCAS (MD)
  {
    name: 'Harvard Medical School',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-10-22',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Oct 22. Highly competitive. Typically requires 4 essay prompts including standard diversity and adversity essays.'
  },
  {
    name: 'Johns Hopkins School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 1. Requires complete course history pre-requisites. Typically has 4 secondary prompts.'
  },
  {
    name: 'Perelman School of Medicine at the University of Pennsylvania',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Focuses on research capabilities and leadership experience. Has 3 major secondary prompt essays.'
  },
  {
    name: 'University of California, San Francisco (UCSF) School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 1. Screen is conducted prior to secondary invitation. Typically has 2 concise essay prompts.'
  },
  {
    name: 'Columbia University Vagelos College of Physicians and Surgeons',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Includes standard and optional questions. Known for the 10-item hobbies/interests/activities short-answers.'
  },
  {
    name: 'Stanford University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-10-21',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Oct 21. Strong focus on research and innovation. Typically has 4-5 prompts with character counts.'
  },
  {
    name: 'Mayo Clinic Alix School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-01',
    secondaryDeadline: '2026-10-15',
    notes: 'Primary Deadline: Oct 1. Secondary Deadline: Oct 15. One of the earliest deadlines. Focus on service and academic excellence. Typically has 2-3 essay prompts.'
  },
  {
    name: 'NYU Grossman School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Offers full-tuition scholarships to all matriculants. Typically has 3 secondary prompts.'
  },
  {
    name: 'Duke University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Infamous for extensive secondary essays (typically 5-6 long essays). Start early!'
  },
  {
    name: 'Vanderbilt University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Typically has 3 prompts covering leadership, community engagement, and curriculum alignment.'
  },
  {
    name: 'University of Michigan Medical School',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Famous for its flexible clinical timeline. Has 3 secondary essay prompts.'
  },
  {
    name: 'Washington University School of Medicine in St. Louis',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Heavily rewards high MCAT and GPA. Typically has 3-4 standard secondary prompts.'
  },
  {
    name: 'Weill Cornell Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. NYC-based clinical and global health opportunities. Typically has 2-3 standard prompts.'
  },
  {
    name: 'Yale School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Famous "Yale System" of independent study. Typically has 3 prompts.'
  },
  {
    name: 'Emory University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Dec 1. Excellent public health and clinical training at Grady Memorial Hospital. Typically has 4-5 secondary prompts.'
  },
  {
    name: 'University of Chicago Pritzker School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-15',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 15. Secondary Deadline: Dec 1. Strong social justice and medical education focus. Typically has 3 unique prompts.'
  },
  {
    name: 'Northwestern University Feinberg School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Chicago-based research opportunities. Typically has 3 secondary prompts.'
  },
  {
    name: 'Icahn School of Medicine at Mount Sinai',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 1. Focuses heavily on advocacy, research, and humanities. Typically has 3 prompts.'
  },
  {
    name: 'Case Western Reserve University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Renowned Cleveland Clinic connection. Typically has 2 standard prompts.'
  },
  {
    name: 'University of Pittsburgh School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Top-tier clinical research in Pennsylvania. Typically has 4 short essay prompts.'
  },
  {
    name: 'David Geffen School of Medicine at UCLA',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 1. Broad clinical exposure in Southern California. Typically has 4 secondary prompts.'
  },
  {
    name: 'University of California, San Diego (UCSD) School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 1. High-caliber research and underserved medicine focuses. Typically has 3-4 essay prompts.'
  },
  {
    name: 'University of Washington School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Dec 1. Premier institution for the WWAMI region. Strong regional preference. Typically has 4 prompts.'
  },
  {
    name: 'Boston University Chobanian & Avedisian School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Strong service focus serving diverse urban communities. Typically has 3 secondary prompts.'
  },
  {
    name: 'Brown University Warren Alpert Medical School',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Small collaborative class size in Providence, RI. Typically has 3 secondary essay prompts.'
  },
  {
    name: 'Dartmouth College Geisel School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Focus on collaborative rural medicine and leadership. Typically has 2 standard secondary prompts.'
  },
  {
    name: 'Georgetown University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Emphasizes Cura Personalis (care of the whole person). Typically has 2 essay prompts.'
  },
  {
    name: 'Tufts University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Focuses on clinical competency and civic engagement. Typically has 2 essay prompts.'
  },
  {
    name: 'George Washington University School of Medicine and Health Sciences',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-15',
    secondaryDeadline: '2026-12-15',
    notes: 'Primary Deadline: Nov 15. Secondary Deadline: Dec 15. Capital-based medical training and health policy. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of North Carolina at Chapel Hill School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Heavily favors in-state residents. Focus on primary care and rural health. Typically 3 prompts.'
  },
  {
    name: 'University of Virginia School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Strong focus on clinical skill simulation and research. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of Maryland School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Favors in-state applicants. Focuses on biomedical research and public health. Typically has 2 prompts.'
  },
  {
    name: 'The Ohio State University College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Broad research and dual-degree programs. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of Cincinnati College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-15',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 15. Secondary Deadline: Dec 1. First-class pediatric oncology training via Cincinnati Childrens. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of Colorado School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-30',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 30. Outstanding wilderness medicine and global health tracks. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of Iowa Roy J. and Lucille A. Carver College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Top-tier rural medicine programs and research. Typically has 3 secondary prompts.'
  },
  {
    name: 'Oregon Health & Science University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Strong Pacific Northwest regional preference. Typically has 3 essay prompts.'
  },
  {
    name: 'University of Wisconsin School of Medicine and Public Health',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Promotes public health initiatives across Wisconsin. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of Minnesota Medical School',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Strong primary care and family medicine training. Typically has 2 secondary prompts.'
  },
  {
    name: 'Indiana University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-15',
    secondaryDeadline: '2026-12-15',
    notes: 'Primary Deadline: Nov 15. Secondary Deadline: Dec 15. Massive state-wide medical campus network. Typically has 2 concise essay prompts.'
  },
  {
    name: 'Medical College of Wisconsin',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Broad clinical exposure in Milwaukee. Typically has 2 standard secondary prompts.'
  },
  {
    name: 'Wayne State University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Exceptional clinical volume serving Detroit urban core. Typically has 3 secondary prompts.'
  },
  {
    name: 'Keck School of Medicine of USC',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Clinical training at massive LAC+USC medical complex. Typically has 3 secondary prompts.'
  },
  {
    name: 'UC Irvine School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Focuses on mission-driven, underserved medicine in Orange County. Typically has 3 prompts.'
  },
  {
    name: 'UC Davis School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Strong focus on primary care for northern California. Typically has 4 secondary prompts.'
  },
  {
    name: 'University of Miami Leonard M. Miller School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Broad diverse patient population exposure. Typically has 3 standard secondary prompts.'
  },
  {
    name: 'University of Florida College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Strong primary care and research focus in Gainesville. Typically has 2-3 secondary prompts.'
  },
  {
    name: 'USF Health Morsani College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2026-12-15',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Dec 15. Rapidly growing academic medical center in Tampa. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of Alabama at Birmingham Heersink School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Top clinical training hospital in the Southeast. Typically has 3 secondary prompts.'
  },
  {
    name: 'Tulane University School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Strong public health focus in New Orleans. Known for early secondary releases. Typically 3 prompts.'
  },
  {
    name: 'Albert Einstein College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Tuition-free starting 2024. Heavy community outreach in the Bronx. Typically has 3 prompts.'
  },
  {
    name: 'Rochester School of Medicine and Dentistry',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Biopsychosocial model of medical education. Typically has 2-3 secondary prompts.'
  },
  {
    name: 'Stony Brook University Renaissance School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Outstanding public clinical research on Long Island. Typically has 2 secondary prompts.'
  },
  {
    name: 'SUNY Downstate Health Sciences University College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Broad pathology exposure in Brooklyn. Typically has 2-3 standard secondary prompts.'
  },
  {
    name: 'SUNY Upstate Medical University College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Exceptional clinical training serving central NY. Typically has 2 standard secondary prompts.'
  },
  {
    name: 'University of Buffalo Jacobs School of Medicine and Biomedical Sciences',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-10-15',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Oct 15. Secondary Deadline: Nov 15. Clinical and research hubs in Buffalo, NY. Typically has 2-3 secondary prompts.'
  },
  {
    name: 'Temple University Lewis Katz School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Excellent trauma and urban clinical exposure in North Philly. Typically has 3 secondary prompts.'
  },
  {
    name: 'Drexel University College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Comprehensive community clinical opportunities. Typically has 3 secondary prompts.'
  },
  {
    name: 'Thomas Jefferson University Sidney Kimmel Medical College',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Collaborative, student-centric academic health center. Typically has 3 secondary prompts.'
  },
  {
    name: 'Rutgers New Jersey Medical School',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2026-12-15',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Dec 15. Strong primary care and community medicine in Newark. Typically has 3 secondary prompts.'
  },
  {
    name: 'Rutgers Robert Wood Johnson Medical School',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2026-12-15',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Dec 15. Excellent research and clinical pathways in Piscataway. Typically has 3 secondary prompts.'
  },
  {
    name: 'Hackensack Meridian School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2026-12-15',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Dec 15. Unique 3-year core curriculum option. Focus on social determinants of health. Typically 3 prompts.'
  },
  {
    name: 'Quinnipiac University Frank H. Netter MD School of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-12-01',
    secondaryDeadline: '2027-01-01',
    notes: 'Primary Deadline: Dec 1. Secondary Deadline: Jan 1. Strong primary care emphasis and state-of-the-art facilities in CT. Typically 3 prompts.'
  },
  {
    name: 'University of Vermont Larner College of Medicine',
    programType: 'MD',
    applicationType: 'AMCAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-12-01',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Dec 1. Highly student-centered active learning. Focus on rural healthcare. Typically has 2 prompts.'
  },

  // TMDSAS (Texas MD & DO)
  {
    name: 'UT Southwestern Medical School',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Heavy science and biomedical research focus in Dallas. Has 3 major secondary prompt essays.'
  },
  {
    name: 'McGovern Medical School at UTHealth Houston',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Clinical exposure in the worlds largest medical center (TMC). Typically has 2 secondary prompts.'
  },
  {
    name: 'Long School of Medicine (UT Health San Antonio)',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Strong community healthcare and clinical simulation. Typically has 2 secondary prompts.'
  },
  {
    name: 'John Sealy School of Medicine at UTMB (Galveston)',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Historical medical branch in Galveston. Outstanding global health options. Typically 2 prompts.'
  },
  {
    name: 'Dell Medical School at the University of Texas at Austin',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Unique "Growth Year" in the third year. Typically has 2 highly tailored secondary prompts.'
  },
  {
    name: 'Texas A&M University School of Medicine',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Focus on military medicine, rural health, and engineering. Typically has 3 secondary prompts.'
  },
  {
    name: 'Texas Tech University Health Sciences Center School of Medicine (Lubbock)',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Serves the massive West Texas population. Strong primary care and research. Typically 3 prompts.'
  },
  {
    name: 'Texas Tech University Health Sciences Center Paul L. Foster School of Medicine (El Paso)',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Unique border-health focus and Spanish language integration. Typically has 3 secondary prompts.'
  },
  {
    name: 'University of Houston Tilman J. Fertitta Family College of Medicine',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Dedicated to primary care and underserved communities in East Texas. Typically has 2 prompts.'
  },
  {
    name: 'Sam Houston State University College of Osteopathic Medicine',
    programType: 'DO',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Focus on primary osteopathic medicine in East Texas. Typically has 2 secondary prompts.'
  },
  {
    name: 'Texas College of Osteopathic Medicine (UNTHSC - Fort Worth)',
    programType: 'DO',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Premier public osteopathic institution in Fort Worth. Typically has 2 secondary prompts.'
  },
  {
    name: 'University of Texas Rio Grande Valley School of Medicine',
    programType: 'MD',
    applicationType: 'TMDSAS',
    primaryDeadline: '2026-11-01',
    secondaryDeadline: '2026-11-15',
    notes: 'Primary Deadline: Nov 1. Secondary Deadline: Nov 15. Focus on border health and health disparities in South Texas. Typically has 2 secondary prompts.'
  },

  // AACOMAS (DO)
  {
    name: 'Philadelphia College of Osteopathic Medicine (PCOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Historical osteopathic school. Extensive clinical rotation options. Typically 2 essay prompts.'
  },
  {
    name: 'Lake Erie College of Osteopathic Medicine (LECOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-04-01',
    secondaryDeadline: '2027-04-15',
    notes: 'Primary Deadline: Apr 1. Secondary Deadline: Apr 15. Largest medical school in the USA. Affordable tuition. Typically uses the LECOM AIS index/essay.'
  },
  {
    name: 'Chicago College of Osteopathic Medicine of Midwestern University (CCOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-01-01',
    secondaryDeadline: '2027-01-15',
    notes: 'Primary Deadline: Jan 1. Secondary Deadline: Jan 15. Excellent rotation sites in the Chicago metro. Typically has 2 standard secondary prompts.'
  },
  {
    name: 'Arizona College of Osteopathic Medicine of Midwestern University (AZCOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-01-01',
    secondaryDeadline: '2027-01-15',
    notes: 'Primary Deadline: Jan 1. Secondary Deadline: Jan 15. Outstanding clinical match rates and rigorous curriculum in Phoenix. Typically 2 prompts.'
  },
  {
    name: 'Kansas City University College of Osteopathic Medicine (KCU)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. Well-regarded DO school with campuses in Kansas City & Joplin. Typically has 2 secondary prompts.'
  },
  {
    name: 'Des Moines University College of Osteopathic Medicine',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. Premier Iowa osteopathic health center. Typically has 2 standard secondary prompts.'
  },
  {
    name: 'Rowan-Virtua School of Osteopathic Medicine',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. Top-ranked public DO program in NJ. Strong academic profile. Typically has 3 secondary prompts.'
  },
  {
    name: 'Touro University College of Osteopathic Medicine (California)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. SF Bay area clinical opportunities. Social justice & community service focus. Typically 3 prompts.'
  },
  {
    name: 'Touro College of Osteopathic Medicine (New York)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Campuses in Harlem & Middletown, NY. Serves urban underserved populations. Typically 2 prompts.'
  },
  {
    name: 'Western University of Health Sciences COMP (California)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. Highly competitive Southern California DO school in Pomona. Typically has 3 secondary prompts.'
  },
  {
    name: 'Western University of Health Sciences COMP-Northwest (Oregon)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. Excellent DO training in Lebanon, Oregon. Strong regional community focus. Typically 3 prompts.'
  },
  {
    name: 'Nova Southeastern University Dr. Kiran C. Patel College of Osteopathic Medicine',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. South Florida location. Outstanding dual degrees and international options. Typically 2 prompts.'
  },
  {
    name: 'Edward Via College of Osteopathic Medicine (VCOM - Virginia/Carolinas/Auburn/Louisiana)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Highly service-focused mission for rural and Appalachian areas. Typically 2 secondary prompts.'
  },
  {
    name: 'Rocky Vista University College of Osteopathic Medicine (RVUCOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-15',
    secondaryDeadline: '2027-03-30',
    notes: 'Primary Deadline: Mar 15. Secondary Deadline: Mar 30. Campuses in Colorado, Utah & Montana. Focus on military and wilderness medicine. Typically 2 prompts.'
  },
  {
    name: 'Campbell University Jerry M. Wallace School of Osteopathic Medicine',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Excellent rural North Carolina healthcare training. Typically has 2 standard secondary prompts.'
  },
  {
    name: 'Alabama College of Osteopathic Medicine (ACOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Excellent simulation center and primary care training in Dothan. Typically 2 secondary prompts.'
  },
  {
    name: 'Marian University College of Osteopathic Medicine (MU-COM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. Indianapolis location. Strong relationship with local clinical health networks. Typically 3 prompts.'
  },
  {
    name: 'Idaho College of Osteopathic Medicine (ICOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. State-of-the-art facility in Meridian, Idaho. Outstanding regional rotations. Typically 2 prompts.'
  },
  {
    name: 'William Carey University College of Osteopathic Medicine',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Dedicated to medically underserved areas in Mississippi and the Gulf South. Typically 2 prompts.'
  },
  {
    name: 'Liberty University College of Osteopathic Medicine (LUCOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Strong focus on primary care, osteopathic principles, and global service. Typically 2 prompts.'
  },
  {
    name: 'Burrell College of Osteopathic Medicine',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Border health and multicultural focus in Las Cruces, NM. Typically has 2 secondary prompts.'
  },
  {
    name: 'Pacific Northwest University of Health Sciences (PNWU)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-03-01',
    secondaryDeadline: '2027-03-15',
    notes: 'Primary Deadline: Mar 1. Secondary Deadline: Mar 15. Focused on training primary care osteopathic doctors for the NW WWAMI region. Typically 2 prompts.'
  },
  {
    name: 'A.T. Still University - Kirksville College of Osteopathic Medicine (KCOM)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. The founding school of osteopathic medicine (KCOM). Strong historical heritage. Typically 2 prompts.'
  },
  {
    name: 'A.T. Still University - School of Osteopathic Medicine in Arizona (SOMA)',
    programType: 'DO',
    applicationType: 'AACOMAS',
    primaryDeadline: '2027-02-01',
    secondaryDeadline: '2027-02-15',
    notes: 'Primary Deadline: Feb 1. Secondary Deadline: Feb 15. Unique community-focused training model with early clinical entry in CHCs. Typically 3 prompts.'
  },
];
