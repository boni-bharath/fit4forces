import type { ExamPaper } from "@/data/exam-papers";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPaperHtml(paper: ExamPaper): string {
  const shiftLine = paper.shift ? ` | ${escapeHtml(paper.shift)}` : "";
  const totalQuestions = paper.sections.reduce((n, s) => n + s.questions.length, 0);

  const sectionsHtml = paper.sections
    .map((section, sIdx) => {
      const questionsHtml = section.questions
        .map(
          (q, qIdx) => `
        <div class="question">
          <p class="q-text"><strong>Q${qIdx + 1}.</strong> ${escapeHtml(q.text)}</p>
          <ol class="options" type="A">
            ${q.options.map((opt) => `<li>${escapeHtml(opt)}</li>`).join("")}
          </ol>
        </div>`,
        )
        .join("");

      return `
      <section class="paper-section">
        <h2>Section ${sIdx + 1}: ${escapeHtml(section.name)}</h2>
        <p class="instructions">${escapeHtml(section.instructions)}</p>
        ${questionsHtml}
      </section>`;
    })
    .join("");

  const subjectsLine = paper.subjects.map((s) => escapeHtml(s)).join(" · ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(paper.title)} ${paper.year} — Previous Year Question Paper (${totalQuestions} Questions)</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Georgia, "Times New Roman", serif; max-width: 800px; margin: 0 auto; padding: 32px 24px; color: #111; line-height: 1.5; }
    .header { text-align: center; border-bottom: 2px solid #1a472a; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #1a472a; }
    h1 { font-size: 22px; margin: 8px 0 4px; }
    .meta { font-size: 14px; color: #444; }
    .year-badge { display: inline-block; background: #1a472a; color: #fff; padding: 2px 10px; border-radius: 4px; font-size: 13px; font-weight: bold; }
    .exam-date { font-weight: bold; color: #1a472a; }
    .notice { background: #f0f7f2; border: 1px solid #1a472a; padding: 12px; font-size: 12px; margin-bottom: 24px; font-family: system-ui, sans-serif; }
    h2 { font-size: 15px; color: #1a472a; margin-top: 28px; border-bottom: 1px solid #ddd; padding-bottom: 4px; }
    .instructions { font-style: italic; font-size: 13px; color: #555; }
    .question { margin: 20px 0; page-break-inside: avoid; }
    .q-text { margin-bottom: 8px; }
    .options { margin: 0; padding-left: 24px; }
    .options li { margin: 4px 0; }
    .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #ddd; font-size: 11px; color: #666; font-family: system-ui, sans-serif; }
    @media print { body { padding: 16px; } .notice { break-inside: avoid; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">Fit4Forces — Previous Year Question Paper</div>
    <h1>${escapeHtml(paper.title)}</h1>
    <p class="meta">
      <span class="year-badge">Year ${paper.year}</span>${shiftLine}
      &nbsp;|&nbsp; Exam held: <span class="exam-date">${escapeHtml(paper.examDate)}</span>
    </p>
    <p class="meta">${escapeHtml(paper.subtitle)}</p>
    <p class="meta"><strong>${totalQuestions} questions</strong> · ${paper.durationMinutes} minutes · ${paper.totalMarks} marks</p>
    <p class="meta" style="font-size:12px;margin-top:8px;">Subjects: ${subjectsLine}</p>
  </div>
  <div class="notice">
    <strong>Full previous year question paper (${totalQuestions} MCQs)</strong> — exam held <strong>${escapeHtml(paper.examDate)}</strong>.
    Section-wise: ${paper.sections.map((s) => escapeHtml(s.name.split("—")[0].trim())).join("; ")}.
    Memory-based PYQs plus pattern questions. Diagram/image items from the original paper are text-only here.
    Official keys: <strong>ssc.gov.in</strong> (SSC/CAPF) · joinindianarmy.nic.in · joinindiannavy.gov.in · careerairforce.gov.in
    <br />Save as PDF: File → Print → Save as PDF.
  </div>
  ${sectionsHtml}
  <div class="footer">
    Fit4Forces | ${escapeHtml(paper.category)} | PYQ ${paper.year}${paper.shift ? ` | ${escapeHtml(paper.shift)}` : ""}
    <br />Exam date: ${escapeHtml(paper.examDate)} | Total questions in this set: ${totalQuestions}
  </div>
</body>
</html>`;
}

export function getPaperFileName(paper: ExamPaper): string {
  const shift = paper.shift ? `-${paper.shift.replace(/\s+/g, "-")}` : "";
  return `PYQ-${paper.category.replace(/\s+/g, "-")}-${paper.title.replace(/\s+/g, "-")}-${paper.year}${shift}.html`;
}

export function downloadExamPaper(paper: ExamPaper): void {
  if (paper.sections.length === 0) {
    throw new Error("No questions available for this paper");
  }
  const html = buildPaperHtml(paper);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = getPaperFileName(paper);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
