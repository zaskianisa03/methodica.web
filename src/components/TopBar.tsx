import React, { useState, useRef, useEffect } from 'react';
import { Bell, Menu, CheckCheck } from 'lucide-react';
import { NotificationItem, PageId } from '../types/research';

interface TopBarProps {
  userName: string;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNavigate: (page: PageId) => void;
  onOpenMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  userName,
  notifications,
  onMarkAllRead,
  onNavigate,
  onOpenMobileMenu,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const initial = (userName.trim().charAt(0) || 'K').toUpperCase();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex items-center justify-between lg:justify-end gap-4 px-6 pt-5 pb-2">
      {/* Mobile Menu Trigger & Brand */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="p-2.5 rounded-xl glass-card-subtle text-[#2D2114] hover:border-[#FFC146] transition-colors"
          aria-label="Buka menu navigasi"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="font-display text-lg font-bold text-[#2D2114]"
        >
          Methodica
        </button>
      </div>

      {/* Right Utility Cluster: Bell + User Avatar */}
      <div className="flex items-center gap-3 relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setNotifOpen((prev) => !prev)}
          className="relative w-10 h-10 rounded-full glass-card-subtle flex items-center justify-center text-[#614B35] hover:text-[#2D2114] hover:border-[#FFC146] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D]"
          aria-label={`Notifikasi${unreadCount > 0 ? `, ${unreadCount} belum dibaca` : ''}`}
          aria-expanded={notifOpen}
        >
          <Bell className="w-[18px] h-[18px]" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#FFB41D] ring-2 ring-[#FFFAF0]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => onNavigate('pengaturan')}
          title={`Profil ${userName} · Buka Pengaturan`}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD581] to-[#FFC146] border border-white/85 shadow-sm flex items-center justify-center font-display font-bold text-sm text-[#2D2114] hover:scale-105 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB41D]"
        >
          {initial}
        </button>

        {/* Notifications Popover */}
        {notifOpen && (
          <div className="absolute right-0 top-12 w-80 sm:w-96 z-40 rounded-2xl bg-[#FFFAF0]/95 backdrop-blur-xl border border-[#FFD581]/70 shadow-xl p-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#FFD581]/40">
              <h3 className="font-display text-sm font-semibold text-[#2D2114]">
                Notifikasi Penelitian
              </h3>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="text-xs font-medium text-[#8A7156] hover:text-[#2D2114] flex items-center gap-1 transition-colors"
                >
                  <CheckCheck className="w-3.5 h-3.5 text-[#FFB41D]" />
                  <span>Tandai dibaca</span>
                </button>
              )}
            </div>

            <div className="mt-2.5 flex flex-col gap-2 max-h-72 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-xs text-[#8A7156] py-6 text-center">
                  Belum ada pembaruan aktivitas penelitian.
                </p>
              ) : (
                notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      onNavigate(n.targetPage);
                      setNotifOpen(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl transition-colors border ${
                      n.read
                        ? 'bg-[#FFFAF0]/50 border-transparent hover:bg-[#FFEECD]/40'
                        : 'bg-[#FFEECD]/60 border-[#FFD581]/60 hover:bg-[#FFEECD]/85'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-[#2D2114]">{n.title}</p>
                      <span className="text-[11px] text-[#8A7156] shrink-0">{n.time}</span>
                    </div>
                    <p className="text-xs text-[#614B35] mt-1 leading-relaxed">{n.message}</p>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
