import React, { useRef, useState } from 'react';
import { soundEngine } from '../utils/soundEffects';

export default function MagneticNeonButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  ...rest
}) {
  const ref = useRef(null);
  const [ripples, setRipples] = useState([]);

  const handleMouseMove = (e) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate3d(${relX * 0.16}px, ${relY * 0.22}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      soundEngine.playHover();
    }
  };

  const triggerShockwave = (e) => {
    if (!ref.current || disabled) return;
    soundEngine.playClick();
    const rect = ref.current.getBoundingClientRect();
    const id = `${Date.now()}-${Math.random()}`;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 720);
  };

  const variantClass = variant === 'secondary' ? 'btn-secondary' : '';
  const sharedClass = `magnetic-neon-btn ${variantClass} px-6 py-3.5 text-xs sm:text-sm ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="shockwave-ring"
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
        />
      ))}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        className={sharedClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        onClick={(e) => {
          triggerShockwave(e);
          if (onClick) onClick(e);
        }}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={sharedClass}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={(e) => {
        triggerShockwave(e);
        if (onClick) onClick(e);
      }}
      {...rest}
    >
      {content}
    </button>
  );
}
