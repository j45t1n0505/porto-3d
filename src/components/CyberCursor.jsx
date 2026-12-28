import React, { useEffect, useRef, useState } from 'react';

export default function CyberCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    setEnabled(true);
    document.body.classList.add('cyber-cursor-active');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let locked = false;
    let visible = false;
    let rafId = null;

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
      const interactive = e.target.closest(
        'a, button, [role="button"], .cyber-card-3d, input, textarea, select'
      );
      locked = Boolean(interactive);
    };

    const handleLeave = () => {
      visible = false;
    };

    const animate = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
          locked ? 1.4 : 1
        })`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          locked ? 1.38 : 1
        })`;
        ringRef.current.dataset.locked = locked ? 'true' : 'false';
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('cyber-cursor-active');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9995] pointer-events-none opacity-0 transition-opacity duration-150"
      >
        <div className="relative w-3 h-3 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#fff,0_0_16px_#ff003c]" />
          <span className="absolute -top-1.5 w-[1px] h-1 bg-[#FF003C]" />
          <span className="absolute -bottom-1.5 w-[1px] h-1 bg-[#FF003C]" />
          <span className="absolute -left-1.5 h-[1px] w-1 bg-[#FF003C]" />
          <span className="absolute -right-1.5 h-[1px] w-1 bg-[#FF003C]" />
        </div>
      </div>

      <div
        ref={ringRef}
        aria-hidden="true"
        data-locked="false"
        className="fixed top-0 left-0 z-[9994] pointer-events-none opacity-0 transition-opacity duration-150 group"
      >
        <div className="w-10 h-10 rounded-full border border-[#FF003C]/80 shadow-[0_0_14px_rgba(255,0,60,0.45)] flex items-center justify-center animate-spin-slow">
          <span className="absolute -top-[3px] w-1.5 h-1.5 bg-[#FF85A1] rounded-full" />
          <span className="absolute -bottom-[3px] w-1.5 h-1.5 bg-[#FF003C] rounded-full" />
        </div>
      </div>
    </>
  );
}
