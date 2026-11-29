import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://quz.ma',
  integrations: [sitemap()],
  markdown: { syntaxHighlight: false }, // code blocks use the site's own screen style
  vite: {
    plugins: [tailwindcss()],
  },
});
