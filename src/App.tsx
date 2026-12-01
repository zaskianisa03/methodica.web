import React, { useState, useEffect } from 'react';
import {
  CampaignConfig,
  MethodicaState,
  PageId,
  Questionnaire,
  ReportContent,
  TrendRange,
  UserProfile,
} from './types/research';
import { INITIAL_STATE } from './data/initialData';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { HelpModal } from './components/HelpModal';
import { WelcomePage } from './pages/WelcomePage';
import { DashboardPage } from './pages/DashboardPage';
import { TargetKampanyePage } from './pages/TargetKampanyePage';
import { KuesionerPage } from './pages/KuesionerPage';
import { AnalisisPage } from './pages/AnalisisPage';
import { LaporanAkhirPage } from './pages/LaporanAkhirPage';
import { PengaturanPage } from './pages/PengaturanPage';

const STORAGE_KEY = 'methodica_research_state_v1';

export default function App() {
  const [state, setState] = useState<MethodicaState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MethodicaState;
        if (parsed && parsed.user && Array.isArray(parsed.questionnaires)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial state
    }
    return INITIAL_STATE;
  });

  const [currentPage, setCurrentPage] = useState<PageId>('welcome');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const activeQuestionnaire =
    state.questionnaires.find((q) => q.id === state.activeQuestionnaireId) ||
    state.questionnaires[0];

  const handleUpdateUserName = (name: string) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, name },
    }));
  };

  const handleSaveCampaign = (updatedCampaign: CampaignConfig) => {
    setState((prev) => ({
      ...prev,
      campaign: updatedCampaign,
      completedStages: { ...prev.completedStages, target: true },
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: 'Target Kampanye Diperbarui',
          message: `Tujuan "${updatedCampaign.purpose}" untuk audiens ${updatedCampaign.audience} siap dilanjutkan ke Kuesioner.`,
          time: 'Baru saja',
          read: false,
          targetPage: 'kuesioner',
        },
        ...prev.notifications,
      ],
    }));
    setCurrentPage('kuesioner');
  };

  const handleCreateQuestionnaire = (q: Questionnaire) => {
    setState((prev) => ({
      ...prev,
      questionnaires: [q, ...prev.questionnaires],
      activeQuestionnaireId: q.id,
      completedStages: {
        ...prev.completedStages,
        kuesioner: q.status === 'Terkirim' || prev.completedStages.kuesioner,
      },
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title:
            q.status === 'Terkirim'
              ? 'Kuesioner Baru Dibagikan'
              : 'Draft Kuesioner Disimpan',
          message: `"${q.title}" berhasil dibuat pada platform ${q.platform}.`,
          time: 'Baru saja',
          read: false,
          targetPage: 'kuesioner',
        },
        ...prev.notifications,
      ],
    }));
  };

  const handleUpdateQuestionnaire = (updated: Questionnaire) => {
    setState((prev) => ({
      ...prev,
      questionnaires: prev.questionnaires.map((item) =>
        item.id === updated.id ? updated : item
      ),
    }));
  };

  const handleDeleteQuestionnaire = (id: string) => {
    setState((prev) => {
      const remaining = prev.questionnaires.filter((q) => q.id !== id);
      if (remaining.length === 0) return prev;
      return {
        ...prev,
        questionnaires: remaining,
        activeQuestionnaireId:
          prev.activeQuestionnaireId === id
            ? remaining[0].id
            : prev.activeQuestionnaireId,
      };
    });
  };

  const handleSimulateResponses = (id: string, addedCount: number) => {
    setState((prev) => ({
      ...prev,
      questionnaires: prev.questionnaires.map((q) => {
        if (q.id !== id) return q;
        const nextCollected = q.collectedCount + addedCount;
        const nextSent = Math.max(q.sentCount, nextCollected + 20);
        const updatedTrend = q.weeklyTrend.map((pt, idx, arr) =>
          idx === arr.length - 1 ? { ...pt, value: pt.value + addedCount } : pt
        );
        return {
          ...q,
          collectedCount: nextCollected,
          sentCount: nextSent,
          weeklyTrend: updatedTrend,
          growthPct: q.growthPct + 3,
        };
      }),
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: `+${addedCount} Responden Baru Masuk`,
          message: 'Grafik tren dan ringkasan analisis telah diperbarui.',
          time: 'Baru saja',
          read: false,
          targetPage: 'analisis',
        },
        ...prev.notifications,
      ],
    }));
  };

  const handleUpdateReport = (updatedReport: ReportContent) => {
    setState((prev) => ({
      ...prev,
      report: updatedReport,
    }));
  };

  const handleMarkReportDownloaded = () => {
    setState((prev) => ({
      ...prev,
      completedStages: {
        ...prev.completedStages,
        analisis: true,
        laporan: true,
      },
    }));
  };

  const handleSaveSettings = (user: UserProfile, targetRespondents: number) => {
    setState((prev) => ({
      ...prev,
      user,
      campaign: {
        ...prev.campaign,
        targetRespondents,
      },
    }));
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
  };

  const handleMarkAllRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FFFAF0] overflow-x-hidden flex items-center justify-center p-2 sm:p-5 lg:p-8">
      {/* Ambient Soft Blurred Organic Shapes for Glassmorphism Depth */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#FFEECD]/90 blur-3xl" />
        <div className="absolute top-[18%] right-[-8%] w-[460px] h-[460px] rounded-full bg-[#FFD581]/55 blur-3xl" />
        <div className="absolute -bottom-32 left-[28%] w-[520px] h-[380px] rounded-full bg-[#FFC146]/30 blur-3xl" />
      </div>

      {/* Main Frosted Glass Application Frame */}
      <div className="relative z-10 w-full max-w-[1320px] min-h-[680px] glass-shell rounded-[28px] flex overflow-hidden">
        <Sidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          onOpenHelp={() => setHelpOpen(true)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <div className="flex-1 min-w-0 flex flex-col justify-between bg-gradient-to-br from-[#FFFAF0]/45 via-transparent to-[#FFEECD]/35">
          <div className="flex-1 flex flex-col">
            <TopBar
              userName={state.user.name}
              notifications={state.notifications}
              onMarkAllRead={handleMarkAllRead}
              onNavigate={setCurrentPage}
              onOpenMobileMenu={() => setMobileMenuOpen(true)}
            />

            <main className="flex-1 flex flex-col">
              {currentPage === 'welcome' && (
                <WelcomePage
                  userName={state.user.name}
                  onUpdateName={handleUpdateUserName}
                  onGetStarted={() => setCurrentPage('dashboard')}
                />
              )}

              {currentPage === 'dashboard' && (
                <DashboardPage
                  state={state}
                  activeQuestionnaire={activeQuestionnaire}
                  onNavigate={setCurrentPage}
                  onChangeTrendRange={(range: TrendRange) =>
                    setState((prev) => ({ ...prev, trendRange: range }))
                  }
                />
              )}

              {currentPage === 'target' && (
                <TargetKampanyePage
                  campaign={state.campaign}
                  onSaveAndContinue={handleSaveCampaign}
                />
              )}

              {currentPage === 'kuesioner' && (
                <KuesionerPage
                  questionnaires={state.questionnaires}
                  activeQuestionnaireId={activeQuestionnaire.id}
                  onSelectQuestionnaire={(id) =>
                    setState((prev) => ({ ...prev, activeQuestionnaireId: id }))
                  }
                  onCreateQuestionnaire={handleCreateQuestionnaire}
                  onUpdateQuestionnaire={handleUpdateQuestionnaire}
                  onDeleteQuestionnaire={handleDeleteQuestionnaire}
                  onSimulateResponses={handleSimulateResponses}
                  onGoToAnalysis={() => {
                    setState((prev) => ({
                      ...prev,
                      completedStages: { ...prev.completedStages, analisis: true },
                    }));
                    setCurrentPage('analisis');
                  }}
                />
              )}

              {currentPage === 'analisis' && (
                <AnalisisPage
                  questionnaires={state.questionnaires}
                  activeQuestionnaire={activeQuestionnaire}
                  onSelectQuestionnaire={(id) =>
                    setState((prev) => ({ ...prev, activeQuestionnaireId: id }))
                  }
                  onGoToReport={() => setCurrentPage('laporan')}
                />
              )}

              {currentPage === 'laporan' && (
                <LaporanAkhirPage
                  state={state}
                  activeQuestionnaire={activeQuestionnaire}
                  onUpdateReport={handleUpdateReport}
                  onMarkDownloaded={handleMarkReportDownloaded}
                />
              )}

              {currentPage === 'pengaturan' && (
                <PengaturanPage
                  user={state.user}
                  targetRespondents={state.campaign.targetRespondents}
                  onSaveSettings={handleSaveSettings}
                  onResetDemo={handleResetDemo}
                />
              )}
            </main>
          </div>
        </div>
      </div>

      <HelpModal
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
        onNavigate={setCurrentPage}
      />
    </div>
  );
}
