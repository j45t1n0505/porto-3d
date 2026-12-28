import React, { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = 'アイウエオカキクケコサシスセソ0123456789ABCDEF#$%&*';

export default function ScrambleText({
  text,
  className = '',
  speed = 28,
  autoPlay = true,
  triggerOnHover = true,
  as: Tag = 'span',
}) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const rafRef = useRef(null);
  const elRef = useRef(null);
  const hasPlayedRef = useRef(false);

  const runScramble = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    setIsScrambling(true);
    let iteration = 0;
    let lastTime = 0;

    const tick = (time) => {
      if (time - lastTime >= speed) {
        lastTime = time;
        const next = text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '/' || char === '-') return char;
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('');
        setDisplayText(next);
        iteration += 0.58;
      }

      if (iteration < text.length) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayText(text);
        setIsScrambling(false);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [text, speed]);

  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    if (!autoPlay || typeof window === 'undefined' || !elRef.current) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedRef.current) {
            hasPlayedRef.current = true;
            runScramble();
          } else if (!entry.isIntersecting) {
            hasPlayedRef.current = false;
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(elRef.current);

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [autoPlay, runScramble]);

  return (
    <Tag
      ref={elRef}
      className={`cyber-scramble-text ${isScrambling ? 'is-scrambling' : ''} ${className}`}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
    >
      {displayText}
    </Tag>
  );
}
