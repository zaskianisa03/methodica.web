import React from 'react';
import { X, BookOpen, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { PageId } from '../types/research';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, onNavigate }) => {
  if (!isOpen) return null;

  const steps: { step: string; title: string; desc: string; page: PageId }[] = [
    {
      step: '01',
      title: 'Tentukan Target Kampanye',
      desc: 'Pilih tujuan penelitian, target audiens, serta platform distribusi kuesioner.',
      page: 'target',
    },
    {
      step: '02',
      title: 'Buat & Bagikan Kuesioner',
      desc: 'Susun daftar pertanyaan dan sebarkan tautan survei ke responden.',
      page: 'kuesioner',
    },
    {
      step: '03',
      title: 'Pantau Analisis Data',
      desc: 'Lihat jumlah responden, distribusi demografi, tren harian, dan insight utama.',
      page: 'analisis',
    },
    {
      step: '04',
      title: 'Unduh Laporan Akhir (PDF)',
      desc: 'Tinjau hasil analisis, kesimpulan, serta rekomendasi lalu ekspor ke PDF.',
      page: 'laporan',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#2D2114]/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-modal-title"
        className="relative z-10 w-full max-w-lg rounded-3xl bg-[#FFFAF0]/95 backdrop-blur-2xl border border-white/85 shadow-2xl p-6 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="help-modal-title" className="font-display text-xl font-bold text-[#2D2114]">
              Pusat Bantuan Methodica
            </h2>
            <p className="text-sm text-[#614B35] mt-1">
              Panduan alur penelitian terstruktur untuk mahasiswa.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#614B35] hover:bg-[#FFEECD] transition-colors"
            aria-label="Tutup modal bantuan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {steps.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => {
                onNavigate(s.page);
                onClose();
              }}
              className="w-full text-left p-3.5 rounded-2xl bg-[#FFEECD]/45 hover:bg-[#FFEECD]/80 border border-[#FFD581]/50 transition-all duration-150 flex items-center justify-between gap-3 group"
            >
              <div className="flex items-start gap-3">
                <span className="font-display text-xs font-bold text-[#8A7156] pt-0.5 tabular-nums">
                  {s.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#2D2114]">{s.title}</p>
                  <p className="text-xs text-[#614B35] mt-0.5 leading-relaxed">{s.desc}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8A7156] shrink-0 group-hover:translate-x-0.5 group-hover:text-[#2D2114] transition-all" />
            </button>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-[#FFD581]/45 flex flex-wrap items-center justify-between gap-3 text-xs text-[#614B35]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#FFB41D]" />
              dukungan@methodica.id
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-[#FFB41D]" />
              Senin–Jumat, 08.00–17.00
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-medium text-[#2D2114]">
            <BookOpen className="w-3.5 h-3.5 text-[#FFB41D]" />
            Panduan v1.0
          </span>
        </div>
      </div>
    </div>
  );
};
