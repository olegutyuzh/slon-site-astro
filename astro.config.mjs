import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://slon.life',
  trailingSlash: 'never',

  // i18n налаштування — Astro сам обробить /en/* префікси
  i18n: {
    defaultLocale: 'ua',
    locales: ['ua', 'en'],
    routing: {
      prefixDefaultLocale: false, // UA без префіксу: /, EN з префіксом: /en/
    },
  },

  integrations: [sitemap()],

  // Оптимізація зображень
  image: {
    domains: [],
    formats: ['avif', 'webp'],
  },

  // Build режим — чиста статика (без SSR)
  output: 'static',
});
