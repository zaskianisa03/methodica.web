import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  Download,
  Pencil,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { MethodicaState, Questionnaire, ReportContent } from '../types/research';
import { ReportIllustration } from '../components/Illustrations';
import { exportResearchReportPdf } from '../utils/pdfReport';

interface LaporanAkhirPageProps {
  state: MethodicaState;
  activeQuestionnaire: Questionnaire;
  onUpdateReport: (updated: ReportContent) => void;
  onMarkDownloaded: () => void;
}

export const LaporanAkhirPage: React.FC<LaporanAkhirPageProps> = ({
  state,
  activeQuestionnaire,
  onUpdateReport,
  onMarkDownloaded,
}) => {
  const [expandedSection, setExpandedSection] = useState<
    'analysis' | 'conclusion' | 'recommendation' | null
  >('analysis');
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<ReportContent>(state.report);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleSaveDraft = () => {
    const todayLabel = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date());

    onUpdateReport({
      ...draft,
      lastUpdated: todayLabel,
    });
    setIsEditing(false);
  };

  const handleDownloadPdf = () => {
    exportResearchReportPdf(state, activeQuestionnaire);
    onMarkDownloaded();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const sections: {
    key: 'analysis' | 'conclusion' | 'recommendation';
    label: string;
    content: string;
    field: keyof Pick<
      ReportContent,
      'analysisSummary' | 'conclusion' | 'recommendation'
    >;
  }[] = [
    {
      key: 'analysis',
      label: 'Hasil Analisis',
      content: state.report.analysisSummary,
      field: 'analysisSummary',
    },
    {
      key: 'conclusion',
      label: 'Kesimpulan',
      content: state.report.conclusion,
      field: 'conclusion',
    },
    {
      key: 'recommendation',
      label: 'Rekomendasi',
      content: state.report.recommendation,
      field: 'recommendation',
    },
  ];

  return (
    <div className="px-6 sm:px-8 pb-8 pt-2 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2114]">
          Laporan Akhir
        </h1>
        <p className="text-sm text-[#614B35] mt-1">
          Unduh dan lihat ringkasan hasil penelitianmu.
        </p>
      </div>

      {/* Main Glassmorphic Summary Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Ringkasan Laporan */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#2D2114]">
                Ringkasan Laporan
              </h2>
              <p className="text-xs text-[#8A7156] mt-0.5">
                {state.report.title} · Diperbarui {state.report.lastUpdated}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isEditing) {
                  handleSaveDraft();
                } else {
                  setDraft(state.report);
                  setIsEditing(true);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FFFAF0]/85 border border-[#FFD581]/70 text-xs font-semibold text-[#2D2114] hover:bg-[#FFEECD] transition-colors"
            >
              {isEditing ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#FFB41D]" />
                  <span>Simpan Perubahan</span>
                </>
              ) : (
                <>
                  <Pencil className="w-3.5 h-3.5 text-[#FFB41D]" />
                  <span>Sunting Isi</span>
                </>
              )}
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#2D2114] mb-1">
                  Judul Laporan
                </label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-white/90 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                />
              </div>
              {sections.map((sec) => (
                <div key={sec.key}>
                  <label className="block text-xs font-semibold text-[#2D2114] mb-1">
                    {sec.label}
                  </label>
                  <textarea
                    rows={3}
                    value={draft[sec.field]}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        [sec.field]: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white/90 border border-[#FFD581] text-xs text-[#2D2114] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-start gap-5">
              {/* Document Tile matching sketch */}
              <div className="w-24 h-28 rounded-2xl bg-gradient-to-br from-[#FFEECD] to-[#FFD581]/65 border border-white/80 flex items-center justify-center shrink-0 shadow-sm">
                <FileText className="w-10 h-10 text-[#C27803]" />
              </div>

              {/* 3 Interactive Checkmark Sections */}
              <div className="flex-1 w-full space-y-2.5">
                {sections.map((sec) => {
                  const isOpen = expandedSection === sec.key;
                  return (
                    <div
                      key={sec.key}
                      className="rounded-2xl bg-[#FFFAF0]/70 border border-[#FFD581]/45 overflow-hidden transition-all"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSection(isOpen ? null : sec.key)
                        }
                        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#FFEECD]/45 transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#FFB41D] shrink-0" />
                          <span className="font-display text-sm font-semibold text-[#2D2114]">
                            {sec.label}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#8A7156]" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#8A7156]" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-3 pt-1 text-xs text-[#614B35] leading-relaxed whitespace-pre-line">
                          {sec.content}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Download PDF Button */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="glass-pill-button inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-display font-semibold text-sm sm:text-base whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2114]"
            >
              <span>Unduh Laporan (PDF)</span>
              <Download className="w-4.5 h-4.5" />
            </button>

            {downloadSuccess && (
              <span className="text-xs font-semibold text-[#2D2114] inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#FFB41D]" />
                Laporan PDF berhasil diunduh
              </span>
            )}
          </div>
        </div>

        {/* Right: Report Illustration */}
        <div className="lg:col-span-5 flex justify-center">
          <ReportIllustration />
        </div>
      </div>
    </div>
  );
};
