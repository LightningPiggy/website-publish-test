import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // Netlify says in URL where the test website is.
  site: process.env.URL || 'http://localhost:4321',
  integrations: [mdx(), tailwind()],
});
