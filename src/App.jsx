import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollState } from './utils/scrollState';
import { soundEngine } from './utils/soundEffects';
import CyberWorldCanvas from './components/CyberWorldCanvas';
import ClickSparkOverlay from './components/ClickSparkOverlay';
import CyberCursor from './components/CyberCursor';
import CyberBootPreloader from './components/CyberBootPreloader';
import NavbarHUD from './components/NavbarHUD';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import CyberLaserDivider from './components/CyberLaserDivider';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const lenisRef = useRef(null);

  const handleToggleMute = useCallback(() => {
    const nextMuted = soundEngine.toggleMute();
    setIsMuted(nextMuted);
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    // Track normalized mouse coordinates globally for 3D camera, shards & ribbon
    const handlePointerMove = (e) => {
      scrollState.rawMouseX = e.clientX;
      scrollState.rawMouseY = e.clientY;
      scrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Initialize Lenis smooth scroll synced with GSAP ticker + ScrollTrigger
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    const warpTargets = () => gsap.utils.toArray('.velocity-warp-target');
    const skewSetter = (deg) => {
      const els = warpTargets();
      if (els.length) {
        gsap.set(els, { skewY: deg });
      }
    };

    let currentSkew = 0;

    lenis.on('scroll', (e) => {
      const limit = e.limit || document.documentElement.scrollHeight - window.innerHeight || 1;
      scrollState.progress = Math.max(0, Math.min(1, e.scroll / limit));
      scrollState.velocity = e.velocity || 0;
      ScrollTrigger.update();
    });

    const onTicker = (time) => {
      lenis.raf(time * 1000);
      // Smooth velocity damping & card skewY warp
      scrollState.smoothedVelocity += (scrollState.velocity - scrollState.smoothedVelocity) * 0.14;
      scrollState.velocity *= 0.92;

      const targetSkew = Math.max(-3.6, Math.min(3.6, scrollState.smoothedVelocity * 0.08));
      const nextSkew = currentSkew + (targetSkew - currentSkew) * 0.16;
      if (Math.abs(nextSkew - currentSkew) > 0.015) {
        currentSkew = nextSkew;
        skewSetter(currentSkew);
      } else if (Math.abs(currentSkew) > 0.01 && Math.abs(targetSkew) < 0.01) {
        currentSkew = 0;
        skewSetter(0);
      }
    };

    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    // Fallback native scroll tracking if needed
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('pointermove', handlePointerMove);
      gsap.ticker.remove(onTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (bootComplete) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [bootComplete]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#040407] text-[#F8FAFC] overflow-x-clip">
        {/* Booting Preloader with Split-Curtain Reveal */}
        <CyberBootPreloader
          onComplete={() => setBootComplete(true)}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />

        {/* Fixed Fullscreen 7-Layer WebGL Canvas + Post-Processing */}
        <CyberWorldCanvas />

        {/* Global Click Neon Spark Burst (14 particles per click) */}
        <ClickSparkOverlay />

        {/* Custom Cyber Crosshair Cursor + Lagging Ring */}
        <CyberCursor />

        {/* Sticky Mecha-HUD Navigation Bar */}
        <NavbarHUD
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onNavigate={handleNavigate}
        />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <HeroSection onNavigate={handleNavigate} isReady={bootComplete} />
          <CyberLaserDivider label="SEC // 01 IDENTITY" />
          <AboutSection />
          <CyberLaserDivider label="SEC // 02 ARSENAL" />
          <SkillsSection />
          <CyberLaserDivider label="SEC // 03 VAULT" />
          <ProjectsSection />
          <CyberLaserDivider label="SEC // 04 TIMELINE" />
          <ExperienceSection />
          <CyberLaserDivider label="SEC // 05 UPLINK" />
          <ContactSection onNavigate={handleNavigate} />
        </main>
      </div>
    </MotionConfig>
  );
}
