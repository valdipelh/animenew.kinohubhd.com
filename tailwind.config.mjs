/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#8B5CF6',
        secondary: '#3B82F6',
        accent: '#F59E0B',
        dark: '#111827',
        'dark-light': '#1F2937'
      }
    },
  },
  plugins: [],
}