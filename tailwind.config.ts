import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'astro-gold': '#D4AF37',
        'astro-orange': '#FF6B35',
        'astro-purple': '#6B2D5C',
        'astro-deep': '#2D1B4E',
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
}
export default config
