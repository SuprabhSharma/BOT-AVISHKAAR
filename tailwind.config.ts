import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        'ink-soft': '#131C2E',
        paper: '#F7F8FB',
        circuit: {
          DEFAULT: '#2E86DE',
          dark: '#17456F',
          light: '#6BB4F5',
        },
        neural: {
          DEFAULT: '#F7941D',
          dark: '#C96A00',
          light: '#FDB157',
        },
        spark: '#FFD166',
      },
      fontFamily: {
        display: ['ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'circuit-grid':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.4)' },
        },
        traceMove: {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-24' },
        },
      },
      animation: {
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        trace: 'traceMove 3.2s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
