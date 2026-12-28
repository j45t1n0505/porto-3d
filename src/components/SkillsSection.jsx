import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Server, Smartphone } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import AnimatedSplitHeading from './AnimatedSplitHeading';
import CyberCard3D from './CyberCard3D';
import TechCore3D from './TechCore3D';
import { soundEngine } from '../utils/soundEffects';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  frontend: Code2,
  mobile: Smartphone,
  backend: Server,
  database: Database,
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [isTurbo, setIsTurbo] = useState(false);
  const barsScopeRef = useRef(null);

  useEffect(() => {
    if (!barsScopeRef.current) return undefined;

    const ctx = gsap.context(() => {
      const bars = gsap.utils.toArray('.skill-laser-fill');
      bars.forEach((bar) => {
        const targetWidth = bar.dataset.level || '85%';
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: parseFloat(targetWidth) / 100,
            duration: 1.05,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: bar,
              start: 'top 92%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, barsScopeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={barsScopeRef}
      className="relative z-10 py-20 sm:py-28 px-5 sm:px-8 md:px-10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Heading */}
        <div className="hero-text-scrim max-w-3xl space-y-3">
          <p className="font-mono text-xs tracking-[0.28em] text-[#FF85A1] uppercase">
            // 02. CAPABILITY MATRIX &amp; 3D CORE
          </p>
          <AnimatedSplitHeading
            text="INTERACTIVE 3D // TECH ARSENAL"
            glitch
            sheen
            className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl neon-text-ultra tracking-wide uppercase"
          />
          <p className="font-jakarta text-sm sm:text-base text-[#F8FAFC]/82 max-w-2xl">
            Hover atau klik kartu keahlian untuk mengunci satelit orbit pada{' '}
            <span className="text-white font-semibold">3D Tech Core</span> dan memicu mode spin
            overdrive secara real-time.
          </p>
        </div>

        {/* Interactive Split: 3D Core + Skill Category Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Dedicated Interactive 3D Tech Core Canvas */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <TechCore3D activeCategory={activeCategory} isTurbo={isTurbo} />

            {/* Quick Category Selector Chips */}
            <div className="grid grid-cols-2 gap-2.5">
              {SKILL_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      soundEngine.playClick();
                    }}
                    className={`px-3 py-2 rounded-lg font-mono text-[10px] tracking-[0.18em] border transition-all text-left flex items-center justify-between ${
                      isActive
                        ? 'bg-[#FF003C]/24 border-[#FF2A5F] text-white shadow-[0_0_18px_rgba(255,0,60,0.45)]'
                        : 'bg-[#050508]/80 border-[#FF003C]/25 text-[#FF85A1]/80 hover:border-[#FF003C]/60 hover:text-white'
                    }`}
                  >
                    <span>{cat.shortLabel}</span>
                    <span className="text-[9px] opacity-80">{cat.level}%</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 4 Multi-Layer Skill Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const IconComponent = ICON_MAP[cat.id] || Code2;
              const isActive = activeCategory === cat.id;

              return (
                <CyberCard3D
                  key={cat.id}
                  maxTilt={10}
                  onMouseEnter={() => {
                    setActiveCategory(cat.id);
                    setIsTurbo(true);
                    soundEngine.playHover();
                  }}
                  onMouseLeave={() => setIsTurbo(false)}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    soundEngine.playClick();
                  }}
                  className={`p-6 h-full cursor-pointer velocity-warp-target transition-all ${
                    isActive ? 'ring-1 ring-[#FF2A5F]/80 shadow-[0_0_32px_rgba(255,0,60,0.42)]' : ''
                  }`}
                >
                  <div className="flex flex-col h-full justify-between space-y-5">
                    {/* Card Header */}
                    <div className="z-layer-mid flex items-start justify-between gap-3">
                      <div
                        className="floating-3d-levitate w-12 h-12 rounded-xl bg-[#FF003C]/18 border border-[#FF003C]/55 flex items-center justify-center shadow-[0_0_20px_rgba(255,0,60,0.35)]"
                        style={{
                          '--float-dur': `${4.6 + idx * 0.45}s`,
                          '--float-delay': `${idx * 0.25}s`,
                        }}
                      >
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.22em] px-2.5 py-1 rounded bg-[#FF003C]/16 border border-[#FF003C]/45 text-[#FF85A1]">
                        {cat.code}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="z-layer-top space-y-2">
                      <h3 className="font-orbitron font-bold text-base sm:text-lg neon-text-ultra leading-snug">
                        {cat.title}
                      </h3>
                      <p className="font-jakarta text-xs text-[#F8FAFC]/78 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    {/* Laser Progress Bar */}
                    <div className="z-layer-mid space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[#FF85A1] tracking-[0.2em]">SYNC EFFICIENCY</span>
                        <span className="text-white font-bold">{cat.level}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#1a050b] overflow-hidden border border-[#FF003C]/35">
                        <div
                          className="skill-laser-fill h-full w-full rounded-full"
                          data-level={`${cat.level}%`}
                          style={{
                            transform: 'scaleX(0)',
                            background:
                              'linear-gradient(90deg, #8B0000 0%, #FF003C 60%, #FF85A1 92%, #FFFFFF 100%)',
                            boxShadow: '0 0 12px #FF003C',
                          }}
                        />
                      </div>
                    </div>

                    {/* Skill Tags */}
                    <div className="z-layer-bg flex flex-wrap gap-1.5 pt-1">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-mono bg-[#0b0408]/90 border border-[#FF003C]/35 text-[#F8FAFC]/92 hover:border-[#FF85A1] hover:text-white hover:shadow-[0_0_12px_rgba(255,0,60,0.45)] transition-all"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </CyberCard3D>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
