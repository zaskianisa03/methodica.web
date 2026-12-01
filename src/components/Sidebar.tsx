import React from 'react';
import {
  Home,
  Target,
  ClipboardCheck,
  BarChart3,
  FileText,
  Settings,
  Headphones,
  ArrowRight,
  X,
} from 'lucide-react';
import { PageId } from '../types/research';

interface SidebarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenHelp: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'target', label: 'Target Kampanye', icon: Target },
  { id: 'kuesioner', label: 'Kuesioner', icon: ClipboardCheck },
  { id: 'analisis', label: 'Analisis', icon: BarChart3 },
  { id: 'laporan', label: 'Laporan Akhir', icon: FileText },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  onOpenHelp,
  mobileOpen,
  onCloseMobile,
}) => {
  const activeMenuId: PageId = currentPage === 'welcome' ? 'dashboard' : currentPage;

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-5">
      <div>
        {/* Brand Logo */}
        <div className="flex items-center justify-between mb-7 px-2">
          <button
            type="button"
            onClick={() => handleSelect('welcome')}
            className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D] rounded-xl p-1 -m-1"
            title="Kembali ke halaman Welcome"
          >
            <span className="flex items-end gap-[3px] h-6 w-6 justify-center pb-0.5">
              <span className="w-1.5 h-2.5 rounded-full bg-[#FFD581] transition-transform duration-150 group-hover:scale-y-110" />
              <span className="w-1.5 h-4 rounded-full bg-[#FFC146] transition-transform duration-150 group-hover:scale-y-110" />
              <span className="w-1.5 h-5.5 rounded-full bg-[#FFB41D] transition-transform duration-150 group-hover:scale-y-110" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[#2D2114] whitespace-nowrap">
              Methodica
            </span>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 rounded-xl text-[#614B35] hover:bg-[#FFEECD]/70 transition-colors"
            aria-label="Tutup menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1.5" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenuId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FFC146]/90 to-[#FFD581]/75 text-[#2D2114] font-semibold shadow-[0_8px_20px_-8px_rgba(255,180,29,0.55)] border border-white/75'
                    : 'text-[#614B35] hover:bg-[#FFEECD]/55 hover:text-[#2D2114]'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    isActive ? 'text-[#2D2114]' : 'text-[#8A7156]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Help Card */}
      <button
        type="button"
        onClick={() => {
          onOpenHelp();
          onCloseMobile();
        }}
        className="mt-6 w-full text-left glass-card-subtle rounded-2xl p-3.5 flex items-center gap-3 hover:border-[#FFC146] transition-all duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D]"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFC146] to-[#FFB41D] flex items-center justify-center shrink-0 shadow-sm">
          <Headphones className="w-4.5 h-4.5 text-[#2D2114]" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#2D2114] truncate">
            Butuh bantuan?
          </p>
          <p className="text-xs text-[#614B35] flex items-center gap-1 group-hover:text-[#2D2114] transition-colors">
            <span>Hubungi kami</span>
            <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
          </p>
        </div>
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[240px] shrink-0 glass-sidebar rounded-l-[28px]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2D2114]/25 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[264px] max-w-[82vw] h-full bg-[#FFFAF0]/95 backdrop-blur-xl border-r border-[#FFD581]/60 shadow-2xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
