/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0D1F3C',
          DEFAULT: '#1A3C6E',
          light: '#2E5FA3',
        },
        accent: '#3B82F6',
        live: {
          DEFAULT: '#EF4444',
          glow: 'rgba(239, 68, 68, 0.3)'
        },
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        background: {
          dark: '#0F1923',
          dark2: '#162032',
          light: '#F4F7FC',
        },
        surface: {
          dark: '#1E2D42',
          dark2: '#243447',
          light: '#FFFFFF',
        },
        border: {
          dark: '#2E3F57',
          light: '#E2E8F0',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#94A3B8',
          muted: '#64748B',
          lightPrimary: '#0F1923'
        }
      },
      spacing: {
        4: '4px',
        8: '8px',
        12: '12px',
        16: '16px',
        20: '20px',
        24: '24px',
        32: '32px',
        40: '40px',
        48: '48px',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      }
    },
  },
  plugins: [],
}
