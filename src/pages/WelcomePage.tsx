import React, { useState } from 'react';
import { ArrowRight, Pencil, Check } from 'lucide-react';
import { WelcomeIllustration } from '../components/Illustrations';

interface WelcomePageProps {
  userName: string;
  onUpdateName: (name: string) => void;
  onGetStarted: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({
  userName,
  onUpdateName,
  onGetStarted,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(userName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim();
    if (cleaned) {
      onUpdateName(cleaned);
    } else {
      setDraftName(userName);
    }
    setIsEditingName(false);
  };

  return (
    <div className="flex-1 flex items-center px-6 sm:px-10 lg:px-12 py-8 lg:py-10">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Welcome Greeting & CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-[#2D2114] leading-[1.12] [text-wrap:balance]">
              Welcome,{' '}
              <span className="inline-flex items-baseline gap-2">
                <span>{userName}!</span>
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(userName);
                    setIsEditingName((prev) => !prev);
                  }}
                  title="Ubah nama pengguna"
                  aria-label="Ubah nama pengguna"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[#8A7156] hover:text-[#2D2114] hover:bg-[#FFEECD] transition-colors align-middle"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              </span>
            </h1>

            {isEditingName && (
              <form onSubmit={handleSaveName} className="flex items-center gap-2 pt-1 max-w-xs">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={32}
                  placeholder="Masukkan nama Anda"
                  autoFocus
                  className="flex-1 px-3.5 py-2 text-sm rounded-xl bg-[#FFFAF0]/90 border border-[#FFD581] text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-[#FFC146] text-[#2D2114] text-xs font-semibold hover:bg-[#FFB41D] transition-colors inline-flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan</span>
                </button>
              </form>
            )}

            <p className="text-base sm:text-lg text-[#614B35] leading-relaxed max-w-md">
              Kelola seluruh proses penelitian dengan lebih mudah dan terstruktur bersama Methodica.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onGetStarted}
              className="glass-pill-button inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-display font-semibold text-base whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2114]"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Right Column: Research Illustration */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <WelcomeIllustration />
        </div>
      </div>
    </div>
  );
};
