import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pages that must stay out of the sitemap regardless of language prefix.
const excludedPaths = ['/privacy', '/terms', '/cookies', '/legal', '/shipping', '/returns', '/faq', '/about'];

export default defineConfig({
  integrations: [
    sitemap({
      filter: (page) => {
        // Drop any non-default locale prefix so the check works for every language.
        const pathname = new URL(page).pathname.replace(/^\/(fr|en)(?=\/|$)/, '') || '/';
        return !excludedPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
      },
      i18n: {
        defaultLocale: 'ar',
        locales: { ar: 'ar', fr: 'fr', en: 'en' },
      },
    }),
  ],
  output: 'static',
  site: "https://balkhirihamid.github.io",
  base: '/free/',
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()]
  },
  server: { host: true, port: 4321 },
});
