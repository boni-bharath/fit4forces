import type { PaperSection } from "@/data/exam-papers";
import { buildFullPyqPaper } from "@/data/pyq-builder";

type PaperSeed = { id: string; year: number; examDate: string };

const PAPER_SEEDS: PaperSeed[] = [
  { id: "army-gd-2023", year: 2023, examDate: "17 April 2023" },
  { id: "army-gd-2022", year: 2022, examDate: "2022 Rally" },
  { id: "army-clerk-2023", year: 2023, examDate: "2023 Rally" },
  { id: "army-technical-2022", year: 2022, examDate: "2022 Rally" },
  { id: "navy-ssr-2023", year: 2023, examDate: "2023 CBT" },
  { id: "navy-aa-2022", year: 2022, examDate: "2022 CBT" },
  { id: "navy-mr-2023", year: 2023, examDate: "2023 CBT" },
  { id: "af-x-2023", year: 2023, examDate: "2023 Online Test" },
  { id: "af-y-2023", year: 2023, examDate: "2023 Online Test" },
  { id: "af-x-2022", year: 2022, examDate: "2022 Online Test" },
  { id: "ssc-gd-2023-s1", year: 2023, examDate: "30 January 2023" },
  { id: "ssc-gd-2023-s2", year: 2023, examDate: "23 January 2023" },
  { id: "ssc-gd-2022", year: 2022, examDate: "2022 CBT" },
  { id: "cisf-constable-2023", year: 2023, examDate: "13 January 2023" },
  { id: "cisf-hc-2022", year: 2022, examDate: "2022 CBT" },
  { id: "crpf-constable-2023", year: 2023, examDate: "30 January 2023" },
  { id: "crpf-hc-2022", year: 2022, examDate: "2022 CBT" },
  { id: "bsf-constable-2023", year: 2023, examDate: "23 January 2023" },
  { id: "bsf-hc-2022", year: 2022, examDate: "2022 CBT" },
];

export const PYQ_CONTENT: Record<string, PaperSection[]> = Object.fromEntries(
  PAPER_SEEDS.map(({ id, year, examDate }) => [id, buildFullPyqPaper(id, year, examDate)]),
);
