import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, MapPin, RefreshCw, School, Terminal, UserCheck } from 'lucide-react';
import { PROFILE, TELEMETRY_STATS } from '../data/portfolioData';
import { useInstagramProfile } from '../hooks/useInstagramSync';
import AnimatedSplitHeading from './AnimatedSplitHeading';
import CyberCard3D from './CyberCard3D';
import MagneticNeonButton from './MagneticNeonButton';
import { InstagramIcon } from './CyberIcons';

function AnimatedStatNumber({ value, suffix }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            const duration = 1100;
            const start = performance.now();
            const tick = (now) => {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setDisplay(Math.round(eased * value));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          } else if (!entry.isIntersecting) {
            started = false;
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-orbitron font-black text-3xl sm:text-4xl neon-text-ultra">
      {display}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const { avatarUrl, sourceStatus, handleImageError, refreshSync, profileUrl, handle } =
    useInstagramProfile(PROFILE.instagramUsername);

  return (
    <section
      id="about"
      className="relative z-10 py-20 sm:py-28 px-5 sm:px-8 md:px-10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Heading */}
        <div className="hero-text-scrim max-w-3xl space-y-3">
          <p className="font-mono text-xs tracking-[0.28em] text-[#FF85A1] uppercase">
            // 01. TELEMETRY &amp; IDENTITY
          </p>
          <AnimatedSplitHeading
            text="SYSTEM PROFILE // IDENTITY MATRIX"
            glitch
            sheen
            className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl neon-text-ultra tracking-wide uppercase"
          />
        </div>

        {/* 4 Animated Counter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TELEMETRY_STATS.map((stat) => (
            <CyberCard3D
              key={stat.id}
              className="p-6 h-full velocity-warp-target"
              maxTilt={9}
            >
              <div className="z-layer-mid space-y-2">
                <AnimatedStatNumber value={stat.value} suffix={stat.suffix} />
                <p className="font-orbitron text-xs font-bold tracking-[0.18em] neon-text-crimson">
                  {stat.label}
                </p>
                <p className="font-jakarta text-xs text-[#F8FAFC]/75">{stat.sub}</p>
              </div>
            </CyberCard3D>
          ))}
        </div>

        {/* Main Bio + Live Instagram Identity Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bio Plate */}
          <div className="lg:col-span-7 cyber-glass-plate rounded-2xl p-6 sm:p-8 flex flex-col justify-between velocity-warp-target">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 border-b border-[#FF003C]/25 pb-4">
                <Terminal className="w-5 h-5 text-[#FF2A5F]" />
                <h3 className="font-orbitron font-bold text-lg sm:text-xl text-white tracking-wider">
                  BIODATA // {PROFILE.displayName}
                </h3>
              </div>

              <p className="font-jakarta text-sm sm:text-base text-[#F8FAFC]/88 leading-relaxed">
                Saya <strong className="text-white">{PROFILE.fullName}</strong> (Callsign{' '}
                <span className="font-mono text-[#FF85A1]">{PROFILE.callsign}</span>), siswa{' '}
                <strong className="text-white">{PROFILE.grade}</strong> di{' '}
                <strong className="text-white">{PROFILE.school}</strong>. Di lingkungan sekolah
                dan proyek profesional, saya dipercaya mengemban dua peran strategis:
                <span className="text-[#FF85A1] font-semibold"> Software Developer</span> sejak
                Januari 2025 serta{' '}
                <span className="text-[#FF85A1] font-semibold">IT Consultant</span> sejak Juli 2026.
              </p>

              <p className="font-jakarta text-sm sm:text-base text-[#F8FAFC]/82 leading-relaxed">
                Fokus utama saya meliputi rekayasa sistem informasi berbasis{' '}
                <span className="text-white font-medium">Laravel 12, PHP 8.4 &amp; FilamentPHP</span>,
                pengembangan antarmuka kreatif 3D menggunakan{' '}
                <span className="text-white font-medium">React, Three.js &amp; GSAP</span>, aplikasi
                mobile <span className="text-white font-medium">React Native / Expo</span>, hingga
                perangkat lunak desktop <span className="text-white font-medium">Java Swing JDBC</span>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7 pt-5 border-t border-[#FF003C]/25 font-mono text-xs">
              <div className="flex items-start gap-3">
                <School className="w-4 h-4 text-[#FF2A5F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#FF85A1] text-[10px] tracking-[0.2em]">INSTITUTION</p>
                  <p className="text-white mt-0.5">{PROFILE.school}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FF2A5F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#FF85A1] text-[10px] tracking-[0.2em]">BASE COORDINATES</p>
                  <p className="text-white mt-0.5">{PROFILE.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <UserCheck className="w-4 h-4 text-[#FF2A5F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#FF85A1] text-[10px] tracking-[0.2em]">PROGRAM</p>
                  <p className="text-white mt-0.5">{PROFILE.grade}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <InstagramIcon className="w-4 h-4 text-[#FF2A5F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#FF85A1] text-[10px] tracking-[0.2em]">HANDLE / CALLSIGN</p>
                  <p className="text-white mt-0.5">
                    {PROFILE.callsign} / {handle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Instagram Auto-Update Identity Card */}
          <div className="lg:col-span-5">
            <CyberCard3D className="p-6 sm:p-8 h-full flex flex-col justify-between velocity-warp-target" maxTilt={11}>
              <div className="z-layer-bg flex items-center justify-between border-b border-[#FF003C]/25 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#FF85A1]">
                  <span className="w-2 h-2 rounded-full bg-[#FF003C] animate-pulse shadow-[0_0_8px_#FF003C]" />
                  {sourceStatus} // AUTO-AVATAR
                </span>
                <button
                  type="button"
                  onClick={refreshSync}
                  title="Sinkronkan ulang foto profil Instagram"
                  className="p-1.5 rounded-lg border border-[#FF003C]/40 text-[#FF85A1] hover:text-white hover:bg-[#FF003C]/20 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="z-layer-mid flex flex-col items-center text-center my-7">
                <div className="relative w-32 h-32 mb-5">
                  <div className="absolute -inset-2 rounded-full border-2 border-dashed border-[#FF003C] animate-spin-slow" />
                  <div className="absolute -inset-4 rounded-full border border-[#FF85A1]/35 animate-spin-reverse" />
                  <img
                    src={avatarUrl}
                    alt={`${PROFILE.fullName} Instagram Live Avatar`}
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="w-32 h-32 rounded-full object-cover border-2 border-[#FF2A5F] bg-[#080408] shadow-[0_0_32px_rgba(255,0,60,0.6)]"
                  />
                </div>
                <h3 className="z-layer-top font-orbitron font-black text-xl neon-text-ultra tracking-wider">
                  {PROFILE.displayName}
                </h3>
                <p className="font-mono text-xs text-[#FF85A1] tracking-[0.2em] mt-1">
                  {handle}
                </p>
                <p className="font-jakarta text-xs text-[#F8FAFC]/75 mt-3 max-w-xs">
                  Foto profil otomatis tersinkronisasi dari Instagram melalui resolver dinamis tanpa
                  perlu deploy ulang.
                </p>
              </div>

              <div className="z-layer-top">
                <MagneticNeonButton
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <InstagramIcon className="w-4 h-4 text-[#FF85A1]" />
                  <span>OPEN INSTAGRAM {handle}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#FF85A1]" />
                </MagneticNeonButton>
              </div>
            </CyberCard3D>
          </div>
        </div>
      </div>
    </section>
  );
}
