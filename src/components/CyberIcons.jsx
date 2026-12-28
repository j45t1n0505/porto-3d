import React from 'react';

export function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GithubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

export function MechaCoreIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <polygon
        points="16,2 28,9 28,23 16,30 4,23 4,9"
        stroke="#FF003C"
        strokeWidth="2"
        fill="rgba(255,0,60,0.12)"
      />
      <polygon
        points="16,7 24,12 24,20 16,25 8,20 8,12"
        stroke="#FF85A1"
        strokeWidth="1.4"
        fill="none"
      />
      <circle cx="16" cy="16" r="3.4" fill="#FFFFFF" />
    </svg>
  );
}

export function RadarRingSVG({ className = 'w-full h-full', variant = 'outer' }) {
  if (variant === 'inner') {
    return (
      <svg className={className} viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle
          cx="200"
          cy="200"
          r="156"
          stroke="rgba(255, 42, 95, 0.55)"
          strokeWidth="1.6"
          strokeDasharray="18 10 4 10"
        />
        <circle
          cx="200"
          cy="200"
          r="138"
          stroke="rgba(255, 133, 161, 0.35)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M200 32 L200 58 M200 342 L200 368 M32 200 L58 200 M342 200 L368 200"
          stroke="#FF003C"
          strokeWidth="2.4"
        />
        <path
          d="M110 85 A144 144 0 0 1 290 85"
          stroke="#FF85A1"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M290 315 A144 144 0 0 1 110 315"
          stroke="#FF003C"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 460 460" fill="none" aria-hidden="true">
      <circle
        cx="230"
        cy="230"
        r="214"
        stroke="rgba(255, 0, 60, 0.42)"
        strokeWidth="1.4"
        strokeDasharray="32 14 8 14"
      />
      <circle
        cx="230"
        cy="230"
        r="196"
        stroke="rgba(255, 42, 95, 0.25)"
        strokeWidth="2"
        strokeDasharray="2 12"
      />
      <path
        d="M52 148 A196 196 0 0 1 148 52"
        stroke="#FF003C"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M312 52 A196 196 0 0 1 408 148"
        stroke="#FF2A5F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M408 312 A196 196 0 0 1 312 408"
        stroke="#FF003C"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M148 408 A196 196 0 0 1 52 312"
        stroke="#FF2A5F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="230" cy="16" r="3.5" fill="#FF85A1" />
      <circle cx="230" cy="444" r="3.5" fill="#FF85A1" />
      <circle cx="16" cy="230" r="3.5" fill="#FF85A1" />
      <circle cx="444" cy="230" r="3.5" fill="#FF85A1" />
    </svg>
  );
}
