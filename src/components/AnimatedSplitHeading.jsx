import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DECRYPT_POOL = 'アイウエオ0123456789ABCDEF#X';

function runCharDecrypt(charNodes) {
  charNodes.forEach((node, idx) => {
    const targetChar = node.dataset.char;
    if (!targetChar || targetChar === ' ') return;
    let cycles = 0;
    const maxCycles = 3 + (idx % 4);
    const interval = setInterval(() => {
      if (cycles < maxCycles) {
        node.textContent = DECRYPT_POOL[Math.floor(Math.random() * DECRYPT_POOL.length)];
        cycles += 1;
      } else {
        node.textContent = targetChar;
        clearInterval(interval);
      }
    }, 34 + idx * 6);
  });
}

export default function AnimatedSplitHeading({
  text,
  as: Tag = 'h2',
  className = '',
  mode = 'scroll',
  glitch = false,
  sheen = false,
  stagger = 0.028,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      const charNodes = gsap.utils.toArray('.split-char-node');
      if (!charNodes.length) return;

      gsap.set(charNodes, {
        transformPerspective: 900,
        transformOrigin: '50% 50% -26px',
      });

      if (mode === 'mount') {
        gsap.fromTo(
          charNodes,
          {
            z: -240,
            rotationX: 85,
            y: 26,
            opacity: 0,
          },
          {
            z: 0,
            rotationX: 0,
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            stagger,
            onStart: () => runCharDecrypt(charNodes),
          }
        );
      } else {
        gsap.fromTo(
          charNodes,
          {
            z: -250,
            rotationX: 85,
            y: 24,
            opacity: 0,
          },
          {
            z: 0,
            rotationX: 0,
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            stagger,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 92%',
              end: 'bottom 4%',
              toggleActions: 'play reverse play reverse',
              onEnter: () => runCharDecrypt(charNodes),
              onEnterBack: () => runCharDecrypt(charNodes),
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [text, mode, stagger]);

  const words = text.split(' ');

  return (
    <div
      ref={containerRef}
      className={`${sheen ? 'neon-sheen-container' : ''} max-w-full`}
      style={{ perspective: '950px', transformStyle: 'preserve-3d' }}
    >
      <Tag
        className={`${glitch ? 'glitch-heading' : ''} ${className}`}
        data-text={glitch ? text : undefined}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {words.map((word, wIdx) => (
          <span
            key={`${word}-${wIdx}`}
            className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {word.split('').map((char, cIdx) => (
              <span
                key={`${wIdx}-${cIdx}-${char}`}
                data-char={char}
                className="split-char-node inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </Tag>
    </div>
  );
}
