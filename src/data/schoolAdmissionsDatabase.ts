export interface StoredSchoolAdmissions {
  portalUrl: string;
  primaryFee: number;
  secondaryFee: number;
  essays: Array<{ prompt: string; maxWords?: number }>;
  notes?: string;
}

export const SCHOOL_ADMISSIONS_DATABASE: Record<string, StoredSchoolAdmissions> = {
  'Harvard Medical School': {
    portalUrl: 'https://amp.med.harvard.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'If you have already graduated or will graduate before matriculation, describe your activities since graduation.', maxWords: 500 },
      { prompt: 'If you have a chronological gap or delay in your education, please explain.', maxWords: 500 },
      { prompt: 'Describe any adversity or challenge you have faced and how you overcame it.', maxWords: 500 },
      { prompt: 'Describe an experience where you had to collaborate with others from different backgrounds.', maxWords: 500 }
    ],
    notes: 'Highly competitive. Harvard Admissions Portal uses the AMP system.'
  },
  'Johns Hopkins School of Medicine': {
    portalUrl: 'https://admissions.jhmi.edu/secondary/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Briefly describe your single most rewarding clinical experience.', maxWords: 250 },
      { prompt: 'Describe a challenge you faced and how you resolved it.', maxWords: 250 },
      { prompt: 'How do you plan to contribute to the diversity of the student body?', maxWords: 250 }
    ],
    notes: 'Requires complete prerequisite course entry on their custom secondary application portal.'
  },
  'Perelman School of Medicine at the University of Pennsylvania': {
    portalUrl: 'https://www.med.upenn.edu/admissions/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe a significant challenge, how you met it, and what you learned.', maxWords: 500 },
      { prompt: 'How will you contribute to the diversity of Penn Medicine?', maxWords: 500 }
    ],
    notes: 'Penn Medicine Secondary Portal is highly integrated with their active research directories.'
  },
  'University of California, San Francisco (UCSF) School of Medicine': {
    portalUrl: 'https://medschool.ucsf.edu/admissions',
    primaryFee: 175,
    secondaryFee: 95,
    essays: [
      { prompt: 'If you are not currently in school, describe your current activities.', maxWords: 500 },
      { prompt: 'UCSF is committed to diversity. Explain how your background prepares you.', maxWords: 500 }
    ],
    notes: 'Screens applicants first; secondaries are sent by invitation only.'
  },
  'Columbia University Vagelos College of Physicians and Surgeons': {
    portalUrl: 'https://www.vagelos.columbia.edu/education/academic-programs/md-program/admissions',
    primaryFee: 175,
    secondaryFee: 110,
    essays: [
      { prompt: 'Explain why Columbia Vagelos is a good fit for you.', maxWords: 300 },
      { prompt: 'Describe a personal challenge and how you handled it.', maxWords: 300 }
    ],
    notes: 'Admissions portal requires details on extracurricular hobbies.'
  },
  'Stanford University School of Medicine': {
    portalUrl: 'https://med-admissions.stanford.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe a time when you experienced failure or a significant setback.', maxWords: 250 },
      { prompt: 'What do you see as the most major challenge facing healthcare today?', maxWords: 250 },
      { prompt: 'How will you contribute to Stanford\'s diversity?', maxWords: 250 }
    ],
    notes: 'Strong research emphasis.'
  },
  'Mayo Clinic Alix School of Medicine': {
    portalUrl: 'https://college.mayo.edu/academics/school-of-medicine/',
    primaryFee: 175,
    secondaryFee: 120,
    essays: [
      { prompt: 'Why Mayo Clinic Alix School of Medicine?', maxWords: 300 },
      { prompt: 'Describe a clinical or community service experience that changed your perspective.', maxWords: 300 }
    ],
    notes: 'One of the earliest deadlines.'
  },
  'NYU Grossman School of Medicine': {
    portalUrl: 'https://apply.med.nyu.edu/',
    primaryFee: 175,
    secondaryFee: 120,
    essays: [
      { prompt: 'Describe a situation where you had to advocate for someone else.', maxWords: 400 },
      { prompt: 'What unique qualities or experiences will you bring to NYU?', maxWords: 400 }
    ],
    notes: 'Full-tuition scholarship for all accepted students.'
  },
  'Duke University School of Medicine': {
    portalUrl: 'https://medschool.duke.edu/education-programs/doctor-medicine-md-program',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe a community service project you led.', maxWords: 400 },
      { prompt: 'How do you define diversity, and how will you add to it?', maxWords: 400 }
    ],
    notes: 'Known for intensive secondary essay requirements.'
  },
  'Vanderbilt University School of Medicine': {
    portalUrl: 'https://medschool.vanderbilt.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe an experience where you had to interact with people from diverse backgrounds.', maxWords: 400 }
    ]
  },
  'University of Michigan Medical School': {
    portalUrl: 'https://medicine.umich.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe a major setback or challenge you faced.', maxWords: 400 }
    ]
  },
  'Washington University School of Medicine in St. Louis': {
    portalUrl: 'https://medicine.wustl.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe how your life experiences will enrich our community.', maxWords: 400 }
    ]
  },
  'Weill Cornell Medicine': {
    portalUrl: 'https://weill.cornell.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe a clinical or community service experience.', maxWords: 350 }
    ]
  },
  'Yale School of Medicine': {
    portalUrl: 'https://medicine.yale.edu/',
    primaryFee: 175,
    secondaryFee: 105,
    essays: [
      { prompt: 'Why Yale School of Medicine?', maxWords: 500 },
      { prompt: 'Describe a significant personal challenge.', maxWords: 500 }
    ]
  },
  'Emory University School of Medicine': {
    portalUrl: 'https://www.emory.edu/',
    primaryFee: 175,
    secondaryFee: 120,
    essays: [
      { prompt: 'What makes Emory a great fit for your training?', maxWords: 400 }
    ]
  },
  'University of Chicago Pritzker School of Medicine': {
    portalUrl: 'https://pritzker.uchicago.edu/',
    primaryFee: 175,
    secondaryFee: 85,
    essays: [
      { prompt: 'Why Pritzker?', maxWords: 300 }
    ]
  },
  'Northwestern University Feinberg School of Medicine': {
    portalUrl: 'https://www.feinberg.northwestern.edu/',
    primaryFee: 175,
    secondaryFee: 95,
    essays: [
      { prompt: 'Describe your interest in Northwestern.', maxWords: 400 }
    ]
  },
  'Icahn School of Medicine at Mount Sinai': {
    portalUrl: 'https://icahn.mssm.edu/',
    primaryFee: 175,
    secondaryFee: 110,
    essays: [
      { prompt: 'Describe how you intend to advocate for patients.', maxWords: 450 }
    ]
  },
  'Case Western Reserve University School of Medicine': {
    portalUrl: 'https://case.edu/medicine/',
    primaryFee: 175,
    secondaryFee: 90,
    essays: [
      { prompt: 'Describe a clinical experience.', maxWords: 400 }
    ]
  },
  'University of Pittsburgh School of Medicine': {
    portalUrl: 'https://www.medschool.pitt.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe a challenging situation and how you resolved it.', maxWords: 400 }
    ]
  },
  'David Geffen School of Medicine at UCLA': {
    portalUrl: 'https://medschool.ucla.edu/',
    primaryFee: 175,
    secondaryFee: 95,
    essays: [
      { prompt: 'Explain your commitment to medically underserved populations.', maxWords: 500 }
    ]
  },
  'University of California, San Diego (UCSD) School of Medicine': {
    portalUrl: 'https://medschool.ucsd.edu/',
    primaryFee: 175,
    secondaryFee: 105,
    essays: [
      { prompt: 'Describe an experience working in a diverse environment.', maxWords: 400 }
    ]
  },
  'University of Washington School of Medicine': {
    portalUrl: 'https://www.uwmedicine.org/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'How do you plan to practice medicine in the WWAMI region?', maxWords: 500 }
    ]
  },
  'Boston University Chobanian & Avedisian School of Medicine': {
    portalUrl: 'https://www.bumc.bu.edu/busm/',
    primaryFee: 175,
    secondaryFee: 110,
    essays: [
      { prompt: 'Why Boston University?', maxWords: 400 }
    ]
  },
  'Brown University Warren Alpert Medical School': {
    portalUrl: 'https://medical.brown.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe your interest in Brown Warren Alpert.', maxWords: 350 }
    ]
  },
  'Dartmouth College Geisel School of Medicine': {
    portalUrl: 'https://geiselmed.dartmouth.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe why Dartmouth is a fit for your career.', maxWords: 400 }
    ]
  },
  'Georgetown University School of Medicine': {
    portalUrl: 'https://som.georgetown.edu/',
    primaryFee: 175,
    secondaryFee: 130,
    essays: [
      { prompt: 'Describe how you will embody Cura Personalis at Georgetown.', maxWords: 500 }
    ]
  },
  'Tufts University School of Medicine': {
    portalUrl: 'https://medicine.tufts.edu/',
    primaryFee: 175,
    secondaryFee: 120,
    essays: [
      { prompt: 'Explain your commitment to medical humanities and research at Tufts.', maxWords: 400 }
    ]
  },
  'George Washington University School of Medicine and Health Sciences': {
    portalUrl: 'https://smhs.gwu.edu/',
    primaryFee: 175,
    secondaryFee: 130,
    essays: [
      { prompt: 'Describe your interest in George Washington University.', maxWords: 350 }
    ]
  },
  'University of North Carolina at Chapel Hill School of Medicine': {
    portalUrl: 'https://www.med.unc.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your commitment to serving the state of North Carolina.', maxWords: 400 }
    ]
  },
  'University of Virginia School of Medicine': {
    portalUrl: 'https://med.virginia.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe why you want to train at UVa.', maxWords: 400 }
    ]
  },
  'University of Maryland School of Medicine': {
    portalUrl: 'https://www.medschool.umaryland.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your interest in Maryland Medicine.', maxWords: 400 }
    ]
  },
  'The Ohio State University College of Medicine': {
    portalUrl: 'https://medicine.osu.edu/',
    primaryFee: 175,
    secondaryFee: 80,
    essays: [
      { prompt: 'Explain how OSU fits your research and clinical goals.', maxWords: 400 }
    ]
  },
  'University of Cincinnati College of Medicine': {
    portalUrl: 'https://med.uc.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe why you want to attend the University of Cincinnati.', maxWords: 350 }
    ]
  },
  'University of Colorado School of Medicine': {
    portalUrl: 'https://medschool.cuanschutz.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your interest in our Anschutz Medical Campus.', maxWords: 400 }
    ]
  },
  'University of Iowa Roy J. and Lucille A. Carver College of Medicine': {
    portalUrl: 'https://medicine.uiowa.edu/',
    primaryFee: 175,
    secondaryFee: 85,
    essays: [
      { prompt: 'Explain why Carver College of Medicine fits your vision.', maxWords: 400 }
    ]
  },
  'Oregon Health & Science University School of Medicine': {
    portalUrl: 'https://www.ohsu.edu/',
    primaryFee: 175,
    secondaryFee: 115,
    essays: [
      { prompt: 'Explain why OHSU is a great match for your clinical goals.', maxWords: 450 }
    ]
  },
  'University of Wisconsin School of Medicine and Public Health': {
    portalUrl: 'https://www.med.wisc.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain how you will support public health in Wisconsin.', maxWords: 400 }
    ]
  },
  'University of Minnesota Medical School': {
    portalUrl: 'https://med.umn.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Describe your interest in Minnesota Medicine.', maxWords: 350 }
    ]
  },
  'Indiana University School of Medicine': {
    portalUrl: 'https://medicine.iu.edu/',
    primaryFee: 175,
    secondaryFee: 80,
    essays: [
      { prompt: 'Explain your campus choices and connection to Indiana.', maxWords: 400 }
    ]
  },
  'Medical College of Wisconsin': {
    portalUrl: 'https://www.mcw.edu/',
    primaryFee: 175,
    secondaryFee: 90,
    essays: [
      { prompt: 'Why MCW?', maxWords: 300 }
    ]
  },
  'Wayne State University School of Medicine': {
    portalUrl: 'https://www.med.wayne.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your passion for serving urban Detroit communities.', maxWords: 450 }
    ]
  },
  'Keck School of Medicine of USC': {
    portalUrl: 'https://keck.usc.edu/',
    primaryFee: 175,
    secondaryFee: 110,
    essays: [
      { prompt: 'Describe why Keck School of Medicine is the right fit.', maxWords: 400 }
    ]
  },
  'UC Irvine School of Medicine': {
    portalUrl: 'https://www.som.uci.edu/',
    primaryFee: 175,
    secondaryFee: 95,
    essays: [
      { prompt: 'Describe how you will support the Orange County community.', maxWords: 400 }
    ]
  },
  'UC Davis School of Medicine': {
    portalUrl: 'https://health.ucdavis.edu/medschool/',
    primaryFee: 175,
    secondaryFee: 120,
    essays: [
      { prompt: 'Explain your commitment to Northern California primary care.', maxWords: 500 }
    ]
  },
  'University of Miami Leonard M. Miller School of Medicine': {
    portalUrl: 'https://www.med.miami.edu/',
    primaryFee: 175,
    secondaryFee: 95,
    essays: [
      { prompt: 'Explain why Miami Miller fits your goals.', maxWords: 350 }
    ]
  },
  'University of Florida College of Medicine': {
    portalUrl: 'https://med.ufl.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Why University of Florida?', maxWords: 350 }
    ]
  },
  'USF Health Morsani College of Medicine': {
    portalUrl: 'https://health.usf.edu/medicine/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your interest in Morsani.', maxWords: 400 }
    ]
  },
  'University of Alabama at Birmingham Heersink School of Medicine': {
    portalUrl: 'https://www.uab.edu/medicine/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Why UAB Medicine?', maxWords: 400 }
    ]
  },
  'Tulane University School of Medicine': {
    portalUrl: 'https://medicine.tulane.edu/',
    primaryFee: 175,
    secondaryFee: 125,
    essays: [
      { prompt: 'Describe why Tulane is the perfect match for you.', maxWords: 400 }
    ]
  },
  'Albert Einstein College of Medicine': {
    portalUrl: 'https://www.einsteinmed.edu/',
    primaryFee: 175,
    secondaryFee: 120,
    essays: [
      { prompt: 'Explain why Einstein in the Bronx is your prime choice.', maxWords: 450 }
    ]
  },
  'Rochester School of Medicine and Dentistry': {
    portalUrl: 'https://www.urmc.rochester.edu/education/md.aspx',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your connection to the Biopsychosocial Model.', maxWords: 400 }
    ]
  },
  'Stony Brook University Renaissance School of Medicine': {
    portalUrl: 'https://renaissance.stonybrookmedicine.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Why Stony Brook Renaissance?', maxWords: 350 }
    ]
  },
  'SUNY Downstate Health Sciences University College of Medicine': {
    portalUrl: 'https://www.downstate.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain why Brooklyn is an ideal place for your medical training.', maxWords: 400 }
    ]
  },
  'SUNY Upstate Medical University College of Medicine': {
    portalUrl: 'https://www.upstate.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your choice of SUNY Upstate.', maxWords: 350 }
    ]
  },
  'University of Buffalo Jacobs School of Medicine and Biomedical Sciences': {
    portalUrl: 'https://medicine.buffalo.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain why Buffalo Jacobs is a fit.', maxWords: 350 }
    ]
  },
  'Temple University Lewis Katz School of Medicine': {
    portalUrl: 'https://medicine.temple.edu/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your passion for serving North Philadelphia.', maxWords: 450 }
    ]
  },
  'Drexel University College of Medicine': {
    portalUrl: 'https://drexel.edu/medicine/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Why Drexel Medicine?', maxWords: 400 }
    ]
  },
  'Thomas Jefferson University Sidney Kimmel Medical College': {
    portalUrl: 'https://www.jefferson.edu/academics/colleges-schools-institutes/skmc.html',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Why Sidney Kimmel Medical College?', maxWords: 350 }
    ]
  },
  'Rutgers New Jersey Medical School': {
    portalUrl: 'https://njms.rutgers.edu/',
    primaryFee: 175,
    secondaryFee: 95,
    essays: [
      { prompt: 'Why New Jersey Medical School?', maxWords: 350 }
    ]
  },
  'Rutgers Robert Wood Johnson Medical School': {
    portalUrl: 'https://rwjms.rutgers.edu/',
    primaryFee: 175,
    secondaryFee: 95,
    essays: [
      { prompt: 'Why Robert Wood Johnson?', maxWords: 350 }
    ]
  },
  'Hackensack Meridian School of Medicine': {
    portalUrl: 'https://www.hmsom.org/',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your vision of addressing Social Determinants of Health.', maxWords: 450 }
    ]
  },
  'Quinnipiac University Frank H. Netter MD School of Medicine': {
    portalUrl: 'https://www.qu.edu/schools/medicine.html',
    primaryFee: 175,
    secondaryFee: 100,
    essays: [
      { prompt: 'Why Frank Netter MD School of Medicine?', maxWords: 350 }
    ]
  },
  'University of Vermont Larner College of Medicine': {
    portalUrl: 'https://www.med.uvm.edu/',
    primaryFee: 175,
    secondaryFee: 110,
    essays: [
      { prompt: 'Why University of Vermont Larner?', maxWords: 350 }
    ]
  },
  'UT Southwestern Medical School': {
    portalUrl: 'https://www.utsouthwestern.edu/education/medical-school/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Describe a significant adversity or hurdle you overcame.', maxWords: 400 }
    ]
  },
  'McGovern Medical School at UTHealth Houston': {
    portalUrl: 'https://med.uth.edu/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Describe why McGovern fits your goals.', maxWords: 400 }
    ]
  },
  'Long School of Medicine (UT Health San Antonio)': {
    portalUrl: 'https://lsom.uthscsa.edu/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Why Long School of Medicine?', maxWords: 350 }
    ]
  },
  'John Sealy School of Medicine at UTMB (Galveston)': {
    portalUrl: 'https://www.utmb.edu/jssom',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Why John Sealy School of Medicine?', maxWords: 350 }
    ]
  },
  'Dell Medical School at the University of Texas at Austin': {
    portalUrl: 'https://dellmed.utexas.edu/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Explain how you will lead innovation in healthcare.', maxWords: 400 }
    ]
  },
  'Texas A&M University School of Medicine': {
    portalUrl: 'https://medicine.tamu.edu/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Explain your fit with our mission (rural, military, or engineering health).', maxWords: 400 }
    ]
  },
  'Texas Tech University Health Sciences Center School of Medicine (Lubbock)': {
    portalUrl: 'https://www.ttuhsc.edu/medicine/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Why Lubbock?', maxWords: 350 }
    ]
  },
  'Texas Tech University Health Sciences Center Paul L. Foster School of Medicine (El Paso)': {
    portalUrl: 'https://elpaso.ttuhsc.edu/foster/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Explain your interest in border health in El Paso.', maxWords: 400 }
    ]
  },
  'University of Houston Tilman J. Fertitta Family College of Medicine': {
    portalUrl: 'https://www.uh.edu/medicine/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Explain your passion for primary care.', maxWords: 400 }
    ]
  },
  'Sam Houston State University College of Osteopathic Medicine': {
    portalUrl: 'https://www.shsu.edu/academics/osteopathic-medicine/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Explain your osteopathic goals.', maxWords: 400 }
    ]
  },
  'Texas College of Osteopathic Medicine (UNTHSC - Fort Worth)': {
    portalUrl: 'https://www.unthsc.edu/texas-college-of-osteopathic-medicine/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Why TCOM?', maxWords: 350 }
    ]
  },
  'University of Texas Rio Grande Valley School of Medicine': {
    portalUrl: 'https://www.utrgv.edu/school-of-medicine/',
    primaryFee: 200,
    secondaryFee: 0,
    essays: [
      { prompt: 'Describe your passion for serving the Rio Grande Valley.', maxWords: 400 }
    ]
  },
  'Philadelphia College of Osteopathic Medicine (PCOM)': {
    portalUrl: 'https://www.pcom.edu/',
    primaryFee: 180,
    secondaryFee: 75,
    essays: [
      { prompt: 'Explain how your background aligns with PCOM\'s mission.', maxWords: 400 }
    ]
  },
  'Lake Erie College of Osteopathic Medicine (LECOM)': {
    portalUrl: 'https://lecom.edu/',
    primaryFee: 180,
    secondaryFee: 50,
    essays: [
      { prompt: 'Explain your choice of LECOM and osteopathic medicine.', maxWords: 400 }
    ]
  },
  'Chicago College of Osteopathic Medicine of Midwestern University (CCOM)': {
    portalUrl: 'https://www.midwestern.edu/academics/degrees-and-programs/doctor-of-osteopathic-medicine-il',
    primaryFee: 180,
    secondaryFee: 60,
    essays: [
      { prompt: 'Why Chicago College of Osteopathic Medicine?', maxWords: 350 }
    ]
  },
  'Arizona College of Osteopathic Medicine of Midwestern University (AZCOM)': {
    portalUrl: 'https://www.midwestern.edu/academics/degrees-and-programs/doctor-of-osteopathic-medicine-az',
    primaryFee: 180,
    secondaryFee: 60,
    essays: [
      { prompt: 'Why Arizona College of Osteopathic Medicine?', maxWords: 350 }
    ]
  },
  'Kansas City University College of Osteopathic Medicine (KCU)': {
    portalUrl: 'https://www.kansascity.edu/',
    primaryFee: 180,
    secondaryFee: 60,
    essays: [
      { prompt: 'Why Kansas City University?', maxWords: 350 }
    ]
  },
  'Des Moines University College of Osteopathic Medicine': {
    portalUrl: 'https://www.dmu.edu/com/',
    primaryFee: 180,
    secondaryFee: 50,
    essays: [
      { prompt: 'Why Des Moines University?', maxWords: 350 }
    ]
  },
  'Rowan-Virtua School of Osteopathic Medicine': {
    portalUrl: 'https://som.rowan.edu/',
    primaryFee: 180,
    secondaryFee: 80,
    essays: [
      { prompt: 'Why Rowan-Virtua SOM?', maxWords: 350 }
    ]
  },
  'Touro University College of Osteopathic Medicine (California)': {
    portalUrl: 'https://tu.edu/',
    primaryFee: 180,
    secondaryFee: 100,
    essays: [
      { prompt: 'Explain your commitment to social justice at Touro.', maxWords: 400 }
    ]
  },
  'Touro College of Osteopathic Medicine (New York)': {
    portalUrl: 'https://tourocom.touro.edu/',
    primaryFee: 180,
    secondaryFee: 100,
    essays: [
      { prompt: 'Why Touro College of Osteopathic Medicine in NY?', maxWords: 350 }
    ]
  },
  'Western University of Health Sciences COMP (California)': {
    portalUrl: 'https://www.westernu.edu/osteopathic-medicine/',
    primaryFee: 180,
    secondaryFee: 65,
    essays: [
      { prompt: 'Why Western University COMP?', maxWords: 350 }
    ]
  },
  'Western University of Health Sciences COMP-Northwest (Oregon)': {
    portalUrl: 'https://compnorthwest.westernu.edu/',
    primaryFee: 180,
    secondaryFee: 65,
    essays: [
      { prompt: 'Why COMP-Northwest?', maxWords: 350 }
    ]
  },
  'Nova Southeastern University Dr. Kiran C. Patel College of Osteopathic Medicine': {
    portalUrl: 'https://osteopathic.nova.edu/',
    primaryFee: 180,
    secondaryFee: 50,
    essays: [
      { prompt: 'Why Nova Southeastern?', maxWords: 350 }
    ]
  },
  'Edward Via College of Osteopathic Medicine (VCOM - Virginia/Carolinas/Auburn/Louisiana)': {
    portalUrl: 'https://www.vcom.edu/',
    primaryFee: 180,
    secondaryFee: 50,
    essays: [
      { prompt: 'Why VCOM and rural healthcare?', maxWords: 400 }
    ]
  },
  'Rocky Vista University College of Osteopathic Medicine (RVUCOM)': {
    portalUrl: 'https://www.rvu.edu/com/',
    primaryFee: 180,
    secondaryFee: 60,
    essays: [
      { prompt: 'Why Rocky Vista University?', maxWords: 350 }
    ]
  },
  'Campbell University Jerry M. Wallace School of Osteopathic Medicine': {
    portalUrl: 'https://www.campbell.edu/medicine/',
    primaryFee: 180,
    secondaryFee: 50,
    essays: [
      { prompt: 'Why Campbell University?', maxWords: 350 }
    ]
  },
  'Alabama College of Osteopathic Medicine (ACOM)': {
    portalUrl: 'https://www.acom.edu/',
    primaryFee: 180,
    secondaryFee: 50,
    essays: [
      { prompt: 'Why Alabama College of Osteopathic Medicine?', maxWords: 350 }
    ]
  },
  'Marian University College of Osteopathic Medicine (MU-COM)': {
    portalUrl: 'https://www.marian.edu/osteopathic-medicine',
    primaryFee: 180,
    secondaryFee: 75,
    essays: [
      { prompt: 'Why Marian University?', maxWords: 350 }
    ]
  },
  'Idaho College of Osteopathic Medicine (ICOM)': {
    portalUrl: 'https://www.idahocom.org/',
    primaryFee: 180,
    secondaryFee: 65,
    essays: [
      { prompt: 'Why Idaho College of Osteopathic Medicine?', maxWords: 350 }
    ]
  },
  'William Carey University College of Osteopathic Medicine': {
    portalUrl: 'https://www.wmcarey.edu/school/osteopathic-medicine',
    primaryFee: 180,
    secondaryFee: 60,
    essays: [
      { prompt: 'Why William Carey University?', maxWords: 350 }
    ]
  },
  'Liberty University College of Osteopathic Medicine (LUCOM)': {
    portalUrl: 'https://www.liberty.edu/lucom/',
    primaryFee: 180,
    secondaryFee: 80,
    essays: [
      { prompt: 'Why Liberty University?', maxWords: 350 }
    ]
  },
  'Burrell College of Osteopathic Medicine': {
    portalUrl: 'https://burrell.edu/',
    primaryFee: 180,
    secondaryFee: 80,
    essays: [
      { prompt: 'Why Burrell College of Osteopathic Medicine?', maxWords: 350 }
    ]
  },
  'Pacific Northwest University of Health Sciences (PNWU)': {
    portalUrl: 'https://www.pnwu.edu/',
    primaryFee: 180,
    secondaryFee: 75,
    essays: [
      { prompt: 'Why Pacific Northwest University?', maxWords: 350 }
    ]
  },
  'A.T. Still University - Kirksville College of Osteopathic Medicine (KCOM)': {
    portalUrl: 'https://www.atsu.edu/kcom/',
    primaryFee: 180,
    secondaryFee: 70,
    essays: [
      { prompt: 'Why Kirksville College of Osteopathic Medicine?', maxWords: 350 }
    ]
  },
  'A.T. Still University - School of Osteopathic Medicine in Arizona (SOMA)': {
    portalUrl: 'https://www.atsu.edu/soma/',
    primaryFee: 180,
    secondaryFee: 70,
    essays: [
      { prompt: 'Why School of Osteopathic Medicine in Arizona?', maxWords: 350 }
    ]
  },
  'St. George\'s University School of Medicine (SGU)': {
    portalUrl: 'https://www.sgu.edu/',
    primaryFee: 0,
    secondaryFee: 0,
    essays: [
      { prompt: 'Describe why you are choosing to apply to St. George\'s University School of Medicine and how it aligns with your medical education aspirations.', maxWords: 500 },
      { prompt: 'Describe any significant adversity or challenges you have faced and how you overcame them to pursue your dream of becoming a physician.', maxWords: 500 }
    ],
    notes: 'Located in Grenada. No secondary fee for standard direct applications.'
  },
  'Ross University School of Medicine': {
    portalUrl: 'https://medical.rossu.edu/',
    primaryFee: 0,
    secondaryFee: 0,
    essays: [
      { prompt: 'Why is Ross University School of Medicine the right fit for your medical education and career goals?', maxWords: 500 },
      { prompt: 'Please describe your clinical exposure, volunteer service, or other experiences that have prepared you for medical school.', maxWords: 500 }
    ],
    notes: 'Located in Barbados. Direct application portal with rolling admissions.'
  },
  'American University of the Caribbean School of Medicine (AUC)': {
    portalUrl: 'https://www.aucmed.edu/',
    primaryFee: 0,
    secondaryFee: 0,
    essays: [
      { prompt: 'Please describe your journey towards choosing medicine and how the unique environment at AUC fits into your aspirations.', maxWords: 500 },
      { prompt: 'Describe how your personal background, resilience, or life experiences will contribute to the diversity and community of AUC.', maxWords: 500 }
    ],
    notes: 'Located in Sint Maarten. Direct application portal with rolling admissions.'
  },
  'Saba University School of Medicine': {
    portalUrl: 'https://www.saba.edu/',
    primaryFee: 0,
    secondaryFee: 0,
    essays: [
      { prompt: 'Describe your determination and readiness to study medicine in a rigorous, unique island setting like Saba.', maxWords: 500 },
      { prompt: 'Share a personal experience where you demonstrated adaptability or resilience when faced with an unexpected change.', maxWords: 500 }
    ],
    notes: 'Located in Saba. Small class sizes and intensive clinical training.'
  }
};

/**
 * Returns preset or guessed application details for a school offline
 */
export function getOfflineSchoolAdmissions(schoolName: string): StoredSchoolAdmissions {
  const normalized = schoolName.trim();
  
  // Direct match
  if (SCHOOL_ADMISSIONS_DATABASE[normalized]) {
    return SCHOOL_ADMISSIONS_DATABASE[normalized];
  }
  
  // Partial fuzzy case-insensitive match
  const lowerName = normalized.toLowerCase();
  for (const [key, value] of Object.entries(SCHOOL_ADMISSIONS_DATABASE)) {
    if (key.toLowerCase().includes(lowerName) || lowerName.includes(key.toLowerCase())) {
      return value;
    }
  }

  // Guess the application portal URL and supply generic values for standard fees/prompts
  const query = encodeURIComponent(`${normalized} medical school secondary application portal admissions login`);
  const portalUrl = `https://www.google.com/search?q=${query}`;
  
  return {
    portalUrl,
    primaryFee: normalized.includes('DO') || normalized.includes('Osteopathic') ? 180 : (normalized.includes('Texas') || normalized.includes('UT ') ? 200 : 175),
    secondaryFee: 100,
    essays: [
      { prompt: `Please describe your specific interest in applying to ${normalized}.`, maxWords: 400 },
      { prompt: 'Describe a significant challenge, adversity, or obstacle you have faced and how you overcame it.', maxWords: 400 },
      { prompt: 'How do your background, values, and experiences prepare you to contribute to our student body\'s diversity?', maxWords: 400 }
    ],
    notes: `Offline auto-generated info. Portal URL leads to direct Google search for ${normalized}.`
  };
}
