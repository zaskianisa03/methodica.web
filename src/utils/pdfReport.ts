import { jsPDF } from 'jspdf';
import { MethodicaState, Questionnaire } from '../types/research';

export function exportResearchReportPdf(
  state: MethodicaState,
  activeQuestionnaire: Questionnaire
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 20;
  const contentWidth = pageWidth - marginX * 2;
  let cursorY = 22;

  // Warm header banner
  doc.setFillColor(255, 238, 205); // Papaya Whip #FFEECD
  doc.roundedRect(marginX, 14, contentWidth, 34, 4, 4, 'F');

  doc.setFillColor(255, 193, 70); // Sunflower Gold #FFC146
  doc.roundedRect(marginX, 14, 4, 34, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(180, 114, 14);
  doc.text('METHODICA · LAPORAN AKHIR PENELITIAN', marginX + 10, cursorY + 2);

  doc.setFontSize(16);
  doc.setTextColor(45, 33, 20);
  const titleLines = doc.splitTextToSize(state.report.title, contentWidth - 16);
  doc.text(titleLines, marginX + 10, cursorY + 10);

  cursorY = 58;

  // Researcher Metadata
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(97, 75, 53);
  doc.text(`Peneliti: ${state.user.name} (${state.user.studyProgram})`, marginX, cursorY);
  doc.text(`Institusi: ${state.user.university}`, marginX, cursorY + 5.5);
  doc.text(
    `Tujuan: ${state.campaign.purpose}  |  Target Audiens: ${state.campaign.audience}  |  Platform: ${state.campaign.platforms.join(', ')}`,
    marginX,
    cursorY + 11
  );

  cursorY += 20;

  // Key Metrics Strip
  doc.setFillColor(255, 250, 240);
  doc.setDrawColor(255, 213, 129);
  doc.roundedRect(marginX, cursorY, contentWidth, 24, 3, 3, 'FD');

  const colW = contentWidth / 4;
  const metrics = [
    { label: 'Target Kampanye', value: `${state.campaign.targetRespondents.toLocaleString('id-ID')} resp.` },
    { label: 'Kuesioner Terkirim', value: `${activeQuestionnaire.sentCount.toLocaleString('id-ID')} resp.` },
    { label: 'Data Terkumpul', value: `${activeQuestionnaire.collectedCount.toLocaleString('id-ID')} resp.` },
    {
      label: 'Distribusi Gender',
      value: `P ${activeQuestionnaire.genderDistribution.femalePct}% / L ${activeQuestionnaire.genderDistribution.malePct}%`,
    },
  ];

  metrics.forEach((m, idx) => {
    const x = marginX + idx * colW + 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(138, 113, 86);
    doc.text(m.label, x, cursorY + 8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(45, 33, 20);
    doc.text(m.value, x, cursorY + 16);
  });

  cursorY += 34;

  const drawSection = (heading: string, body: string) => {
    if (cursorY > 250) {
      doc.addPage();
      cursorY = 24;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(45, 33, 20);
    doc.text(heading, marginX, cursorY);

    doc.setDrawColor(255, 193, 70);
    doc.setLineWidth(0.6);
    doc.line(marginX, cursorY + 2, marginX + 32, cursorY + 2);

    cursorY += 8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(65, 50, 35);
    const wrapped = doc.splitTextToSize(body, contentWidth);
    doc.text(wrapped, marginX, cursorY, { lineHeightFactor: 1.45 });
    cursorY += wrapped.length * 6.2 + 8;
  };

  drawSection('1. Hasil Analisis', state.report.analysisSummary);
  drawSection('2. Insight Utama Penelitian', `${activeQuestionnaire.keyInsight}\n${activeQuestionnaire.secondaryInsights.map((s) => `• ${s}`).join('\n')}`);
  drawSection('3. Kesimpulan', state.report.conclusion);
  drawSection('4. Rekomendasi', state.report.recommendation);

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(138, 113, 86);
  doc.text(
    `Dokumen disusun melalui Methodica · Diperbarui ${state.report.lastUpdated}`,
    marginX,
    pageHeight - 14
  );

  const safeFilename = state.report.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  doc.save(`laporan-akhir-${safeFilename || 'methodica'}.pdf`);
}
