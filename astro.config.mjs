import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  outDir: './docs',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
