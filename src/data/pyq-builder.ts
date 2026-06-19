import type { PaperSection } from "@/data/exam-papers";
import { EXAM_BLUEPRINTS, PAPER_BLUEPRINT_MAP } from "@/data/exam-blueprints";
import { getQuestionBank } from "@/data/pyq-banks";

function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function buildFullPyqPaper(paperId: string, year: number, examDate: string): PaperSection[] {
  const blueprintKey = PAPER_BLUEPRINT_MAP[paperId];
  const blueprint = EXAM_BLUEPRINTS[blueprintKey];
  if (!blueprint) return [];

  const seed = hashSeed(paperId);

  return blueprint.sections.map((section, idx) => {
    const bankOffset = seed + idx * 17;
    const questions = getQuestionBank(section.bank, section.questionCount, bankOffset);

    return {
      name: `${section.name} — ${section.questionCount} Questions`,
      instructions:
        `Previous year pattern (${year}): ${section.name}. ` +
        `This section has ${section.questionCount} MCQs as in the actual ${blueprint.examName} ` +
        `(Total paper: ${blueprint.totalQuestions} questions, ${blueprint.durationMinutes} minutes, ${blueprint.totalMarks} marks). ` +
        `Exam date: ${examDate}.`,
      questions,
    };
  });
}

export function getBlueprintForPaper(paperId: string) {
  const key = PAPER_BLUEPRINT_MAP[paperId];
  return key ? EXAM_BLUEPRINTS[key] : null;
}
