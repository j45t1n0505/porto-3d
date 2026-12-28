import React from 'react';
import { ArrowDownRight, Cpu, Mail, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import AnimatedSplitHeading from './AnimatedSplitHeading';
import ScrambleText from './ScrambleText';
import MagneticNeonButton from './MagneticNeonButton';
import CyberHeroFrame from './CyberHeroFrame';

export default function HeroSection({ onNavigate, isReady }) {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 px-5 sm:px-8 md:px-10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Typography & Command CTAs */}
        <div className="lg:col-span-7 hero-text-scrim space-y-6">
          {/* Top School & Callsign Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="floating-3d-levitate inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full cyber-glass-plate border-[#FF003C]/55">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF2A5F]" />
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] text-white uppercase">
                {PROFILE.school} — KELAS 12 RPL
              </span>
            </div>

            <div
              className="floating-3d-levitate inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF003C]/18 border border-[#FF003C]/60"
              style={{ '--float-dur': '4.8s', '--float-delay': '0.5s' }}
            >
              <Cpu className="w-3.5 h-3.5 text-[#FF85A1]" />
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#FF85A1] font-semibold">
                CALLSIGN: {PROFILE.callsign}
              </span>
            </div>
          </div>

          {/* Giant 3D Ultra-Clear Neon Heading */}
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.34em] text-[#FF85A1] uppercase">
              // MECHA-HUD SYSTEM ARCHITECT
            </p>
            {isReady ? (
              <AnimatedSplitHeading
                as="h1"
                text={PROFILE.displayName}
                mode="mount"
                glitch
                sheen
                stagger={0.036}
                className="font-orbitron font-black text-4xl sm:text-6xl xl:text-[4.6rem] leading-[1.04] tracking-[0.04em] neon-text-ultra uppercase"
              />
            ) : (
              <h1 className="font-orbitron font-black text-4xl sm:text-6xl xl:text-[4.6rem] leading-[1.04] tracking-[0.04em] neon-text-ultra uppercase">
                {PROFILE.displayName}
              </h1>
            )}
          </div>

          {/* Scramble Role Subtitle */}
          <div className="border-l-2 border-[#FF003C] pl-4 py-1">
            <ScrambleText
              as="p"
              text={PROFILE.roleHeadline}
              className="font-rajdhani font-bold text-lg sm:text-2xl tracking-[0.12em] neon-text-crimson uppercase"
              speed={26}
            />
          </div>

          {/* High-Contrast Liquid Glass Intro Plate */}
          <div className="cyber-glass-plate rounded-xl p-5 max-w-2xl">
            <p className="font-jakarta text-sm sm:text-base text-[#F8FAFC]/90 leading-relaxed">
              {PROFILE.summary}
            </p>
            <div className="mt-4 pt-3 border-t border-[#FF003C]/25 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-[#FF85A1]">
              <span>[STATUS: {PROFILE.availability}]</span>
              <span>[LOC: {PROFILE.location}]</span>
            </div>
          </div>

          {/* Magnetic Neon CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticNeonButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('projects');
              }}
            >
              <span>EXPLORE PROJECT VAULT</span>
              <ArrowDownRight className="w-4 h-4 text-[#FF85A1]" />
            </MagneticNeonButton>

            <MagneticNeonButton
              href="#contact"
              variant="secondary"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('contact');
              }}
            >
              <Mail className="w-4 h-4 text-[#FF2A5F]" />
              <span>INITIALIZE CONTACT</span>
            </MagneticNeonButton>
          </div>
        </div>

        {/* Right Column: 3D Multi-Layer Instagram Hero Frame */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <CyberHeroFrame />
        </div>
      </div>
    </section>
  );
}
