import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import AnimatedSplitHeading from './AnimatedSplitHeading';
import CyberCard3D from './CyberCard3D';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const beam = sectionRef.current.querySelector('.timeline-laser-progress');
      const node = sectionRef.current.querySelector('.timeline-plasma-node');

      if (beam && node) {
        gsap.fromTo(
          beam,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: '.timeline-rail-container',
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: 0.6,
            },
          }
        );

        gsap.fromTo(
          node,
          { top: '0%' },
          {
            top: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-rail-container',
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: 0.6,
            },
          }
        );
      }

      const items = gsap.utils.toArray('.timeline-item-reveal');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 px-5 sm:px-8 md:px-10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Heading */}
        <div className="hero-text-scrim max-w-3xl space-y-3">
          <p className="font-mono text-xs tracking-[0.28em] text-[#FF85A1] uppercase">
            // 04. CAREER &amp; ACADEMIC TRAJECTORY
          </p>
          <AnimatedSplitHeading
            text="MISSION LOG // EXPERIENCE & EDUCATION"
            glitch
            sheen
            className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl neon-text-ultra tracking-wide uppercase"
          />
        </div>

        {/* Vertical Timeline Rail */}
        <div className="timeline-rail-container relative">
          {/* Base Track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-[3px] bg-[#FF003C]/18 rounded-full"
          >
            {/* Dynamic Scroll-Scrubbed Laser Beam */}
            <div
              className="timeline-laser-progress absolute inset-0 rounded-full origin-top"
              style={{
                background:
                  'linear-gradient(180deg, #FF85A1 0%, #FF003C 48%, #8B0000 100%)',
                boxShadow: '0 0 14px #FF003C, 0 0 28px rgba(255,0,60,0.75)',
              }}
            />
            {/* Glowing Plasma Tracking Orb */}
            <div
              className="timeline-plasma-node absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#FF003C] shadow-[0_0_14px_#fff,0_0_26px_#ff003c]"
              style={{ top: '0%' }}
            />
          </div>

          <div className="space-y-10 sm:space-y-14">
            {EXPERIENCE_TIMELINE.map((entry, idx) => {
              const isLeft = idx % 2 === 1;
              const isEducation = entry.id === 'education-rpl';
              const Icon = isEducation ? GraduationCap : Briefcase;

              return (
                <div
                  key={entry.id}
                  className={`timeline-item-reveal relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center`}
                >
                  {/* Marker Dot */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 w-9 h-9 rounded-full bg-[#080408] border-2 border-[#FF2A5F] flex items-center justify-center shadow-[0_0_20px_rgba(255,0,60,0.65)] z-10"
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>

                  {/* Card Placement */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-12'
                        : 'md:col-start-2 md:pl-12'
                    }`}
                  >
                    <CyberCard3D className="p-6 sm:p-7 velocity-warp-target" maxTilt={8}>
                      <div className="space-y-4">
                        <div className="z-layer-bg flex flex-wrap items-center justify-between gap-2 border-b border-[#FF003C]/25 pb-3">
                          <span className="font-mono text-[10px] tracking-[0.22em] text-[#FF85A1]">
                            {entry.badge}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white bg-[#FF003C]/20 border border-[#FF003C]/45 px-2.5 py-0.5 rounded-full">
                            <Calendar className="w-3 h-3 text-[#FF85A1]" />
                            {entry.period}
                          </span>
                        </div>

                        <div className="z-layer-top space-y-1">
                          <h3 className="font-orbitron font-bold text-xl sm:text-2xl neon-text-ultra">
                            {entry.role}
                          </h3>
                          <p className="font-rajdhani font-bold text-base tracking-[0.12em] neon-text-crimson">
                            {entry.organization}
                          </p>
                        </div>

                        <p className="z-layer-mid font-jakarta text-sm text-[#F8FAFC]/85 leading-relaxed">
                          {entry.description}
                        </p>

                        <ul className="z-layer-bg space-y-2 pt-2">
                          {entry.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2.5 font-jakarta text-xs sm:text-sm text-[#F8FAFC]/80"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#FF2A5F] shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CyberCard3D>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
