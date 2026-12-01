import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  Lightbulb,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { Questionnaire } from '../types/research';
import {
  DonutDistributionChart,
  TrendAreaChart,
} from '../components/Charts';

interface AnalisisPageProps {
  questionnaires: Questionnaire[];
  activeQuestionnaire: Questionnaire;
  onSelectQuestionnaire: (id: string) => void;
  onGoToReport: () => void;
}

export const AnalisisPage: React.FC<AnalisisPageProps> = ({
  questionnaires,
  activeQuestionnaire,
  onSelectQuestionnaire,
  onGoToReport,
}) => {
  const [distMode, setDistMode] = useState<'gender' | 'age'>('gender');

  const genderSegments = [
    {
      label: 'Perempuan',
      pct: activeQuestionnaire.genderDistribution.femalePct,
      color: '#FFB41D',
    },
    {
      label: 'Laki-laki',
      pct: activeQuestionnaire.genderDistribution.malePct,
      color: '#FFD581',
    },
  ];

  const ageColors = ['#FFB41D', '#FFC146', '#FFEECD'];
  const ageSegments = activeQuestionnaire.ageDistribution.map((item, idx) => ({
    label: item.label,
    pct: item.pct,
    color: ageColors[idx % ageColors.length],
  }));

  return (
    <div className="px-6 sm:px-8 pb-8 pt-2 space-y-5">
      {/* Header + Questionnaire selector */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2114]">
            Analisis
          </h1>
          <p className="text-sm text-[#614B35] mt-1">
            Lihat hasil penelitianmu dalam bentuk visual.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative">
            <select
              value={activeQuestionnaire.id}
              onChange={(e) => onSelectQuestionnaire(e.target.value)}
              aria-label="Pilih kuesioner untuk dianalisis"
              className="appearance-none pl-3.5 pr-8 py-2 rounded-2xl bg-[#FFFAF0]/90 border border-[#FFD581]/80 text-xs font-semibold text-[#2D2114] max-w-[260px] truncate cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
            >
              {questionnaires.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.title}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#614B35] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>

          <button
            type="button"
            onClick={onGoToReport}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#FFC146] hover:bg-[#FFB41D] text-xs font-semibold text-[#2D2114] transition-colors whitespace-nowrap"
          >
            <span>Laporan Akhir</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Top 3-Column Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 items-stretch">
        {/* Card 1: Ringkasan Hasil */}
        <section className="xl:col-span-3 glass-card rounded-3xl p-5 flex flex-col justify-between">
          <h2 className="font-display text-sm sm:text-base font-semibold text-[#2D2114]">
            Ringkasan Hasil
          </h2>

          <div className="flex items-center justify-between gap-3 my-4">
            <div>
              <p className="font-display text-3xl sm:text-4xl font-bold text-[#2D2114] tabular-nums leading-none">
                {activeQuestionnaire.collectedCount.toLocaleString('id-ID')}
              </p>
              <p className="text-sm font-medium text-[#614B35] mt-1">
                Responden
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFEECD] to-[#FFD581]/80 border border-white/80 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6 text-[#C27803]" />
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2D2114]">
            <TrendingUp className="w-4 h-4 text-[#FFB41D]" />
            <span className="tabular-nums">+{activeQuestionnaire.growthPct}%</span>
            <span className="font-normal text-[#8A7156]">minggu ini</span>
          </div>
        </section>

        {/* Card 2: Distribusi Responden */}
        <section className="xl:col-span-5 glass-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-sm sm:text-base font-semibold text-[#2D2114]">
              Distribusi Responden
            </h2>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FFEECD]/70 border border-white/70">
              <button
                type="button"
                onClick={() => setDistMode('gender')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  distMode === 'gender'
                    ? 'bg-[#FFFAF0] text-[#2D2114] shadow-xs'
                    : 'text-[#614B35] hover:text-[#2D2114]'
                }`}
              >
                Gender
              </button>
              <button
                type="button"
                onClick={() => setDistMode('age')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  distMode === 'age'
                    ? 'bg-[#FFFAF0] text-[#2D2114] shadow-xs'
                    : 'text-[#614B35] hover:text-[#2D2114]'
                }`}
              >
                Usia
              </button>
            </div>
          </div>

          <DonutDistributionChart
            segments={distMode === 'gender' ? genderSegments : ageSegments}
            centerLabel={
              distMode === 'gender'
                ? `${activeQuestionnaire.genderDistribution.femalePct}%`
                : `${activeQuestionnaire.ageDistribution[1]?.pct ?? 46}%`
            }
          />
        </section>

        {/* Card 3: Insight Utama */}
        <section className="md:col-span-2 xl:col-span-4 glass-card rounded-3xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-[#2D2114] mb-3">
              Insight Utama
            </h2>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFEECD] border border-white/80 flex items-center justify-center shrink-0 mt-0.5">
                <Lightbulb className="w-4.5 h-4.5 text-[#FFB41D]" />
              </div>
              <p className="text-sm text-[#2D2114] leading-relaxed font-medium">
                {activeQuestionnaire.keyInsight}
              </p>
            </div>
          </div>

          {activeQuestionnaire.secondaryInsights.length > 0 && (
            <ul className="mt-3 pt-3 border-t border-[#FFD581]/35 space-y-1.5 text-xs text-[#614B35]">
              {activeQuestionnaire.secondaryInsights.slice(0, 2).map((item) => (
                <li key={item} className="leading-relaxed">
                  · {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Bottom Full-Width Card: Tren Responden */}
      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="font-display text-sm sm:text-base font-semibold text-[#2D2114]">
            Tren Responden
          </h2>
          <span className="text-xs text-[#8A7156]">
            Aktivitas harian (Sen – Min)
          </span>
        </div>

        <TrendAreaChart data={activeQuestionnaire.weeklyTrend} height={175} />
      </section>
    </div>
  );
};
