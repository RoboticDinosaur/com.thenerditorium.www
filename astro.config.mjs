import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.thenerditorium.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  fonts: [{
    provider: fontProviders.fontsource(),
    name: 'Inter',
    cssVariable: '--font-inter',
    styles: ['normal'],
    weights: ['100 900'],
  }],
});
