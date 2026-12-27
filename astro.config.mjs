import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dr-shivani-arun.github.io',
  base: '/',
  // Old addresses, kept so shared links still work
  redirects: {
    '/about': '/cv',
    '/experience': '/cv',
    '/ai-mental-health': '/',
    '/health-education': '/',
    '/research': '/research/diabetes-prevention-attitudes',
  },
  integrations: [
    sitemap({
      // Customise priority and changefreq per page for better SEO
      serialize: (item) => {
        const priorities = {
          '/': 1.0,
          '/cv': 0.8,
          '/research/diabetes-prevention-attitudes': 0.9,
        };
        const changefreqs = {
          '/': 'monthly',
        };
        const path = item.url.replace('https://dr-shivani-arun.github.io', '').replace(/(.)\/$/, '$1');
        return {
          ...item,
          priority: priorities[path] ?? 0.7,
          changefreq: changefreqs[path] ?? 'monthly',
        };
      },
    }),
  ],
});
