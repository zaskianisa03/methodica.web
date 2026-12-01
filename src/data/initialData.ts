import { MethodicaState, TrendRange } from '../types/research';

export const INITIAL_STATE: MethodicaState = {
  user: {
    name: 'Kinanti',
    university: 'Universitas Indonesia',
    studyProgram: 'Ilmu Komunikasi & Pemasaran',
    email: 'kinanti@ui.ac.id',
  },
  campaign: {
    purpose: 'Skripsi / Tugas Akhir',
    audience: 'Mahasiswa',
    platforms: ['Google Form', 'Instagram', 'WhatsApp'],
    targetRespondents: 1000,
    isConfigured: true,
  },
  activeQuestionnaireId: 'q-medsos-2026',
  trendRange: '7 Hari',
  questionnaires: [
    {
      id: 'q-medsos-2026',
      title: 'Pengaruh Media Sosial terhadap Minat Beli',
      description:
        'Kuesioner penelitian mengenai intensitas paparan konten media sosial, ulasan kreator, dan pengaruhnya terhadap minat beli mahasiswa.',
      status: 'Terkirim',
      sentCount: 850,
      collectedCount: 734,
      createdAt: '12 Jun 2026',
      platform: 'Google Form',
      shareUrl: 'https://methodica.app/q/pengaruh-medsos-minat-beli',
      growthPct: 12,
      genderDistribution: {
        femalePct: 65,
        malePct: 35,
      },
      ageDistribution: [
        { label: '18–20 th', pct: 42 },
        { label: '21–23 th', pct: 46 },
        { label: '24+ th', pct: 12 },
      ],
      weeklyTrend: [
        { label: 'Sen', value: 185 },
        { label: 'Sel', value: 268 },
        { label: 'Rab', value: 354 },
        { label: 'Kam', value: 448 },
        { label: 'Jum', value: 562 },
        { label: 'Sab', value: 645 },
        { label: 'Min', value: 734 },
      ],
      keyInsight:
        'Sebagian besar responden menunjukkan ketertarikan yang tinggi terhadap topik penelitian ini.',
      secondaryInsights: [
        '65% responden berjenis kelamin perempuan dengan tingkat respons tertinggi pada kelompok usia 21–23 tahun (46%).',
        'Konten video pendek dan ulasan produk autentik mendorong 78% responden untuk mempertimbangkan pembelian.',
        'Tingkat penyelesaian kuesioner mencapai 86,4% dari total 850 undangan yang terkirim.',
      ],
      questions: [
        {
          id: 'item-1',
          text: 'Seberapa sering Anda melihat ulasan produk di media sosial dalam satu minggu?',
          type: 'Skala Likert',
          options: ['1 - Sangat Jarang', '2 - Jarang', '3 - Cukup Sering', '4 - Sering', '5 - Sangat Sering'],
        },
        {
          id: 'item-2',
          text: 'Platform media sosial apa yang paling memengaruhi minat beli Anda?',
          type: 'Pilihan Ganda',
          options: ['Instagram', 'TikTok', 'YouTube', 'X / Twitter'],
        },
        {
          id: 'item-3',
          text: 'Ulasan jujur dari sesama mahasiswa meningkatkan kepercayaan saya terhadap produk.',
          type: 'Skala Likert',
          options: ['1 - Sangat Tidak Setuju', '2 - Tidak Setuju', '3 - Netral', '4 - Setuju', '5 - Sangat Setuju'],
        },
        {
          id: 'item-4',
          text: 'Apakah promo eksklusif di media sosial mendorong Anda untuk segera membeli?',
          type: 'Pilihan Ganda',
          options: ['Ya, sangat mendorong', 'Kadang-kadang', 'Tidak berpengaruh'],
        },
      ],
    },
    {
      id: 'q-literasi-digital',
      title: 'Kebiasaan Literasi Digital Mahasiswa Tingkat Akhir',
      description:
        'Survei pendukung mengenai pemanfaatan basis data jurnal daring dan alat manajemen referensi dalam penyusunan skripsi.',
      status: 'Draft',
      sentCount: 0,
      collectedCount: 0,
      createdAt: '18 Jun 2026',
      platform: 'WhatsApp',
      shareUrl: 'https://methodica.app/q/literasi-digital-skripsi',
      growthPct: 0,
      genderDistribution: {
        femalePct: 54,
        malePct: 46,
      },
      ageDistribution: [
        { label: '18–20 th', pct: 30 },
        { label: '21–23 th', pct: 58 },
        { label: '24+ th', pct: 12 },
      ],
      weeklyTrend: [
        { label: 'Sen', value: 0 },
        { label: 'Sel', value: 0 },
        { label: 'Rab', value: 0 },
        { label: 'Kam', value: 0 },
        { label: 'Jum', value: 0 },
        { label: 'Sab', value: 0 },
        { label: 'Min', value: 0 },
      ],
      keyInsight:
        'Kuesioner masih dalam tahap penyusunan dan siap disebarkan ke responden.',
      secondaryInsights: [
        'Bagikan tautan kuesioner melalui WhatsApp atau Google Form untuk mulai mengumpulkan data.',
      ],
      questions: [
        {
          id: 'lit-1',
          text: 'Seberapa sering Anda mengakses jurnal ilmiah internasional dalam penyusunan tugas akhir?',
          type: 'Skala Likert',
          options: ['1 - Sangat Jarang', '2 - Jarang', '3 - Cukup', '4 - Sering', '5 - Sangat Sering'],
        },
        {
          id: 'lit-2',
          text: 'Kendala terbesar apa yang Anda hadapi saat mengelola data penelitian?',
          type: 'Isian Singkat',
        },
      ],
    },
  ],
  report: {
    title: 'Pengaruh Media Sosial terhadap Minat Beli Mahasiswa',
    analysisSummary:
      'Dari total target 1.000 responden dan 850 kuesioner yang telah dikirimkan melalui Google Form, Instagram, dan WhatsApp, terkumpul sebanyak 734 responden valid (tingkat respons 86,4%). Mayoritas responden adalah perempuan (65%) dan laki-laki (35%) dengan pertumbuhan pengisian meningkat stabil sebesar +12% dalam 7 hari terakhir.',
    conclusion:
      'Paparan konten media sosial—khususnya ulasan produk autentik dan demonstrasi singkat—memiliki hubungan positif yang kuat terhadap peningkatan minat beli di kalangan mahasiswa. Tingkat keterlibatan responden menunjukkan relevansi topik yang tinggi dengan perilaku konsumsi digital saat ini.',
    recommendation:
      '1. Lakukan uji validitas dan reliabilitas lanjutan pada instrumen skala Likert sebelum analisis regresi final.\n2. Pertahankan distribusi melalui Instagram Story dan komunitas WhatsApp mahasiswa untuk mencapai target penuh 1.000 responden.\n3. Sertakan segmentasi fakultas pada bab pembahasan untuk memperkaya implikasi praktis penelitian.',
    lastUpdated: '12 Jun 2026',
  },
  notifications: [
    {
      id: 'notif-1',
      title: 'Target Responden 73,4% Tercapai',
      message: 'Kuesioner "Pengaruh Media Sosial terhadap Minat Beli" telah mengumpulkan 734 dari 1.000 target responden.',
      time: '10 menit lalu',
      read: false,
      targetPage: 'analisis',
    },
    {
      id: 'notif-2',
      title: 'Distribusi Google Form Aktif',
      message: '850 undangan kuesioner berhasil terkirim ke kelompok audiens Mahasiswa.',
      time: '2 jam lalu',
      read: false,
      targetPage: 'kuesioner',
    },
    {
      id: 'notif-3',
      title: 'Draf Laporan Akhir Siap',
      message: 'Ringkasan analisis, kesimpulan, dan rekomendasi telah diperbarui otomatis.',
      time: 'Hari ini',
      read: true,
      targetPage: 'laporan',
    },
  ],
  completedStages: {
    target: true,
    kuesioner: true,
    pengumpulan: false,
    analisis: false,
    laporan: false,
  },
};

export function getTrendSeriesByRange(
  baseWeekly: { label: string; value: number }[],
  range: TrendRange
): { label: string; value: number }[] {
  if (range === '7 Hari') {
    return baseWeekly;
  }
  const latest = baseWeekly[baseWeekly.length - 1]?.value || 0;
  if (range === '14 Hari') {
    return [
      { label: 'H-14', value: Math.round(latest * 0.12) },
      { label: 'H-12', value: Math.round(latest * 0.21) },
      { label: 'H-10', value: Math.round(latest * 0.34) },
      { label: 'H-8', value: Math.round(latest * 0.45) },
      { label: 'H-6', value: Math.round(latest * 0.61) },
      { label: 'H-4', value: Math.round(latest * 0.78) },
      { label: 'H-2', value: Math.round(latest * 0.91) },
      { label: 'Hari Ini', value: latest },
    ];
  }
  return [
    { label: 'Mg 1', value: Math.round(latest * 0.16) },
    { label: 'Mg 2', value: Math.round(latest * 0.39) },
    { label: 'Mg 3', value: Math.round(latest * 0.68) },
    { label: 'Mg 4', value: latest },
  ];
}
