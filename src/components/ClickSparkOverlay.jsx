import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../utils/soundEffects';

const SPARK_COUNT = 14;
const SPARK_COLORS = ['#FF003C', '#FF2A5F', '#FF85A1', '#FFFFFF'];

export default function ClickSparkOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let sparks = [];
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (x, y) => {
      for (let i = 0; i < SPARK_COUNT; i += 1) {
        const angle = (Math.PI * 2 * i) / SPARK_COUNT + (Math.random() - 0.5) * 0.45;
        const speed = 2.6 + Math.random() * 5.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.025 + Math.random() * 0.024,
          size: 1.8 + Math.random() * 2.6,
          length: 10 + Math.random() * 14,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        });
      }
      if (sparks.length > 260) {
        sparks = sparks.slice(-260);
      }
    };

    const onPointerDown = (e) => {
      spawnBurst(e.clientX, e.clientY);
      const isInteractive = e.target.closest('button, a, input, textarea, [role="button"]');
      if (!isInteractive) {
        soundEngine.playClick();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (sparks.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const p = sparks[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.life -= p.decay;

          if (p.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          const norm = Math.hypot(p.vx, p.vy) || 1;
          const tailX = p.x - (p.vx / norm) * p.length * p.life;
          const tailY = p.y - (p.vy / norm) * p.length * p.life;

          ctx.globalAlpha = p.life;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * p.life;
          ctx.lineCap = 'round';
          ctx.shadowBlur = 14;
          ctx.shadowColor = '#FF003C';
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.8, p.size * 0.55 * p.life), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      rafId = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9990] pointer-events-none"
    />
  );
}
