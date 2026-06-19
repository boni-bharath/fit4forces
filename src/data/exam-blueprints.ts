/** Official / standard exam pattern for each recruitment type. */
export type ExamBlueprint = {
  id: string;
  examName: string;
  qualification: string;
  totalQuestions: number;
  totalMarks: number;
  durationMinutes: number;
  subjects: string[];
  sections: { name: string; questionCount: number; bank: QuestionBankId }[];
  /** Which PYQ papers we provide in the app (year-wise). */
  papersProvided: string[];
};

export type QuestionBankId =
  | "reasoning"
  | "gk"
  | "arithmetic"
  | "english"
  | "science"
  | "physics"
  | "hindi";

export const EXAM_BLUEPRINTS: Record<string, ExamBlueprint> = {
  SSC_GD: {
    id: "SSC_GD",
    examName: "SSC GD Constable (CAPFs, NIA, SSF, AR & Delhi Police)",
    qualification: "10th pass | Age 18–23 (as per notification)",
    totalQuestions: 80,
    totalMarks: 80,
    durationMinutes: 60,
    subjects: ["Reasoning", "General Knowledge", "Elementary Mathematics", "English / Hindi"],
    sections: [
      { name: "General Intelligence & Reasoning", questionCount: 20, bank: "reasoning" },
      { name: "General Knowledge & General Awareness", questionCount: 20, bank: "gk" },
      { name: "Elementary Mathematics", questionCount: 20, bank: "arithmetic" },
      { name: "English / Hindi Comprehension", questionCount: 20, bank: "english" },
    ],
    papersProvided: [
      "SSC GD 2023 — 30 Jan (Shift 1)",
      "SSC GD 2023 — 23 Jan (Shift 2)",
      "SSC GD 2022 — Shift 1",
      "CISF / CRPF / BSF Constable 2023–2022 (same SSC GD CBT)",
    ],
  },
  ARMY_CEE_GD: {
    id: "ARMY_CEE_GD",
    examName: "Indian Army Soldier GD / Agniveer (CEE)",
    qualification: "10th pass | Rally PET/PST + Medical",
    totalQuestions: 50,
    totalMarks: 100,
    durationMinutes: 60,
    subjects: ["General Knowledge", "General Science", "Mathematics", "Logical Reasoning"],
    sections: [
      { name: "General Knowledge", questionCount: 15, bank: "gk" },
      { name: "General Science", questionCount: 15, bank: "science" },
      { name: "Mathematics", questionCount: 15, bank: "arithmetic" },
      { name: "Logical Reasoning", questionCount: 5, bank: "reasoning" },
    ],
    papersProvided: ["Army GD / Agniveer CEE 2023 (17 Apr)", "Army GD CEE 2022"],
  },
  ARMY_CEE_CLERK: {
    id: "ARMY_CEE_CLERK",
    examName: "Indian Army Soldier Clerk (CEE)",
    qualification: "12th pass | English & clerical aptitude",
    totalQuestions: 50,
    totalMarks: 100,
    durationMinutes: 60,
    subjects: ["English", "General Knowledge", "Mathematics", "Reasoning"],
    sections: [
      { name: "English & Comprehension", questionCount: 20, bank: "english" },
      { name: "General Knowledge", questionCount: 10, bank: "gk" },
      { name: "Mathematics", questionCount: 15, bank: "arithmetic" },
      { name: "Logical Reasoning", questionCount: 5, bank: "reasoning" },
    ],
    papersProvided: ["Army Clerk CEE 2023"],
  },
  ARMY_CEE_TECH: {
    id: "ARMY_CEE_TECH",
    examName: "Indian Army Soldier Technical (CEE)",
    qualification: "10+2 with Science (PCM) | Technical trades",
    totalQuestions: 50,
    totalMarks: 100,
    durationMinutes: 60,
    subjects: ["Physics", "Mathematics", "Chemistry / Science", "General Knowledge"],
    sections: [
      { name: "Physics", questionCount: 15, bank: "physics" },
      { name: "Mathematics", questionCount: 20, bank: "arithmetic" },
      { name: "General Science (Chemistry & Biology)", questionCount: 10, bank: "science" },
      { name: "General Knowledge", questionCount: 5, bank: "gk" },
    ],
    papersProvided: ["Army Technical CEE 2022"],
  },
  NAVY_SSR: {
    id: "NAVY_SSR",
    examName: "Indian Navy SSR (Senior Secondary Recruit)",
    qualification: "12th with Maths & Physics | CBT + PET",
    totalQuestions: 100,
    totalMarks: 100,
    durationMinutes: 60,
    subjects: ["Science", "Mathematics", "English", "General Knowledge"],
    sections: [
      { name: "Science (Physics, Chemistry, Biology)", questionCount: 25, bank: "science" },
      { name: "Mathematics", questionCount: 25, bank: "arithmetic" },
      { name: "English", questionCount: 25, bank: "english" },
      { name: "General Knowledge", questionCount: 25, bank: "gk" },
    ],
    papersProvided: ["Navy SSR CBT 2023"],
  },
  NAVY_AA: {
    id: "NAVY_AA",
    examName: "Indian Navy AA (Artificer Apprentice)",
    qualification: "12th with PCM | Technical sailor entry",
    totalQuestions: 100,
    totalMarks: 100,
    durationMinutes: 60,
    subjects: ["Science", "Mathematics", "English", "General Knowledge"],
    sections: [
      { name: "Science", questionCount: 25, bank: "science" },
      { name: "Mathematics", questionCount: 25, bank: "arithmetic" },
      { name: "English", questionCount: 25, bank: "english" },
      { name: "General Knowledge", questionCount: 25, bank: "gk" },
    ],
    papersProvided: ["Navy AA CBT 2022"],
  },
  NAVY_MR: {
    id: "NAVY_MR",
    examName: "Indian Navy MR (Matric Recruit)",
    qualification: "10th pass | CBT + PET",
    totalQuestions: 50,
    totalMarks: 50,
    durationMinutes: 30,
    subjects: ["Science", "Mathematics", "English", "General Knowledge"],
    sections: [
      { name: "Science", questionCount: 15, bank: "science" },
      { name: "Mathematics", questionCount: 10, bank: "arithmetic" },
      { name: "English", questionCount: 10, bank: "english" },
      { name: "General Knowledge", questionCount: 15, bank: "gk" },
    ],
    papersProvided: ["Navy MR CBT 2023"],
  },
  AF_X_GROUP: {
    id: "AF_X_GROUP",
    examName: "IAF Agniveer Vayu X Group (Technical)",
    qualification: "12th with PCM & English | Online test + PFT",
    totalQuestions: 70,
    totalMarks: 70,
    durationMinutes: 60,
    subjects: ["Physics", "Mathematics", "English", "Reasoning & General Awareness"],
    sections: [
      { name: "Physics", questionCount: 25, bank: "physics" },
      { name: "Mathematics", questionCount: 25, bank: "arithmetic" },
      { name: "English", questionCount: 10, bank: "english" },
      { name: "Reasoning & General Awareness", questionCount: 10, bank: "reasoning" },
    ],
    papersProvided: ["Air Force X Group 2023", "Air Force X Group 2022"],
  },
  AF_Y_GROUP: {
    id: "AF_Y_GROUP",
    examName: "IAF Agniveer Vayu Y Group (Non-Technical)",
    qualification: "12th with English | Online test + PFT",
    totalQuestions: 50,
    totalMarks: 50,
    durationMinutes: 45,
    subjects: ["English", "Reasoning & General Awareness"],
    sections: [
      { name: "English", questionCount: 20, bank: "english" },
      { name: "Reasoning", questionCount: 15, bank: "reasoning" },
      { name: "General Awareness", questionCount: 15, bank: "gk" },
    ],
    papersProvided: ["Air Force Y Group 2023"],
  },
  CAPF_HC: {
    id: "CAPF_HC",
    examName: "CAPF Head Constable (CISF / CRPF / BSF HC)",
    qualification: "12th pass | CBT pattern (SSC / force notification)",
    totalQuestions: 100,
    totalMarks: 100,
    durationMinutes: 90,
    subjects: ["Reasoning", "General Knowledge", "Quantitative Aptitude", "English / Hindi"],
    sections: [
      { name: "General Intelligence & Reasoning", questionCount: 25, bank: "reasoning" },
      { name: "General Knowledge", questionCount: 25, bank: "gk" },
      { name: "Quantitative Aptitude", questionCount: 25, bank: "arithmetic" },
      { name: "English / Hindi", questionCount: 25, bank: "english" },
    ],
    papersProvided: ["CISF HC 2022", "CRPF HC 2022", "BSF HC 2022"],
  },
};

/** Maps each paper id in the app to its exam blueprint. */
export const PAPER_BLUEPRINT_MAP: Record<string, string> = {
  "ssc-gd-2023-s1": "SSC_GD",
  "ssc-gd-2023-s2": "SSC_GD",
  "ssc-gd-2022": "SSC_GD",
  "cisf-constable-2023": "SSC_GD",
  "crpf-constable-2023": "SSC_GD",
  "bsf-constable-2023": "SSC_GD",
  "army-gd-2023": "ARMY_CEE_GD",
  "army-gd-2022": "ARMY_CEE_GD",
  "army-clerk-2023": "ARMY_CEE_CLERK",
  "army-technical-2022": "ARMY_CEE_TECH",
  "navy-ssr-2023": "NAVY_SSR",
  "navy-aa-2022": "NAVY_AA",
  "navy-mr-2023": "NAVY_MR",
  "af-x-2023": "AF_X_GROUP",
  "af-x-2022": "AF_X_GROUP",
  "af-y-2023": "AF_Y_GROUP",
  "cisf-hc-2022": "CAPF_HC",
  "crpf-hc-2022": "CAPF_HC",
  "bsf-hc-2022": "CAPF_HC",
};

export const CATEGORY_BLUEPRINT: Record<string, string> = {
  Army: "ARMY_CEE_GD",
  Navy: "NAVY_SSR",
  "Air Force": "AF_X_GROUP",
  "SSC GD": "SSC_GD",
  CISF: "SSC_GD",
  CRPF: "SSC_GD",
  BSF: "SSC_GD",
};
