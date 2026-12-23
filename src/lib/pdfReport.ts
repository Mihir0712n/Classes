import type { TestAttempt } from "@/types";
import { formatDateTime, formatReadableDuration, getPerformanceBand } from "./utils";

/**
 * Generates and downloads a real, professionally styled PDF Performance Report
 * directly in the browser using jsPDF + jspdf-autotable.
 */
export async function downloadAttemptPdfReport(
  attempt: TestAttempt,
  instituteName = "VidyaCrest Academy"
): Promise<void> {
  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const band = getPerformanceBand(attempt.percentage);

  // Header Banner
  doc.setFillColor(20, 43, 74); // #142B4A
  doc.rect(0, 0, pageWidth, 96, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(instituteName, 40, 42);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(215, 226, 244);
  doc.text("AI-Powered Aptitude Assessment — Official Demo Report", 40, 62);
  doc.text(`Attempt ID: ${attempt.id}`, pageWidth - 40, 42, { align: "right" });
  doc.text(`Date: ${formatDateTime(attempt.submittedAt)}`, pageWidth - 40, 62, {
    align: "right",
  });

  // Warm orange accent bar
  doc.setFillColor(255, 159, 67);
  doc.rect(0, 96, pageWidth, 4, "F");

  // Student & Test Metadata
  let y = 128;
  doc.setTextColor(24, 34, 48);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Candidate & Assessment Overview", 40, y);

  y += 12;
  autoTable(doc, {
    startY: y,
    margin: { left: 40, right: 40 },
    theme: "grid",
    styles: { fontSize: 9.5, cellPadding: 7, textColor: [24, 34, 48] },
    headStyles: { fillColor: [238, 243, 249], textColor: [20, 43, 74], fontStyle: "bold" },
    body: [
      ["Candidate", attempt.studentName || "Guest Student", "Category", attempt.categoryLabel],
      ["Difficulty", attempt.difficulty, "Generation Mode", `${attempt.mode} (Demo)`],
      ["Score", `${attempt.score} / ${attempt.totalQuestions}`, "Percentage", `${attempt.percentage}% (${band.label})`],
      [
        "Breakdown",
        `${attempt.correctCount} Correct • ${attempt.incorrectCount} Incorrect • ${attempt.unansweredCount} Skipped`,
        "Time Taken",
        formatReadableDuration(attempt.timeTakenSeconds),
      ],
    ],
    columnStyles: {
      0: { fontStyle: "bold", fillColor: [247, 249, 252], cellWidth: 90 },
      2: { fontStyle: "bold", fillColor: [247, 249, 252], cellWidth: 100 },
    },
  });

  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 22;

  // Demo AI Summary
  doc.setFillColor(238, 242, 255);
  doc.setDrawColor(199, 210, 254);
  const summaryLines = doc.splitTextToSize(attempt.aiAnalysisSummary, pageWidth - 104);
  const boxH = 34 + summaryLines.length * 13;
  doc.roundedRect(40, y, pageWidth - 80, boxH, 6, 6, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(49, 94, 251);
  doc.text("AI Performance Summary (Demo Simulation)", 52, y + 18);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(24, 34, 48);
  doc.text(summaryLines, 52, y + 34);

  y += boxH + 22;

  // Category-wise Performance Table
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(20, 43, 74);
  doc.text("Category-Wise Performance", 40, y);

  y += 10;
  autoTable(doc, {
    startY: y,
    margin: { left: 40, right: 40 },
    head: [["Category", "Total", "Correct", "Incorrect", "Skipped", "Accuracy"]],
    body: attempt.categoryBreakdown.map((c) => [
      c.categoryName,
      String(c.total),
      String(c.correct),
      String(c.incorrect),
      String(c.unanswered),
      `${c.accuracy}%`,
    ]),
    headStyles: { fillColor: [20, 43, 74], textColor: 255, fontSize: 9.5 },
    styles: { fontSize: 9, cellPadding: 6 },
    alternateRowStyles: { fillColor: [247, 249, 252] },
  });

  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 20;

  // Strengths, Weaknesses & Recommendations
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(20, 43, 74);
  doc.text("Strengths, Weaknesses & Action Plan", 40, y);
  y += 8;

  autoTable(doc, {
    startY: y,
    margin: { left: 40, right: 40 },
    head: [["Insight Type", "Details"]],
    body: [
      ...attempt.strengths.map((s) => ["Strength", s]),
      ...attempt.weaknesses.map((w) => ["Focus Area", w]),
      ...attempt.recommendations.map((r) => ["Recommendation", r]),
    ],
    headStyles: { fillColor: [49, 94, 251], textColor: 255, fontSize: 9.5 },
    styles: { fontSize: 9, cellPadding: 6 },
    columnStyles: { 0: { cellWidth: 110, fontStyle: "bold" } },
  });

  // Page 2: Question-wise Answer Review
  doc.addPage();
  doc.setFillColor(20, 43, 74);
  doc.rect(0, 0, pageWidth, 48, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Question-Wise Answer Review & Explanations", 40, 30);

  const optionLabels = ["A", "B", "C", "D"];
  autoTable(doc, {
    startY: 66,
    margin: { left: 40, right: 40 },
    head: [["#", "Question", "Your Ans", "Correct", "Status", "Explanation"]],
    body: attempt.questions.map((q, idx) => {
      const ans = attempt.answers[q.id];
      const selected =
        ans && ans.selectedIndex !== null ? optionLabels[ans.selectedIndex] : "—";
      const correct = optionLabels[q.correctIndex];
      const status =
        ans?.selectedIndex === null || ans?.selectedIndex === undefined
          ? "Skipped"
          : ans.selectedIndex === q.correctIndex
          ? "Correct"
          : "Wrong";
      return [
        String(idx + 1),
        q.question,
        selected,
        `${correct}: ${q.options[q.correctIndex]}`,
        status,
        q.explanation,
      ];
    }),
    headStyles: { fillColor: [20, 43, 74], textColor: 255, fontSize: 8.5 },
    styles: { fontSize: 7.8, cellPadding: 5, overflow: "linebreak" },
    columnStyles: {
      0: { cellWidth: 22 },
      1: { cellWidth: 140 },
      2: { cellWidth: 42 },
      3: { cellWidth: 85 },
      4: { cellWidth: 46 },
      5: { cellWidth: 180 },
    },
  });

  // Footer on all pages
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(102, 112, 133);
    doc.text(
      `Generated by ${instituteName} • Demo Platform (No real API key required) • Page ${i} of ${pageCount}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 18,
      { align: "center" }
    );
  }

  doc.save(`VidyaCrest-Aptitude-Report-${attempt.id}.pdf`);
}
