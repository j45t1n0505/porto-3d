import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CyberLaserDivider({ label = '' }) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!wrapperRef.current) return undefined;

    const ctx = gsap.context(() => {
      const beam = wrapperRef.current.querySelector('.cyber-laser-beam');
      const tip = wrapperRef.current.querySelector('.laser-plasma-tip');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top 90%',
          end: 'bottom 8%',
          toggleActions: 'play reverse play reverse',
        },
      });

      tl.fromTo(
        beam,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.95, ease: 'power3.inOut' },
        0
      ).fromTo(
        tip,
        { left: '0%', opacity: 0 },
        { left: '100%', opacity: 1, duration: 0.95, ease: 'power3.inOut' },
        0
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="cyber-laser-divider max-w-7xl mx-auto px-6 md:px-10">
      <div className="cyber-laser-track">
        <div className="cyber-laser-beam" />
        <div className="laser-plasma-tip" />
      </div>
      {label ? (
        <span className="ml-4 shrink-0 font-mono text-[10px] tracking-[0.26em] text-[#FF85A1]/80 uppercase hidden sm:inline">
          {label}
        </span>
      ) : null}
    </div>
  );
}
