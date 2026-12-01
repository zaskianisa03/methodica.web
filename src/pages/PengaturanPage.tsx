import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { UserProfile } from '../types/research';

interface PengaturanPageProps {
  user: UserProfile;
  targetRespondents: number;
  onSaveSettings: (user: UserProfile, targetRespondents: number) => void;
  onResetDemo: () => void;
}

export const PengaturanPage: React.FC<PengaturanPageProps> = ({
  user,
  targetRespondents,
  onSaveSettings,
  onResetDemo,
}) => {
  const [formUser, setFormUser] = useState<UserProfile>(user);
  const [target, setTarget] = useState<number>(targetRespondents);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(
      {
        ...formUser,
        name: formUser.name.trim() || 'Kinanti',
      },
      Math.max(10, Number(target) || 1000)
    );
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="px-6 sm:px-8 pb-8 pt-2 space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2D2114]">
          Pengaturan
        </h1>
        <p className="text-sm text-[#614B35] mt-1">
          Sesuaikan profil peneliti dan preferensi penelitianmu.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-card rounded-3xl p-6 sm:p-7 max-w-2xl space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
              Nama Pengguna
            </label>
            <input
              type="text"
              value={formUser.name}
              onChange={(e) =>
                setFormUser((prev) => ({ ...prev, name: e.target.value }))
              }
              maxLength={40}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFAF0]/90 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
            />
            <p className="text-[11px] text-[#8A7156] mt-1">
              Ditampilkan pada sapaan Welcome dan laporan PDF.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
              Email Akademik
            </label>
            <input
              type="email"
              value={formUser.email}
              onChange={(e) =>
                setFormUser((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFAF0]/90 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
              Universitas / Institusi
            </label>
            <input
              type="text"
              value={formUser.university}
              onChange={(e) =>
                setFormUser((prev) => ({ ...prev, university: e.target.value }))
              }
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFAF0]/90 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
              Program Studi
            </label>
            <input
              type="text"
              value={formUser.studyProgram}
              onChange={(e) =>
                setFormUser((prev) => ({
                  ...prev,
                  studyProgram: e.target.value,
                }))
              }
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFAF0]/90 border border-[#FFD581] text-sm text-[#2D2114] focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
            />
          </div>
        </div>

        <div className="max-w-xs">
          <label className="block text-xs font-semibold text-[#2D2114] mb-1.5">
            Target Responden Kampanye
          </label>
          <input
            type="number"
            min={10}
            max={100000}
            step={50}
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFAF0]/90 border border-[#FFD581] text-sm text-[#2D2114] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FFB41D]"
          />
        </div>

        <div className="pt-3 border-t border-[#FFD581]/40 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFAF0] border border-[#FFD581] text-xs font-semibold text-[#614B35] hover:bg-[#FFEECD] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Atur Ulang Data Awal</span>
          </button>

          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="text-xs font-semibold text-[#2D2114] inline-flex items-center gap-1">
                <Check className="w-4 h-4 text-[#FFB41D]" />
                Tersimpan
              </span>
            )}
            <button
              type="submit"
              className="glass-pill-button px-6 py-2.5 rounded-full font-display text-sm font-semibold"
            >
              Simpan Pengaturan
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
