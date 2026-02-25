/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 板块品牌色
        sector: {
          marketing: {
            DEFAULT: '#8B5CF6',
            light: '#A78BFA',
            bg: '#F5F3FF'
          },
          medical: {
            DEFAULT: '#10B981',
            light: '#34D399',
            bg: '#ECFDF5'
          },
          industrial: {
            DEFAULT: '#F59E0B',
            light: '#FBBF24',
            bg: '#FFFBEB'
          },
          media: {
            DEFAULT: '#EF4444',
            light: '#F87171',
            bg: '#FEF2F2'
          },
          general: {
            DEFAULT: '#3B82F6',
            light: '#60A5FA',
            bg: '#EFF6FF'
          },
          gaming: {
            DEFAULT: '#EC4899',
            light: '#F472B6',
            bg: '#FDF2F8'
          }
        }
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.12)',
        'soft': '0 4px 20px rgba(0,0,0,0.08)'
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px'
      }
    },
  },
  plugins: [],
}
