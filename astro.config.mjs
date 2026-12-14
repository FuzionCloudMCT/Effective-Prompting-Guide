import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  outDir: './docs',
  site: 'https://fuzioncloudmct.github.io',
  base: process.env.BASE_PATH || '/Effective-Prompting-Guide/',
  trailingSlash: 'always',
});
