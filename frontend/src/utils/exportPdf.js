import jsPDF from "jspdf";

export function downloadImprovedResumePdf(analysis) {
  const doc = new jsPDF();
  const title = analysis?.resume_data?.name || "Improved Resume";
  const rewrite = analysis?.improvement_suggestions?.resume_rewrite || "";
  const bullets = analysis?.improvement_suggestions?.bullet_rewrites || [];
  const suggestions = analysis?.ats_analysis?.improvements || [];

  doc.setFontSize(20);
  doc.text(title, 20, 20);
  doc.setFontSize(12);
  const wrappedRewrite = doc.splitTextToSize(rewrite, 170);
  doc.text(wrappedRewrite, 20, 35);

  let y = 55 + wrappedRewrite.length * 6;
  doc.setFontSize(14);
  doc.text("Suggested Bullet Rewrites", 20, y);
  y += 10;
  doc.setFontSize(11);
  bullets.forEach((bullet) => {
    const lines = doc.splitTextToSize(`- ${bullet}`, 170);
    doc.text(lines, 20, y);
    y += lines.length * 6 + 4;
  });

  doc.setFontSize(14);
  doc.text("ATS Improvements", 20, y);
  y += 10;
  doc.setFontSize(11);
  suggestions.forEach((item) => {
    const lines = doc.splitTextToSize(`- ${item}`, 170);
    doc.text(lines, 20, y);
    y += lines.length * 6 + 4;
  });

  doc.save("improved-resume.pdf");
}

