export type PageId =
  | 'welcome'
  | 'dashboard'
  | 'target'
  | 'kuesioner'
  | 'analisis'
  | 'laporan'
  | 'pengaturan';

export type ResearchPurpose =
  | 'Skripsi / Tugas Akhir'
  | 'Tugas Kuliah'
  | 'Penelitian Mandiri';

export type TargetAudience = 'Mahasiswa' | 'Pelajar' | 'Umum';

export type DistributionPlatform = 'Google Form' | 'Instagram' | 'WhatsApp';

export type QuestionnaireStatus = 'Terkirim' | 'Draft' | 'Selesai';

export type QuestionType = 'Skala Likert' | 'Pilihan Ganda' | 'Isian Singkat';

export interface QuestionItem {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
}

export interface TrendPoint {
  label: string;
  value: number;
}

export interface Questionnaire {
  id: string;
  title: string;
  description: string;
  status: QuestionnaireStatus;
  sentCount: number;
  collectedCount: number;
  createdAt: string;
  platform: DistributionPlatform;
  shareUrl: string;
  questions: QuestionItem[];
  genderDistribution: {
    femalePct: number;
    malePct: number;
  };
  ageDistribution: {
    label: string;
    pct: number;
  }[];
  weeklyTrend: TrendPoint[];
  growthPct: number;
  keyInsight: string;
  secondaryInsights: string[];
}

export interface CampaignConfig {
  purpose: ResearchPurpose;
  audience: TargetAudience;
  platforms: DistributionPlatform[];
  targetRespondents: number;
  isConfigured: boolean;
}

export interface ReportContent {
  title: string;
  analysisSummary: string;
  conclusion: string;
  recommendation: string;
  lastUpdated: string;
}

export interface UserProfile {
  name: string;
  university: string;
  studyProgram: string;
  email: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  targetPage: PageId;
}

export type TrendRange = '7 Hari' | '14 Hari' | '30 Hari';

export interface MethodicaState {
  user: UserProfile;
  campaign: CampaignConfig;
  questionnaires: Questionnaire[];
  activeQuestionnaireId: string;
  trendRange: TrendRange;
  report: ReportContent;
  notifications: NotificationItem[];
  completedStages: {
    target: boolean;
    kuesioner: boolean;
    pengumpulan: boolean;
    analisis: boolean;
    laporan: boolean;
  };
}
