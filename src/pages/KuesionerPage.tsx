import React, { useState } from 'react';
import {
  Plus,
  FileText,
  MoreVertical,
  Share2,
  Copy,
  Check,
  Sparkles,
  Trash2,
  X,
  Send,
  Users,
  Eye,
} from 'lucide-react';
import {
  DistributionPlatform,
  QuestionItem,
  QuestionType,
  Questionnaire,
} from '../types/research';
import { ChecklistIllustration } from '../components/Illustrations';

interface KuesionerPageProps {
  questionnaires: Questionnaire[];
  activeQuestionnaireId: string;
  onSelectQuestionnaire: (id: string) => void;
  onCreateQuestionnaire: (q: Questionnaire) => void;
  onUpdateQuestionnaire: (q: Questionnaire) => void;
  onDeleteQuestionnaire: (id: string) => void;
  onSimulateResponses: (id: string, addedCount: number) => void;
  onGoToAnalysis: () => void;
}

export const KuesionerPage: React.FC<KuesionerPageProps> = ({
  questionnaires,
  activeQuestionnaireId,
  onSelectQuestionnaire,
  onCreateQuestionnaire,
  onUpdateQuestionnaire,
  onDeleteQuestionnaire,
  onSimulateResponses,
  onGoToAnalysis,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [shareTarget, setShareTarget] = useState<Questionnaire | null>(null);
  const [previewTarget, setPreviewTarget] = useState<Questionnaire | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Builder state
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPlatform, setNewPlatform] = useState<DistributionPlatform>('Google Form');
  const [newQuestions, setNewQuestions] = useState<QuestionItem[]>([
    {
      id: `q-${Date.now()}`,
      text: 'Seberapa relevan topik penelitian ini dengan pengalaman Anda?',
      type: 'Skala Likert',
      options: ['1 - Sangat Tidak Relevan', '2 - Kurang Relevan', '3 - Cukup', '4 - Relevan', '5 - Sangat Relevan'],
    },
  ]);
  const [questionDraftText, setQuestionDraftText] = useState('');
  const [questionDraftType, setQuestionDraftType] = useState<QuestionType>('Skala Likert');

  const visibleQuestionnaires = showAll ? questionnaires : questionnaires.slice(0, 2);

  const handleCopyLink = async (q: Questionnaire) => {
    try {
      await navigator.clipboard.writeText(q.shareUrl);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedId(q.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddQuestionDraft = () => {
    const trimmed = questionDraftText.trim();
    if (!trimmed) return;
    setNewQuestions((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}-${prev.length}`,
        text: trimmed,
        type: questionDraftType,
        options:
          questionDraftType === 'Skala Likert'
            ? ['1 - Sangat Tidak Setuju', '2 - Tidak Setuju', '3 - Netral', '4 - Setuju', '5 - Sangat Setuju']
            : questionDraftType === 'Pilihan Ganda'
            ? ['Pilihan A', 'Pilihan B', 'Pilihan C']
            : undefined,
      },
    ]);
    setQuestionDraftText('');
  };

  const handleSaveNewQuestionnaire = (publishNow: boolean) => {
    const cleanTitle = newTitle.trim() || 'Kuesioner Penelitian Baru';
    const slug = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 32);

    const todayLabel = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date());

    const created: Questionnaire = {
      id: `q-${Date.now()}`,
      title: cleanTitle,
      description:
        newDesc.trim() || 'Kuesioner penelitian mahasiswa yang dikelola melalui Methodica.',
      status: publishNow ? 'Terkirim' : 'Draft',
      sentCount: publishNow ? 150 : 0,
      collectedCount: publishNow ? 48 : 0,
      createdAt: todayLabel,
      platform: newPlatform,
      shareUrl: `https://methodica.app/q/${slug || 'survei-baru'}`,
      questions: newQuestions,
      genderDistribution: { femalePct: 58, malePct: 42 },
      ageDistribution: [
        { label: '18–20 th', pct: 38 },
        { label: '21–23 th', pct: 48 },
        { label: '24+ th', pct: 14 },
      ],
      weeklyTrend: publishNow
        ? [
            { label: 'Sen', value: 8 },
            { label: 'Sel', value: 14 },
            { label: 'Rab', value: 21 },
            { label: 'Kam', value: 29 },
            { label: 'Jum', value: 36 },
            { label: 'Sab', value: 42 },
            { label: 'Min', value: 48 },
          ]
        : [
            { label: 'Sen', value: 0 },
            { label: 'Sel', value: 0 },
            { label: 'Rab', value: 0 },
            { label: 'Kam', value: 0 },
            { label: 'Jum', value: 0 },
            { label: 'Sab', value: 0 },
            { label: 'Min', value: 0 },
          ],
      growthPct: publishNow ? 18 : 0,
      keyInsight: publishNow
        ? 'Responden awal menunjukkan partisipasi aktif terhadap instrumen yang baru dibagikan.'
        : 'Kuesioner tersimpan sebagai draf dan siap dibagikan kapan saja.',
      secondaryInsights: [
        `Didistribusikan melalui ${newPlatform} dengan ${newQuestions.length} butir pertanyaan terstruktur.`,
      ],
    };

    onCreateQuestionnaire(created);
    setNewTitle('');
    setNewDesc('');
    setBuilderOpen(false);
    if (publishNow) {
      setShareTarget(created);
    }
  };

  return (
    <div className="px-6 sm:px-8 pb-8 pt-2 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2114]">
          Kuesioner
        </h1>
        <p className="text-sm text-[#614B35] mt-1">
          Buat dan kelola kuesioner penelitianmu di sini.
        </p>
      </div>

      {/* Main Hero Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10">
        <ChecklistIllustration />
        <div className="text-center md:text-left space-y-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D2114]">
            Kuesioner Penelitian
          </h2>
          <p className="text-sm sm:text-base text-[#614B35] max-w-md">
            Mulai buat kuesioner baru atau lihat status penyebarannya secara langsung.
          </p>
          <div className="pt-1 flex flex-wrap justify-center md:justify-start gap-3">
            <button
              type="button"
              onClick={() => setBuilderOpen(true)}
              className="glass-pill-button inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-semibold text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2114]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Buat Kuesioner</span>
            </button>
          </div>
        </div>
      </div>

      {/* Kuesioner Saya List */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base sm:text-lg font-semibold text-[#2D2114]">
            Kuesioner Saya
          </h2>
          {questionnaires.length > 2 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="text-xs font-semibold text-[#614B35] hover:text-[#2D2114] transition-colors"
            >
              {showAll ? 'Tampilkan Ringkas' : `Lihat Semua (${questionnaires.length}) →`}
            </button>
          )}
        </div>

        <div className="space-y-3">
          {visibleQuestionnaires.map((q) => {
            const isActive = q.id === activeQuestionnaireId;
            return (
              <div
                key={q.id}
                className={`glass-card rounded-2xl p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-150 ${
                  isActive ? 'border-[#FFC146]' : ''
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FFEECD] to-[#FFD581]/75 border border-white/80 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#C27803]" />
                  </div>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectQuestionnaire(q.id);
                        setPreviewTarget(q);
                      }}
                      className="font-display font-semibold text-sm sm:text-base text-[#2D2114] hover:text-[#B36B00] transition-colors text-left truncate block max-w-full"
                    >
                      {q.title}
                    </button>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#614B35] mt-1">
                      <span className="font-medium text-[#2D2114]">{q.status}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {q.sentCount.toLocaleString('id-ID')} terkirim
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {q.collectedCount.toLocaleString('id-ID')} terkumpul
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.platform}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 relative">
                  <span className="text-xs text-[#8A7156] mr-2 tabular-nums">
                    {q.createdAt}
                  </span>

                  <button
                    type="button"
                    onClick={() => setShareTarget(q)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFAF0]/85 border border-[#FFD581]/70 text-xs font-semibold text-[#2D2114] hover:bg-[#FFEECD] transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#FFB41D]" />
                    <span>Bagikan</span>
                  </button>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(openMenuId === q.id ? null : q.id)}
                      className="p-2 rounded-xl text-[#614B35] hover:bg-[#FFEECD]/70 transition-colors"
                      aria-label={`Opsi untuk ${q.title}`}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {openMenuId === q.id && (
                      <div className="absolute right-0 bottom-10 sm:top-10 sm:bottom-auto w-56 z-30 rounded-2xl bg-[#FFFAF0]/95 backdrop-blur-xl border border-[#FFD581]/70 shadow-xl p-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewTarget(q);
                            setOpenMenuId(null);
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#2D2114] hover:bg-[#FFEECD]/70 flex items-center gap-2"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#FFB41D]" />
                          <span>Lihat Pertanyaan ({q.questions.length})</span>
                        </button>
                        {q.status === 'Draft' ? (
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateQuestionnaire({
                                ...q,
                                status: 'Terkirim',
                                sentCount: q.sentCount || 200,
                              });
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#2D2114] hover:bg-[#FFEECD]/70 flex items-center gap-2"
                          >
                            <Send className="w-3.5 h-3.5 text-[#FFB41D]" />
                            <span>Kirim Sekarang</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              onSimulateResponses(q.id, 25);
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#2D2114] hover:bg-[#FFEECD]/70 flex items-center gap-2"
                          >
                            <Users className="w-3.5 h-3.5 text-[#FFB41D]" />
                            <span>Catat +25 Responden Baru</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onSelectQuestionnaire(q.id);
                            onGoToAnalysis();
                            setOpenMenuId(null);
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#2D2114] hover:bg-[#FFEECD]/70 flex items-center gap-2"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#FFB41D]" />
                          <span>Lihat Analisis</span>
                        </button>
                        {questionnaires.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteQuestionnaire(q.id);
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#B42318] hover:bg-[#FEE4E2]/60 flex items-center gap-2"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus Kuesioner</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Builder Modal */}
      {builderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2D2114]/30 backdrop-blur-sm"
            onClick={() => setBuilderOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#FFFAF0]/95 backdrop-blur-2xl border border-white/85 shadow-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#2D2114]">
                  Buat Kuesioner Baru
                </h2>
                <p className="text-xs text-[#614B35] mt-1">
                  Susun pertanyaan penelitian dan pilih saluran distribusi utama.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBuilderOpen(false)}
                className="p-2 rounded-xl text-[#614B35] hover:bg-[#FFEECD]"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
                  Judul Kuesioner
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Persepsi Mahasiswa terhadap Pembelajaran Hibrida"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/85 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
                    Deskripsi Singkat
                  </label>
                  <input
                    type="text"
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Tujuan singkat untuk responden"
                    className="w-full px-4 py-2.5 rounded-2xl bg-white/85 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
                    Platform Distribusi
                  </label>
                  <select
                    value={newPlatform}
                    onChange={(e) =>
                      setNewPlatform(e.target.value as DistributionPlatform)
                    }
                    className="w-full px-4 py-2.5 rounded-2xl bg-white/85 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                  >
                    <option value="Google Form">Google Form</option>
                    <option value="Instagram">Instagram</option>
                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                </div>
              </div>

              {/* Question List */}
              <div className="space-y-2.5 pt-2">
                <p className="text-xs font-semibold text-[#2D2114]">
                  Daftar Pertanyaan ({newQuestions.length})
                </p>
                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {newQuestions.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 p-3 rounded-2xl bg-[#FFEECD]/55 border border-[#FFD581]/50"
                    >
                      <div className="text-xs">
                        <p className="font-semibold text-[#2D2114]">
                          {idx + 1}. {item.text}
                        </p>
                        <p className="text-[#8A7156] mt-0.5">Tipe: {item.type}</p>
                      </div>
                      {newQuestions.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setNewQuestions((prev) =>
                              prev.filter((qItem) => qItem.id !== item.id)
                            )
                          }
                          className="text-[#8A7156] hover:text-[#B42318] p-1"
                          aria-label="Hapus pertanyaan"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Add question inline */}
                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <input
                    type="text"
                    value={questionDraftText}
                    onChange={(e) => setQuestionDraftText(e.target.value)}
                    placeholder="Tulis pertanyaan baru..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-white/90 border border-[#FFD581] text-xs text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                  />
                  <select
                    value={questionDraftType}
                    onChange={(e) =>
                      setQuestionDraftType(e.target.value as QuestionType)
                    }
                    className="px-3 py-2 rounded-xl bg-white/90 border border-[#FFD581] text-xs text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                  >
                    <option value="Skala Likert">Skala Likert</option>
                    <option value="Pilihan Ganda">Pilihan Ganda</option>
                    <option value="Isian Singkat">Isian Singkat</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleAddQuestionDraft}
                    className="px-4 py-2 rounded-xl bg-[#FFEECD] border border-[#FFC146] text-xs font-semibold text-[#2D2114] hover:bg-[#FFD581]/70 transition-colors whitespace-nowrap"
                  >
                    + Tambah
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-[#FFD581]/40">
              <button
                type="button"
                onClick={() => handleSaveNewQuestionnaire(false)}
                className="px-5 py-2.5 rounded-full bg-[#FFFAF0] border border-[#FFD581] text-xs font-semibold text-[#614B35] hover:bg-[#FFEECD]"
              >
                Simpan sebagai Draft
              </button>
              <button
                type="button"
                onClick={() => handleSaveNewQuestionnaire(true)}
                className="glass-pill-button px-6 py-2.5 rounded-full font-display text-xs font-semibold inline-flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Simpan & Sebarkan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {shareTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2D2114]/30 backdrop-blur-sm"
            onClick={() => setShareTarget(null)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl bg-[#FFFAF0]/95 backdrop-blur-2xl border border-white/85 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#2D2114]">
                  Bagikan Kuesioner
                </h2>
                <p className="text-xs text-[#614B35] mt-0.5 line-clamp-1">
                  {shareTarget.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShareTarget(null)}
                className="p-1.5 rounded-xl text-[#614B35] hover:bg-[#FFEECD]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-2xl bg-[#FFEECD]/60 border border-[#FFD581]">
              <input
                type="text"
                readOnly
                value={shareTarget.shareUrl}
                className="flex-1 bg-transparent px-2 text-xs text-[#2D2114] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleCopyLink(shareTarget)}
                className="px-3.5 py-2 rounded-xl bg-[#FFC146] text-xs font-semibold text-[#2D2114] hover:bg-[#FFB41D] inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                {copiedId === shareTarget.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Tautan</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              {(['WhatsApp', 'Instagram', 'Google Form'] as DistributionPlatform[]).map(
                (ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      onUpdateQuestionnaire({
                        ...shareTarget,
                        status: 'Terkirim',
                        platform: ch,
                        sentCount: Math.max(shareTarget.sentCount, 250),
                      });
                      handleCopyLink(shareTarget);
                    }}
                    className="p-3 rounded-2xl bg-[#FFFAF0] border border-[#FFD581]/70 hover:border-[#FFB41D] text-xs font-semibold text-[#2D2114] transition-colors"
                  >
                    Sebar ke {ch}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Question Preview Modal */}
      {previewTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2D2114]/30 backdrop-blur-sm"
            onClick={() => setPreviewTarget(null)}
          />
          <div className="relative z-10 w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-[#FFFAF0]/95 backdrop-blur-2xl border border-white/85 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#2D2114]">
                  {previewTarget.title}
                </h2>
                <p className="text-xs text-[#614B35] mt-1">{previewTarget.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTarget(null)}
                className="p-1.5 rounded-xl text-[#614B35] hover:bg-[#FFEECD]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {previewTarget.questions.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#FFEECD]/45 border border-[#FFD581]/50 space-y-1.5"
                >
                  <p className="text-xs font-semibold text-[#2D2114]">
                    {idx + 1}. {item.text}
                  </p>
                  <p className="text-[11px] text-[#8A7156]">Tipe: {item.type}</p>
                  {item.options && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.options.map((opt) => (
                        <span
                          key={opt}
                          className="text-[11px] text-[#614B35] bg-[#FFFAF0]/90 px-2 py-0.5 rounded-lg border border-[#FFD581]/40"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onSelectQuestionnaire(previewTarget.id);
                  setPreviewTarget(null);
                  onGoToAnalysis();
                }}
                className="glass-pill-button px-5 py-2.5 rounded-full text-xs font-semibold"
              >
                Lihat Analisis Kuesioner →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
