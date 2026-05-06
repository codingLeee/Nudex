/** @type {import('tailwindcss').Config} */
import { scopedPreflightStyles, isolateInsideOfContainer } from 'tailwindcss-scoped-preflight'
import { fontFamily } from 'tailwindcss/defaultTheme'

export default {
  prefix: '',
  darkMode: ['class'],
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: '32px',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        greyFront: 'rgba(255,255,255,0.6)',
        blackFront: '#222222',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  daisyui: {
    themes: [
      {
        dark: {
          ...require('daisyui/src/theming/themes')['dark'],
          'base-content': '#ffffff',
          primary: '#fed702',
          'primary-content': '#121212',
          secondary: '#fed702',
          'secondary-content': '#fed702',
          '[class*=-secondary]': {
            '--bg-opacity': '0.24',
            'border-width': '0',
          },
          '.btn-secondary:hover': {
            'background-color': '#333439', // #333439
          },
          accent: '#45464b',
          'accent-color': '#ffffff',
          neutral: '#2a2a30',
          '.btn-neutral:hover': {
            'border-color': '#fed702',
            color: '#fed702',
          },
          'base-100': '#000000',
          success: '#14C78B',
          'success-color': '#121212',
          error: '#F44C62',
          'error-color': '#121212',
          '--rounded-btn': '4px',
        },
      },
    ],
  },
  plugins: [
    require('daisyui'),
    require('tailwindcss-animate'),
    scopedPreflightStyles({
      isolationStrategy: isolateInsideOfContainer('.notwp'),
    }),
  ],
  corePlugins: {
    preflight: false,
  },
}
