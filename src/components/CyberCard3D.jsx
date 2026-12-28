import React, { useRef } from 'react';

export default function CyberCard3D({
  children,
  className = '',
  wrapperClassName = '',
  maxTilt = 10,
  onClick,
  onMouseEnter,
  onMouseLeave,
  role,
  tabIndex,
  ...rest
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const tiltY = (px - 0.5) * maxTilt * 2;
    const tiltX = (0.5 - py) * maxTilt * 2;

    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
    el.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
  };

  const handlePointerLeave = (e) => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    }
    if (onMouseLeave) onMouseLeave(e);
  };

  return (
    <div className={`cyber-card-wrapper ${wrapperClassName}`}>
      <div
        ref={cardRef}
        className={`cyber-card-3d ${className}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onMouseEnter={onMouseEnter}
        onClick={onClick}
        role={role}
        tabIndex={tabIndex}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick(e);
                }
              }
            : undefined
        }
        {...rest}
      >
        <div className="card-scanline" aria-hidden="true" />
        <div className="corner-brackets" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        {children}
      </div>
    </div>
  );
}
