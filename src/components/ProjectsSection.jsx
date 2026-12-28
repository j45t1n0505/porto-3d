import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Gamepad2,
  Layers,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import AnimatedSplitHeading from './AnimatedSplitHeading';
import CyberCard3D from './CyberCard3D';
import MagneticNeonButton from './MagneticNeonButton';
import { soundEngine } from '../utils/soundEffects';

const CATEGORY_ICONS = {
  'Enterprise / Web': Layers,
  Mobile: Smartphone,
  'Game / Canvas': Gamepad2,
  Desktop: Monitor,
};

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openProjectModal = (project) => {
    soundEngine.playModalOpen();
    setActiveProject(project);
  };

  return (
    <section
      id="projects"
      className="relative z-10 py-20 sm:py-28 px-5 sm:px-8 md:px-10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Heading + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="hero-text-scrim max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.28em] text-[#FF85A1] uppercase">
              // 03. PRODUCTION &amp; EXPERIMENTAL BUILDS
            </p>
            <AnimatedSplitHeading
              text="HOLOGRAPHIC // PROJECT VAULT"
              glitch
              sheen
              className="font-orbitron font-black text-3xl sm:text-4xl lg:text-5xl neon-text-ultra tracking-wide uppercase"
            />
          </div>

          {/* Animated Filter Bar */}
          <div className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1.5 cyber-glass-plate p-1.5 rounded-xl">
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count =
                category === 'ALL'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    soundEngine.playClick();
                  }}
                  className={`relative whitespace-nowrap px-3 py-2 rounded-lg font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    isSelected ? 'text-white' : 'text-[#FF85A1]/80 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#FF003C]/30 border border-[#FF2A5F] shadow-[0_0_16px_rgba(255,0,60,0.45)]"
                    />
                  )}
                  <span className="relative z-10">
                    {category === 'ALL' ? `ALL [${String(count).padStart(2, '0')}]` : category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 7 Interactive 3D Holodeck Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = CATEGORY_ICONS[project.category] || Layers;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -12 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <CyberCard3D
                    role="button"
                    tabIndex={0}
                    maxTilt={11}
                    onClick={() => openProjectModal(project)}
                    onMouseEnter={() => soundEngine.playHover()}
                    className="p-6 h-full flex flex-col justify-between cursor-pointer velocity-warp-target group"
                  >
                    {/* Z-LAYER BG (15px): Subtle Grid & Accent Aura */}
                    <div className="z-layer-bg flex items-center justify-between gap-2 pb-4 border-b border-[#FF003C]/25">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#FF85A1]">
                        {project.code} // {project.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF003C]/18 border border-[#FF003C]/50 font-mono text-[9px] tracking-[0.18em] text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF003C] animate-pulse" />
                        {project.status}
                      </span>
                    </div>

                    {/* Z-LAYER MID (35px): Schematic Holodeck Preview Bar */}
                    <div className="z-layer-mid my-5 rounded-xl p-4 bg-[#070307]/90 border border-[#FF003C]/30 hud-grid-bg relative overflow-hidden">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-11 h-11 rounded-lg bg-[#FF003C]/20 border border-[#FF2A5F]/60 flex items-center justify-center shadow-[0_0_16px_rgba(255,0,60,0.4)]">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="text-right font-mono">
                          <p className="text-[9px] tracking-[0.2em] text-[#FF85A1]">
                            {project.metricLabel}
                          </p>
                          <p className="text-xs font-bold text-white mt-0.5">
                            {project.metricValue}
                          </p>
                        </div>
                      </div>
                      <p className="font-jakarta text-xs text-[#F8FAFC]/82 mt-3.5 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    {/* Z-LAYER TOP (60px): Ultra-Clear Neon Title & Tech Stack */}
                    <div className="z-layer-top space-y-4 mt-auto">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[#FF2A5F] uppercase mb-1">
                          {project.category}
                        </p>
                        <h3 className="font-orbitron font-bold text-base sm:text-lg neon-text-ultra leading-snug group-hover:tracking-[0.03em] transition-all">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#120409] border border-[#FF003C]/35 text-[#FF85A1]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-[#FF003C]/25 flex items-center justify-between font-orbitron text-[10px] font-bold tracking-[0.18em] text-white group-hover:neon-text-crimson transition-all">
                        <span>INSPECT ARCHITECTURE</span>
                        <ArrowUpRight className="w-4 h-4 text-[#FF2A5F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </CyberCard3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Cyber Detail Modal (Portaled to document.body to escape section stacking contexts) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9980] flex items-center justify-center p-4 sm:p-6 bg-[#020205]/88 backdrop-blur-lg"
                onClick={() => setActiveProject(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.88, y: 28 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  className="w-full max-w-2xl max-h-[88vh] overflow-y-auto cyber-glass-plate rounded-2xl p-6 sm:p-8 border border-[#FF003C]/65 shadow-[0_0_60px_rgba(255,0,60,0.42)] relative"
                >
                  {/* Modal Header */}
                  <div className="flex items-start justify-between gap-4 border-b border-[#FF003C]/30 pb-5">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.22em]">
                        <span className="px-2 py-0.5 rounded bg-[#FF003C]/22 border border-[#FF003C]/55 text-white">
                          {activeProject.code}
                        </span>
                        <span className="text-[#FF85A1]">{activeProject.category}</span>
                        <span className="text-white/50">•</span>
                        <span className="text-white/80">{activeProject.year}</span>
                      </div>
                      <h3 className="font-orbitron font-black text-xl sm:text-2xl neon-text-ultra leading-snug">
                        {activeProject.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      aria-label="Tutup detail proyek"
                      className="p-2 rounded-lg border border-[#FF003C]/45 bg-[#0e0408] text-[#FF85A1] hover:text-white hover:bg-[#FF003C]/25 transition-colors shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Description */}
                  <div className="mt-6 space-y-6">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.24em] text-[#FF85A1] uppercase mb-2">
                        // SYSTEM OVERVIEW
                      </p>
                      <p className="font-jakarta text-sm sm:text-base text-[#F8FAFC]/90 leading-relaxed">
                        {activeProject.description}
                      </p>
                    </div>

                    {/* Key Capabilities */}
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.24em] text-[#FF85A1] uppercase mb-3">
                        // CORE CAPABILITIES
                      </p>
                      <ul className="space-y-2.5">
                        {activeProject.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-3 font-jakarta text-sm text-[#F8FAFC]/86">
                            <CheckCircle2 className="w-4 h-4 text-[#FF2A5F] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.24em] text-[#FF85A1] uppercase mb-2.5">
                        // DEPLOYED TECH STACK
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-lg font-mono text-xs bg-[#120409] border border-[#FF003C]/50 text-white shadow-[0_0_12px_rgba(255,0,60,0.2)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Telemetry Footer */}
                    <div className="pt-5 border-t border-[#FF003C]/30 flex flex-wrap items-center justify-between gap-4">
                      <div className="font-mono text-xs">
                        <span className="text-[#FF85A1]">{activeProject.metricLabel}: </span>
                        <span className="text-white font-bold">{activeProject.metricValue}</span>
                      </div>
                      <MagneticNeonButton onClick={() => setActiveProject(null)}>
                        <span>CLOSE DOSSIER</span>
                      </MagneticNeonButton>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
