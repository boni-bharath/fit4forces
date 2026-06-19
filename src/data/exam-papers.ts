import { PYQ_CONTENT } from "@/data/pyq-content";
import { EXAM_BLUEPRINTS, PAPER_BLUEPRINT_MAP, CATEGORY_BLUEPRINT } from "@/data/exam-blueprints";
import { getBlueprintForPaper } from "@/data/pyq-builder";

export type ExamPaper = {
  id: string;
  category: string;
  title: string;
  year: number;
  shift?: string;
  examDate: string;
  subtitle: string;
  totalQuestions: number;
  durationMinutes: number;
  totalMarks: number;
  subjects: string[];
  sections: PaperSection[];
};

export type PaperSection = {
  name: string;
  instructions: string;
  questions: PaperQuestion[];
};

export type PaperQuestion = {
  text: string;
  options: string[];
};

type PaperMeta = Omit<ExamPaper, "sections">;

const PAPER_META: PaperMeta[] = [
  {
    id: "army-gd-2023",
    category: "Army",
    title: "Indian Army Agniveer GD (CEE)",
    year: 2023,
    shift: "Shift 1",
    examDate: "17 April 2023",
    subtitle: "Previous Year Question Paper — Common Entrance Examination",
    ...pickBlueprintFields("army-gd-2023"),
  },
  {
    id: "army-gd-2022",
    category: "Army",
    title: "Indian Army Soldier GD (CEE)",
    year: 2022,
    examDate: "2022 Rally",
    subtitle: "Previous Year Question Paper — Common Entrance Examination",
    ...pickBlueprintFields("army-gd-2022"),
  },
  {
    id: "army-clerk-2023",
    category: "Army",
    title: "Indian Army Soldier Clerk (CEE)",
    year: 2023,
    examDate: "2023 Rally",
    subtitle: "Previous Year Question Paper — CEE",
    ...pickBlueprintFields("army-clerk-2023"),
  },
  {
    id: "army-technical-2022",
    category: "Army",
    title: "Indian Army Soldier Technical (CEE)",
    year: 2022,
    examDate: "2022 Rally",
    subtitle: "Previous Year Question Paper — Technical CEE",
    ...pickBlueprintFields("army-technical-2022"),
  },
  {
    id: "navy-ssr-2023",
    category: "Navy",
    title: "Indian Navy SSR",
    year: 2023,
    examDate: "2023 CBT",
    subtitle: "Previous Year Question Paper — Senior Secondary Recruit",
    ...pickBlueprintFields("navy-ssr-2023"),
  },
  {
    id: "navy-aa-2022",
    category: "Navy",
    title: "Indian Navy AA",
    year: 2022,
    examDate: "2022 CBT",
    subtitle: "Previous Year Question Paper — Artificer Apprentice",
    ...pickBlueprintFields("navy-aa-2022"),
  },
  {
    id: "navy-mr-2023",
    category: "Navy",
    title: "Indian Navy MR",
    year: 2023,
    examDate: "2023 CBT",
    subtitle: "Previous Year Question Paper — Matric Recruit",
    ...pickBlueprintFields("navy-mr-2023"),
  },
  {
    id: "af-x-2023",
    category: "Air Force",
    title: "IAF Agniveer Vayu X Group",
    year: 2023,
    examDate: "2023 Online Test",
    subtitle: "Previous Year Question Paper — Technical Trades",
    ...pickBlueprintFields("af-x-2023"),
  },
  {
    id: "af-y-2023",
    category: "Air Force",
    title: "IAF Agniveer Vayu Y Group",
    year: 2023,
    examDate: "2023 Online Test",
    subtitle: "Previous Year Question Paper — Non-Technical Trades",
    ...pickBlueprintFields("af-y-2023"),
  },
  {
    id: "af-x-2022",
    category: "Air Force",
    title: "IAF Agniveer Vayu X Group",
    year: 2022,
    examDate: "2022 Online Test",
    subtitle: "Previous Year Question Paper — Technical Trades",
    ...pickBlueprintFields("af-x-2022"),
  },
  {
    id: "ssc-gd-2023-s1",
    category: "SSC GD",
    title: "SSC GD Constable",
    year: 2023,
    shift: "Shift 1",
    examDate: "30 January 2023",
    subtitle: "Previous Year Question Paper — Computer Based Test",
    ...pickBlueprintFields("ssc-gd-2023-s1"),
  },
  {
    id: "ssc-gd-2023-s2",
    category: "SSC GD",
    title: "SSC GD Constable",
    year: 2023,
    shift: "Shift 2",
    examDate: "23 January 2023",
    subtitle: "Previous Year Question Paper — Computer Based Test",
    ...pickBlueprintFields("ssc-gd-2023-s2"),
  },
  {
    id: "ssc-gd-2022",
    category: "SSC GD",
    title: "SSC GD Constable",
    year: 2022,
    shift: "Shift 1",
    examDate: "2022 CBT",
    subtitle: "Previous Year Question Paper — Computer Based Test",
    ...pickBlueprintFields("ssc-gd-2022"),
  },
  {
    id: "cisf-constable-2023",
    category: "CISF",
    title: "CISF Constable (via SSC GD)",
    year: 2023,
    shift: "Shift 1",
    examDate: "13 January 2023",
    subtitle: "Previous Year Question Paper — SSC GD CBT",
    ...pickBlueprintFields("cisf-constable-2023"),
  },
  {
    id: "cisf-hc-2022",
    category: "CISF",
    title: "CISF Head Constable",
    year: 2022,
    examDate: "2022 CBT",
    subtitle: "Previous Year Question Paper",
    ...pickBlueprintFields("cisf-hc-2022"),
  },
  {
    id: "crpf-constable-2023",
    category: "CRPF",
    title: "CRPF Constable (via SSC GD)",
    year: 2023,
    shift: "Shift 1",
    examDate: "30 January 2023",
    subtitle: "Previous Year Question Paper — SSC GD CBT",
    ...pickBlueprintFields("crpf-constable-2023"),
  },
  {
    id: "crpf-hc-2022",
    category: "CRPF",
    title: "CRPF Head Constable",
    year: 2022,
    examDate: "2022 CBT",
    subtitle: "Previous Year Question Paper",
    ...pickBlueprintFields("crpf-hc-2022"),
  },
  {
    id: "bsf-constable-2023",
    category: "BSF",
    title: "BSF Constable (via SSC GD)",
    year: 2023,
    shift: "Shift 1",
    examDate: "23 January 2023",
    subtitle: "Previous Year Question Paper — SSC GD CBT",
    ...pickBlueprintFields("bsf-constable-2023"),
  },
  {
    id: "bsf-hc-2022",
    category: "BSF",
    title: "BSF Head Constable",
    year: 2022,
    examDate: "2022 CBT",
    subtitle: "Previous Year Question Paper",
    ...pickBlueprintFields("bsf-hc-2022"),
  },
];

function pickBlueprintFields(paperId: string) {
  const bp = getBlueprintForPaper(paperId);
  if (!bp) {
    return { totalQuestions: 0, durationMinutes: 0, totalMarks: 0, subjects: [] as string[] };
  }
  return {
    totalQuestions: bp.totalQuestions,
    durationMinutes: bp.durationMinutes,
    totalMarks: bp.totalMarks,
    subjects: bp.subjects,
  };
}

export const EXAM_PAPERS: ExamPaper[] = PAPER_META.map((meta) => ({
  ...meta,
  sections: PYQ_CONTENT[meta.id] ?? [],
}));

export const PAPERS_BY_CATEGORY = EXAM_PAPERS.reduce<Record<string, ExamPaper[]>>((acc, paper) => {
  if (!acc[paper.category]) acc[paper.category] = [];
  acc[paper.category].push(paper);
  return acc;
}, {});

export { EXAM_BLUEPRINTS, CATEGORY_BLUEPRINT, PAPER_BLUEPRINT_MAP };
