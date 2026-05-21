import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://progressus-io.github.io',
  base: '/frontier-report/',
  vite: {
    plugins: [tailwindcss()]
  },
});