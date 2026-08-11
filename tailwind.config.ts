import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#050505',
        surface: '#0B0B0B',
        graphite: '#151515',
        crimsonDeep: '#5C0000',
        crimson: '#8B0000',
        accent: '#E50914',
        'accent-glow': 'rgba(229, 9, 20, 0.20)',
        ink: '#F5F5F5',
        muted: '#A0A0A0',
        hairline: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'var(--font-sora)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(60% 50% at 50% 0%, rgba(229,9,20,0.14) 0%, rgba(229,9,20,0) 70%)',
        'crimson-fade':
          'linear-gradient(180deg, rgba(139,0,0,0.25) 0%, rgba(5,5,5,0) 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(229,9,20,0.25)',
        'glow-sm': '0 0 18px rgba(229,9,20,0.20)',
      },
      keyframes: {
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-2%,-4%)' },
          '20%': { transform: 'translate(-6%,2%)' },
          '30%': { transform: 'translate(4%,-8%)' },
          '40%': { transform: 'translate(-2%,6%)' },
          '50%': { transform: 'translate(-8%,3%)' },
          '60%': { transform: 'translate(6%,0%)' },
          '70%': { transform: 'translate(0%,8%)' },
          '80%': { transform: 'translate(-4%,3%)' },
          '90%': { transform: 'translate(3%,-2%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        grain: 'grain 8s steps(10) infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
