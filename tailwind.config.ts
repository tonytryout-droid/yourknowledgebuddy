import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B1425',
        navy2: '#0F1E35',
        navy3: '#162640',
        amber: '#E8A020',
        amber2: '#F5B942',
        cream: '#F5EFE6',
        cream2: '#EDE5D8',
        muted: '#8899AA',
        green: '#1DBF8F',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Fraunces', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '3xs': ['0.75rem', { lineHeight: '1rem' }],       // 12px
        '2xs': ['0.875rem', { lineHeight: '1.25rem' }],    // 14px
        xs: ['1rem', { lineHeight: '1.6rem' }],             // 16px (base)
        sm: ['1.125rem', { lineHeight: '1.7rem' }],         // 18px
        md: ['1.25rem', { lineHeight: '1.7rem' }],          // 20px
        lg: ['1.5rem', { lineHeight: '1.5rem' }],           // 24px
        xl: ['2rem', { lineHeight: '1.3rem' }],             // 32px
        '2xl': ['2.5rem', { lineHeight: '1.2rem' }],        // 40px
        '3xl': ['3rem', { lineHeight: '1.15rem' }],         // 48px
        '4xl': ['3.5rem', { lineHeight: '1.1rem' }],        // 56px
        '5xl': ['4.5rem', { lineHeight: '1.05rem' }],       // 72px
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px',
        16: '64px',
        24: '96px',
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

export default config
