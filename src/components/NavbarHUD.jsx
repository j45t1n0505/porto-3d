import React, { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useInstagramProfile } from '../hooks/useInstagramSync';
import { scrollState } from '../utils/scrollState';

const NAV_ITEMS = [
  { id: 'hero', label: 'HERO' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
];

export default function NavbarHUD({ isMuted, onToggleMute, onNavigate }) {
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const { avatarUrl, sourceStatus, handleImageError, profileUrl } = useInstagramProfile(
    PROFILE.instagramUsername
  );

  useEffect(() => {
    let rafId = null;
    const syncProgress = () => {
      setScrollPct(Math.round(scrollState.progress * 100));
      rafId = requestAnimationFrame(syncProgress);
    };
    rafId = requestAnimationFrame(syncProgress);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[90] border-b border-[#FF003C]/30 bg-[#040407]/82 backdrop-blur-xl shadow-[0_6px_32px_rgba(0,0,0,0.65)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Auto-Updating Instagram Avatar + Brand */}
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 group min-w-0"
          title="Buka Instagram @psd__just45"
        >
          <div className="relative w-10 h-10 shrink-0">
            <div className="absolute -inset-1 rounded-full border border-dashed border-[#FF003C] animate-spin-slow" />
            <img
              src={avatarUrl}
              alt={`${PROFILE.fullName} Instagram Avatar`}
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className="w-10 h-10 rounded-full object-cover border border-[#FF2A5F] bg-[#0a0408] shadow-[0_0_16px_rgba(255,0,60,0.5)]"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#FF003C] border-2 border-[#040407] animate-pulse shadow-[0_0_8px_#FF003C]" />
          </div>

          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-orbitron text-xs sm:text-sm font-bold text-white group-hover:neon-text-ultra transition-all truncate">
                {PROFILE.callsign}
              </span>
              <span className="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FF003C]/20 border border-[#FF003C]/50 font-mono text-[9px] tracking-widest text-[#FF85A1]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF003C] animate-pulse" />
                {sourceStatus}
              </span>
            </div>
            <p className="font-mono text-[10px] text-[#FF85A1]/90 tracking-[0.16em] truncate">
              {PROFILE.handle}
            </p>
          </div>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative px-3.5 py-2 rounded-lg font-orbitron text-[11px] font-semibold tracking-[0.16em] transition-all ${
                  isActive
                    ? 'text-white neon-text-ultra bg-[#FF003C]/15 border border-[#FF003C]/50'
                    : 'text-[#F8FAFC]/75 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Audio Toggle & Mobile Drawer */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#FF003C]/30 bg-[#080408]/80 font-mono text-[10px] text-[#FF85A1]">
            <span>SCROLL</span>
            <span className="text-white font-semibold w-8 text-right">{scrollPct}%</span>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Aktifkan suara efek' : 'Matikan suara efek'}
            className="p-2 rounded-lg border border-[#FF003C]/45 bg-[#0a0509] text-[#FF85A1] hover:text-white hover:bg-[#FF003C]/20 transition-all"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu Navigasi"
            className="lg:hidden p-2 rounded-lg border border-[#FF003C]/45 bg-[#0a0509] text-white hover:bg-[#FF003C]/20 transition-all"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Bottom Laser Scroll Progress Line */}
      <div className="relative w-full h-[2px] bg-[#FF003C]/15">
        <div
          className="h-full bg-gradient-to-r from-[#8B0000] via-[#FF003C] to-[#FFFFFF] shadow-[0_0_12px_#FF003C] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#FF003C]/35 bg-[#040407]/96 backdrop-blur-xl px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`block px-4 py-2.5 rounded-lg font-orbitron text-xs font-bold tracking-[0.2em] border transition-all ${
                  isActive
                    ? 'text-white neon-text-ultra bg-[#FF003C]/20 border-[#FF003C]/60'
                    : 'text-[#F8FAFC]/80 border-[#FF003C]/20 hover:bg-[#FF003C]/10 hover:text-white'
                }`}
              >
                &gt; {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
