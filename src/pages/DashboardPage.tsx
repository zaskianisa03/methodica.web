import React from 'react';
import {
  Users,
  CheckSquare,
  FileSpreadsheet,
  BarChart2,
  Check,
  ChevronDown,
} from 'lucide-react';
import {
  MethodicaState,
  PageId,
  Questionnaire,
  TrendRange,
} from '../types/research';
import { getTrendSeriesByRange } from '../data/initialData';
import { TrendAreaChart } from '../components/Charts';

interface DashboardPageProps {
  state: MethodicaState;
  activeQuestionnaire: Questionnaire;
  onNavigate: (page: PageId) => void;
  onChangeTrendRange: (range: TrendRange) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  state,
  activeQuestionnaire,
  onNavigate,
  onChangeTrendRange,
}) => {
  const totalSent = state.questionnaires.reduce((acc, q) => acc + q.sentCount, 0);
  const totalCollected = state.questionnaires.reduce((acc, q) => acc + q.collectedCount, 0);
  const completedReportsCount = state.questionnaires.filter(
    (q) => q.collectedCount > 0
  ).length;

  const trendData = getTrendSeriesByRange(
    activeQuestionnaire.weeklyTrend,
    state.trendRange
  );

  const stages: {
    id: string;
    label: string;
    status: 'done' | 'active' | 'pending';
    targetPage: PageId;
  }[] = [
    {
      id: 'target',
      label: 'Target Kampanye',
      status: state.campaign.isConfigured ? 'done' : 'active',
      targetPage: 'target',
    },
    {
      id: 'kuesioner',
      label: 'Kuesioner',
      status: totalSent > 0 ? 'done' : state.campaign.isConfigured ? 'active' : 'pending',
      targetPage: 'kuesioner',
    },
    {
      id: 'pengumpulan',
      label: 'Pengumpulan Data',
      status:
        totalCollected >= state.campaign.targetRespondents
          ? 'done'
          : totalSent > 0
          ? 'active'
          : 'pending',
      targetPage: 'kuesioner',
    },
    {
      id: 'analisis',
      label: 'Analisis',
      status: state.completedStages.analisis
        ? 'done'
        : totalCollected > 0
        ? 'active'
        : 'pending',
      targetPage: 'analisis',
    },
    {
      id: 'laporan',
      label: 'Laporan Akhir',
      status: state.completedStages.laporan ? 'done' : 'pending',
      targetPage: 'laporan',
    },
  ];

  const kpiCards = [
    {
      label: 'Target Kampanye',
      value: state.campaign.targetRespondents.toLocaleString('id-ID'),
      unit: 'responden',
      icon: Users,
      page: 'target' as PageId,
    },
    {
      label: 'Kuesioner Terkirim',
      value: totalSent.toLocaleString('id-ID'),
      unit: 'responden',
      icon: CheckSquare,
      page: 'kuesioner' as PageId,
    },
    {
      label: 'Data Terkumpul',
      value: totalCollected.toLocaleString('id-ID'),
      unit: 'responden',
      icon: FileSpreadsheet,
      page: 'analisis' as PageId,
    },
    {
      label: 'Analisis Selesai',
      value: completedReportsCount.toLocaleString('id-ID'),
      unit: 'laporan',
      icon: BarChart2,
      page: 'laporan' as PageId,
    },
  ];

  return (
    <div className="px-6 sm:px-8 pb-8 pt-2 space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2114]">
          Dashboard
        </h1>
        <p className="text-sm text-[#614B35] mt-1">
          Pantau progres penelitianmu di sini!
        </p>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.page)}
              className="glass-card rounded-2xl p-4 sm:p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FFC146] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D] group"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FFEECD] to-[#FFD581]/75 border border-white/80 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#C27803]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#614B35] truncate">
                    {card.label}
                  </p>
                  <p className="font-display text-2xl font-bold text-[#2D2114] mt-1 tabular-nums leading-none">
                    {card.value}
                  </p>
                  <p className="text-xs text-[#8A7156] mt-1">{card.unit}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom 2-Column Row: Progres Penelitian + Tren Data */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Progres Penelitian */}
        <section className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3 mb-6">
            <h2 className="font-display text-base sm:text-lg font-semibold text-[#2D2114]">
              Progres Penelitian
            </h2>
            <span className="text-xs text-[#8A7156] tabular-nums">
              {Math.min(
                100,
                Math.round((totalCollected / Math.max(1, state.campaign.targetRespondents)) * 100)
              )}
              % target tercapai
            </span>
          </div>

          <div className="relative py-4">
            {/* Connecting track line (desktop) */}
            <div
              className="hidden sm:block absolute top-[34px] left-8 right-8 h-[3px] rounded-full bg-[#FFEECD]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative z-10">
              {stages.map((stage) => {
                const isDone = stage.status === 'done';
                const isActive = stage.status === 'active';
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => onNavigate(stage.targetPage)}
                    className="flex flex-col items-center text-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D] rounded-xl p-1"
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 ${
                        isDone
                          ? 'bg-gradient-to-br from-[#FFC146] to-[#FFB41D] text-[#FFFAF0] shadow-md'
                          : isActive
                          ? 'bg-[#FFFAF0] border-[3px] border-[#FFB41D] text-[#FFB41D] shadow-sm'
                          : 'bg-[#FFFAF0] border-2 border-[#FFD581] text-[#C29B61]'
                      } group-hover:scale-105`}
                    >
                      {isDone ? (
                        <Check className="w-4.5 h-4.5 stroke-[2.8]" />
                      ) : isActive ? (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFB41D]" />
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-[#FFD581]" />
                      )}
                    </div>
                    <span
                      className={`mt-2.5 text-xs leading-snug ${
                        isDone || isActive
                          ? 'font-semibold text-[#2D2114]'
                          : 'font-medium text-[#8A7156]'
                      }`}
                    >
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#FFD581]/35 flex flex-wrap items-center justify-between gap-2 text-xs text-[#614B35]">
            <span>
              Kampanye aktif: <strong className="text-[#2D2114]">{state.campaign.purpose}</strong> · {state.campaign.audience}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('target')}
              className="font-semibold text-[#B36B00] hover:text-[#2D2114] transition-colors whitespace-nowrap"
            >
              Atur Target →
            </button>
          </div>
        </section>

        {/* Tren Data */}
        <section className="lg:col-span-5 glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h2 className="font-display text-base sm:text-lg font-semibold text-[#2D2114]">
              Tren Data
            </h2>
            <div className="relative">
              <select
                value={state.trendRange}
                onChange={(e) => onChangeTrendRange(e.target.value as TrendRange)}
                aria-label="Pilih rentang waktu tren data"
                className="appearance-none pl-3 pr-7 py-1.5 rounded-xl bg-[#FFFAF0]/85 border border-[#FFD581]/70 text-xs font-medium text-[#2D2114] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
              >
                <option value="7 Hari">7 Hari</option>
                <option value="14 Hari">14 Hari</option>
                <option value="30 Hari">30 Hari</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#614B35] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="pt-2">
            <TrendAreaChart data={trendData} height={175} />
          </div>
        </section>
      </div>
    </div>
  );
};
