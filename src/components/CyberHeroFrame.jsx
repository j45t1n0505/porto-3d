import React, { useRef, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useInstagramPostSlide1 } from '../hooks/useInstagramSync';
import { InstagramIcon, RadarRingSVG } from './CyberIcons';

export default function CyberHeroFrame() {
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const {
    imageUrl,
    sourceLabel,
    isFallback,
    isLoaded,
    handleImageError,
    handleImageLoad,
    retryLoad,
    postUrl,
  } = useInstagramPostSlide1(PROFILE.instagramPostId);

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 18,
      ry: nx * 18,
      px: nx * 24,
      py: ny * 24,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  const badges = [
    {
      text: '[ID: JUSTINE KHALID]',
      pos: '-top-5 -left-4 sm:-left-8',
      factor: 1.0,
      dur: '5.1s',
      delay: '0s',
    },
    {
      text: '[12 RPL // SMKS AL-MADANI]',
      pos: '-top-4 -right-3 sm:-right-8',
      factor: -0.9,
      dur: '5.8s',
      delay: '0.6s',
    },
    {
      text: '[DEV & IT CONSULTANT]',
      pos: 'bottom-16 -left-4 sm:-left-10',
      factor: 0.8,
      dur: '4.9s',
      delay: '1.1s',
    },
    {
      text: `[IG: ${PROFILE.handle}]`,
      pos: 'bottom-12 -right-3 sm:-right-8',
      factor: -1.1,
      dur: '5.5s',
      delay: '0.3s',
    },
  ];

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full max-w-[440px] mx-auto select-none py-8 px-4 sm:px-6"
      style={{ perspective: '1250px' }}
    >
      <div
        className="relative w-full aspect-[4/5] transition-transform duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* BACK LAYER (-20px): Counter-Rotating SVG Radar Rings + Crimson Aura */}
        <div
          className="absolute -inset-10 sm:-inset-14 pointer-events-none flex items-center justify-center"
          style={{ transform: 'translateZ(-20px)' }}
        >
          <div
            className="absolute inset-8 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,0,60,0.42) 0%, rgba(139,0,0,0.18) 48%, transparent 72%)',
              filter: 'blur(18px)',
            }}
          />
          <RadarRingSVG
            variant="outer"
            className="w-full h-full animate-spin-slow opacity-85"
          />
          <RadarRingSVG
            variant="inner"
            className="w-[82%] h-[82%] absolute animate-spin-reverse opacity-90"
          />
        </div>

        {/* MIDDLE LAYER (+20px): Chamfered Steel Cyber Frame + Instagram Post Slide 1 */}
        <div
          className="absolute inset-0 flex flex-col"
          style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}
        >
          {/* Neon Outer Bezel */}
          <div className="chamfer-frame relative w-full h-full p-[3px] bg-gradient-to-br from-[#FF85A1] via-[#FF003C] to-[#8B0000] shadow-[0_0_45px_rgba(255,0,60,0.55)]">
            <div className="chamfer-frame relative w-full h-full bg-[#06060a] overflow-hidden flex flex-col">
              {/* Top Media Status Bar */}
              <div className="relative z-20 flex items-center justify-between px-6 py-2.5 bg-[#050508]/90 border-b border-[#FF003C]/35 font-mono text-[10px] tracking-[0.2em]">
                <span className="flex items-center gap-2 text-white">
                  <span className="w-2 h-2 rounded-full bg-[#FF003C] animate-pulse shadow-[0_0_8px_#FF003C]" />
                  SLIDE 01 // LOCKED
                </span>
                <span className="text-[#FF85A1]">{sourceLabel}</span>
              </div>

              {/* Instagram Slide 1 Viewport */}
              <div className="relative flex-1 overflow-hidden bg-[#080408]">
                {!isFallback && imageUrl ? (
                  <>
                    <img
                      src={imageUrl}
                      alt={`${PROFILE.fullName} — Instagram Post Slide 1`}
                      referrerPolicy="no-referrer"
                      onLoad={handleImageLoad}
                      onError={handleImageError}
                      className={`w-full h-full object-cover object-center transition-opacity duration-500 ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    {!isLoaded && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#06040a] gap-3">
                        <div className="w-12 h-12 rounded-full border-2 border-[#FF003C] border-t-transparent animate-spin" />
                        <span className="font-mono text-[11px] tracking-[0.24em] text-[#FF85A1]">
                          SYNCING IG SLIDE 01...
                        </span>
                      </div>
                    )}
                  </>
                ) : (
                  /* Bespoke Cyber-Holographic Fallback if IG hotlink is blocked by browser/CORS */
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative bg-[radial-gradient(circle_at_50%_40%,rgba(255,0,60,0.28),#06040a_70%)]">
                    <div className="w-36 h-36 rounded-full border-2 border-[#FF003C] flex items-center justify-center relative shadow-[0_0_38px_rgba(255,0,60,0.5)] mb-5">
                      <div className="absolute inset-2 rounded-full border border-dashed border-[#FF85A1]/70 animate-spin-slow" />
                      <span className="font-orbitron text-5xl font-black neon-text-ultra">
                        JK
                      </span>
                    </div>
                    <p className="font-orbitron text-lg font-bold neon-text-ultra tracking-wider">
                      {PROFILE.displayName}
                    </p>
                    <p className="font-mono text-[11px] text-[#FF85A1] tracking-[0.22em] mt-1">
                      {PROFILE.callsign} // {PROFILE.handle}
                    </p>
                    <p className="font-jakarta text-xs text-[#F8FAFC]/75 mt-3 max-w-[230px]">
                      Preview langsung Instagram dibatasi browser. Klik tombol di bawah untuk
                      membuka postingan Slide 01 asli.
                    </p>
                    <button
                      type="button"
                      onClick={retryLoad}
                      className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#FF003C]/50 bg-[#120409] font-mono text-[10px] tracking-widest text-[#FF85A1] hover:text-white hover:bg-[#FF003C]/25 transition-colors"
                    >
                      <RefreshCw className="w-3 h-3" />
                      RETRY LIVE MEDIA
                    </button>
                  </div>
                )}

                {/* Holographic Scanlines & Moving Laser Bar */}
                <div className="holo-scan-overlay absolute inset-0 pointer-events-none" />
                <div className="holo-moving-bar" />
                <div className="holo-glitch-flash absolute inset-0 pointer-events-none" />

                {/* Subtle Bottom Gradient Vignette for Readability */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#040407] via-[#040407]/65 to-transparent pointer-events-none" />
              </div>

              {/* Bottom CTA HUD Bar */}
              <div className="relative z-20 px-4 py-3 bg-[#050508]/95 border-t border-[#FF003C]/40 flex items-center justify-between gap-2">
                <a
                  href={postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#FF003C]/20 border border-[#FF003C]/65 text-white font-orbitron text-[10px] sm:text-[11px] font-bold tracking-[0.14em] hover:bg-[#FF003C]/40 hover:shadow-[0_0_20px_rgba(255,0,60,0.65)] transition-all"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#FF85A1]" />
                  <span>OPEN IG POST [SLIDE 01]</span>
                  <ExternalLink className="w-3 h-3 text-[#FF85A1]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FRONT LAYER (+55px): 4 Floating 3D Parallax Telemetry Badges */}
        <div
          className="absolute inset-0 pointer-events-none z-30"
          style={{ transform: 'translateZ(55px)', transformStyle: 'preserve-3d' }}
        >
          {badges.map((badge) => (
            <div
              key={badge.text}
              className={`absolute ${badge.pos} hidden sm:block`}
              style={{
                transform: `translate3d(${tilt.px * badge.factor}px, ${
                  tilt.py * badge.factor
                }px, 0)`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              <div
                className="floating-3d-levitate px-3 py-1.5 rounded-md bg-[#050508]/90 border border-[#FF003C]/65 shadow-[0_8px_22px_rgba(0,0,0,0.8),0_0_14px_rgba(255,0,60,0.35)] backdrop-blur-md"
                style={{
                  '--float-dur': badge.dur,
                  '--float-delay': badge.delay,
                }}
              >
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white whitespace-nowrap">
                  {badge.text}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
