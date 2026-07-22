/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // "First Light" — warm paper with a dawn accent (light theme)
        base: '#FAF9F6',      // page background (warm off-white)
        panel: '#FFFFFF',     // raised surface / cards
        line: 'rgba(20,26,40,0.10)',
        ink: '#151B2B',       // primary text (near-black navy)
        muted: '#5B6577',     // secondary text
        amber: '#F59E0B',     // primary warm accent (fills, icons, gradients)
        ember: '#B4530A',     // deep amber for TEXT on light (AA-readable)
        coral: '#FF6B4A',     // secondary warm accent
        sky: '#146B99',       // cool accent — deep enough to read as text on light
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 40s linear infinite',
        'spin-slower': 'spin-slow 70s linear infinite reverse',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
