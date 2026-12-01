import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  FileText,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import {
  CampaignConfig,
  DistributionPlatform,
  ResearchPurpose,
  TargetAudience,
} from '../types/research';
import { TargetIllustration } from '../components/Illustrations';

interface TargetKampanyePageProps {
  campaign: CampaignConfig;
  onSaveAndContinue: (updated: CampaignConfig) => void;
}

const PURPOSES: ResearchPurpose[] = [
  'Skripsi / Tugas Akhir',
  'Tugas Kuliah',
  'Penelitian Mandiri',
];

const AUDIENCES: TargetAudience[] = ['Mahasiswa', 'Pelajar', 'Umum'];

const PLATFORMS: {
  id: DistributionPlatform;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
}[] = [
  {
    id: 'Google Form',
    label: 'Google Form',
    icon: FileText,
    accentClass: 'text-[#6E45B5]',
  },
  {
    id: 'Instagram',
    label: 'Instagram',
    icon: Instagram,
    accentClass: 'text-[#C13584]',
  },
  {
    id: 'WhatsApp',
    label: 'WhatsApp',
    icon: MessageCircle,
    accentClass: 'text-[#1E8E3E]',
  },
];

export const TargetKampanyePage: React.FC<TargetKampanyePageProps> = ({
  campaign,
  onSaveAndContinue,
}) => {
  const [purpose, setPurpose] = useState<ResearchPurpose>(campaign.purpose);
  const [audience, setAudience] = useState<TargetAudience>(campaign.audience);
  const [platforms, setPlatforms] = useState<DistributionPlatform[]>(
    campaign.platforms.length > 0 ? campaign.platforms : ['Google Form']
  );
  const [targetRespondents, setTargetRespondents] = useState<number>(
    campaign.targetRespondents
  );

  const togglePlatform = (p: DistributionPlatform) => {
    setPlatforms((prev) => {
      if (prev.includes(p)) {
        return prev.length > 1 ? prev.filter((item) => item !== p) : prev;
      }
      return [...prev, p];
    });
  };

  const handleSubmit = () => {
    onSaveAndContinue({
      purpose,
      audience,
      platforms,
      targetRespondents: Math.max(10, Number(targetRespondents) || 100),
      isConfigured: true,
    });
  };

  return (
    <div className="px-6 sm:px-8 pb-8 pt-2 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2114]">
          Target Kampanye
        </h1>
        <p className="text-sm text-[#614B35] mt-1">
          Tentukan arah penelitianmu dengan jelas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Glassmorphic Configuration Panel */}
        <div className="lg:col-span-8 glass-card rounded-3xl p-5 sm:p-7 space-y-6">
          {/* Tujuan Penelitian */}
          <div className="space-y-3">
            <h2 className="font-display text-sm sm:text-base font-semibold text-[#2D2114]">
              Tujuan Penelitian
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {PURPOSES.map((item) => {
                const selected = purpose === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPurpose(item)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D] ${
                      selected
                        ? 'bg-[#FFFAF0] border-2 border-[#FFC146] text-[#2D2114] shadow-sm font-semibold'
                        : 'bg-[#FFFAF0]/55 border border-[#FFD581]/50 text-[#614B35] hover:bg-[#FFFAF0]/85'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                        selected
                          ? 'bg-[#FFC146] border-[#FFB41D] text-[#FFFAF0]'
                          : 'border-[#D4B07A] bg-white/70'
                      }`}
                    >
                      {selected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Audiens */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-sm sm:text-base font-semibold text-[#2D2114]">
                Target Audiens
              </h2>
              <label className="inline-flex items-center gap-2 text-xs text-[#614B35]">
                <span>Target Responden:</span>
                <input
                  type="number"
                  min={10}
                  max={100000}
                  step={50}
                  value={targetRespondents}
                  onChange={(e) => setTargetRespondents(Number(e.target.value))}
                  className="w-24 px-2.5 py-1 rounded-xl bg-[#FFFAF0]/90 border border-[#FFD581] text-[#2D2114] font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {AUDIENCES.map((item) => {
                const selected = audience === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAudience(item)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D] ${
                      selected
                        ? 'bg-[#FFFAF0] border-2 border-[#FFC146] text-[#2D2114] shadow-sm font-semibold'
                        : 'bg-[#FFFAF0]/55 border border-[#FFD581]/50 text-[#614B35] hover:bg-[#FFFAF0]/85'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                        selected
                          ? 'bg-[#FFC146] border-[#FFB41D] text-[#FFFAF0]'
                          : 'border-[#D4B07A] bg-white/70'
                      }`}
                    >
                      {selected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Platform Distribusi */}
          <div className="space-y-3">
            <h2 className="font-display text-sm sm:text-base font-semibold text-[#2D2114]">
              Platform Distribusi
            </h2>
            <div className="flex flex-wrap gap-3">
              {PLATFORMS.map((plat) => {
                const Icon = plat.icon;
                const selected = platforms.includes(plat.id);
                return (
                  <button
                    key={plat.id}
                    type="button"
                    onClick={() => togglePlatform(plat.id)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D] ${
                      selected
                        ? 'bg-[#FFFAF0] border-2 border-[#FFC146] text-[#2D2114] shadow-sm font-semibold'
                        : 'bg-[#FFFAF0]/55 border border-[#FFD581]/50 text-[#614B35] hover:bg-[#FFFAF0]/85'
                    }`}
                  >
                    <span className="w-7 h-7 rounded-xl bg-[#FFEECD]/75 flex items-center justify-center">
                      <Icon className={`w-4 h-4 ${plat.accentClass}`} />
                    </span>
                    <span>{plat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Target Illustration & Lanjutkan CTA */}
        <div className="lg:col-span-4 flex flex-col items-center justify-between gap-6">
          <TargetIllustration />
          <div className="w-full flex justify-center lg:justify-end">
            <button
              type="button"
              onClick={handleSubmit}
              className="glass-pill-button inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-display font-semibold text-base whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2114]"
            >
              <span>Lanjutkan</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
