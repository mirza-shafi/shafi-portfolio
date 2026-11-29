import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://mirzashafi.com',
  output: 'static',
  adapter: vercel(),
  integrations: [react()],
});
