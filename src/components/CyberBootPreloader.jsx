import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { soundEngine } from '../utils/soundEffects';
import { PROFILE } from '../data/portfolioData';

const BOOT_LOGS = [
  '> INIT KERNEL: JUSTINE_OS v12.RPL [OK]',
  '> MOUNT IDENTITY: JUSTINE KHALID // CALLSIGN J45T1N0505',
  '> LINKING CAMPUS: SMKS AL-MADANI PONTIANAK TENGGARA',
  '> BOOTING 7-LAYER WEBGL MECHA REACTOR + POSTPROCESSING BLOOM',
  '> SYNCING INSTAGRAM AVATAR FEED: @psd__just45 [READY]',
  '> ALL SYSTEMS NOMINAL // LAUNCHING OVERDRIVE HUD...',
];

export default function CyberBootPreloader({ onComplete, isMuted, onToggleMute }) {
  const [progress, setProgress] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState(1);
  const [isSplitting, setIsSplitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const finishBoot = () => {
    if (isSplitting || isDone) return;
    setProgress(100);
    setVisibleLogs(BOOT_LOGS.length);
    setIsSplitting(true);
    soundEngine.playBootComplete();
    setTimeout(() => {
      setIsDone(true);
      if (onComplete) onComplete();
    }, 780);
  };

  useEffect(() => {
    let current = 0;
    let lastLog = 1;

    const timer = setInterval(() => {
      current = Math.min(100, current + 3.4 + Math.random() * 4.5);
      const rounded = Math.round(current);
      setProgress(rounded);

      const nextLogCount = Math.min(
        BOOT_LOGS.length,
        Math.max(1, Math.ceil((rounded / 100) * BOOT_LOGS.length))
      );
      if (nextLogCount > lastLog) {
        lastLog = nextLogCount;
        setVisibleLogs(nextLogCount);
        soundEngine.playBootBeep(nextLogCount);
      }

      if (current >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          finishBoot();
        }, 240);
      }
    }, 55);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isDone) return null;

  return (
    <div
      className={`fixed inset-0 z-[9998] flex items-center justify-center overflow-hidden ${
        isSplitting ? 'pointer-events-none' : ''
      }`}
      aria-label="Booting JUSTINE_OS"
    >
      {/* Top Split Curtain */}
      <div
        className={`absolute top-0 left-0 right-0 h-1/2 bg-[#040407] border-b border-[#FF003C]/60 shadow-[0_8px_40px_rgba(255,0,60,0.4)] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="absolute inset-0 hud-grid-bg opacity-45" />
      </div>

      {/* Bottom Split Curtain */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-[#040407] border-t border-[#FF003C]/60 shadow-[0_-8px_40px_rgba(255,0,60,0.4)] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="absolute inset-0 hud-grid-bg opacity-45" />
      </div>

      {/* Center Boot Console */}
      <div
        className={`relative z-10 w-full max-w-xl mx-6 transition-all duration-400 ${
          isSplitting ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
        }`}
      >
        <div className="cyber-glass-plate rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          <div className="flex items-center justify-between gap-4 mb-5 border-b border-[#FF003C]/30 pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#FF85A1] uppercase">
                INITIALIZING NEURAL INTERFACE
              </p>
              <h1 className="font-orbitron text-2xl sm:text-3xl font-black neon-text-ultra tracking-wider mt-1">
                JUSTINE_OS v12.RPL
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="p-2 rounded-lg border border-[#FF003C]/45 bg-[#0a0509] text-[#FF85A1] hover:text-white hover:border-[#FF003C] transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={finishBoot}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#FF003C]/45 bg-[#0a0509] font-mono text-[10px] tracking-widest text-white hover:bg-[#FF003C]/25 transition-colors"
              >
                <span>SKIP</span>
                <FastForward className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2 font-mono text-[11px] sm:text-xs text-[#F8FAFC]/90 min-h-[132px] mb-6">
            {BOOT_LOGS.slice(0, visibleLogs).map((log, i) => (
              <div key={log} className="flex items-start gap-2">
                <span className={i === visibleLogs - 1 ? 'neon-text-crimson' : 'text-[#FF2A5F]'}>
                  {log}
                </span>
              </div>
            ))}
            <span className="inline-block w-2 h-3.5 bg-[#FF003C] animate-pulse shadow-[0_0_8px_#FF003C]" />
          </div>

          {/* Laser Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[#FF85A1] tracking-[0.22em]">
                {PROFILE.callsign} // {PROFILE.handle}
              </span>
              <span className="font-orbitron font-bold text-white neon-text-ultra">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="relative h-2.5 w-full rounded-full bg-[#1a050b] overflow-hidden border border-[#FF003C]/40">
              <div
                className="h-full rounded-full transition-all duration-100 ease-out"
                style={{
                  width: `${progress}%`,
                  background:
                    'linear-gradient(90deg, #8B0000 0%, #FF003C 62%, #FF85A1 92%, #FFFFFF 100%)',
                  boxShadow: '0 0 14px #FF003C, 0 0 28px rgba(255,0,60,0.85)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
