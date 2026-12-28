/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        'cyber-void': '#040407',
        'cyber-panel': '#050508',
        'neon-red': '#FF003C',
        'neon-crimson': '#FF2A5F',
        'neon-pink': '#FF85A1',
        'neon-deep': '#8B0000',
        'ice-white': '#F8FAFC',
      },
      boxShadow: {
        'neon-sm': '0 0 12px rgba(255, 0, 60, 0.45)',
        'neon-md': '0 0 24px rgba(255, 0, 60, 0.65), 0 0 48px rgba(139, 0, 0, 0.35)',
        'neon-lg': '0 0 36px rgba(255, 0, 60, 0.8), 0 0 70px rgba(255, 0, 60, 0.35)',
      },
      keyframes: {
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        pulseNeon: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'spin-slow': 'spinSlow 24s linear infinite',
        'spin-reverse': 'spinReverse 18s linear infinite',
        'pulse-neon': 'pulseNeon 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
