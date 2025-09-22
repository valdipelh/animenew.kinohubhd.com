// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: "https://animenew.ru",
  output: 'static', // ключевой параметр для статической генерации
  integrations: [
    tailwind(),
    sitemap(),
  ],
  i18n: {
    defaultLocale: "ru",
    locales: ["ru", "kk", "uk", "be"],
  },
});
