import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import renderPages from './render/render-pages.js';
import renderCertificates from './render/certificates.js';

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: 'public',
  plugins: [imagetools(), renderPages({ certificates: renderCertificates })],
  build: {
    outDir: '../dist/production',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'src/index.html'),
        certificates: resolve(import.meta.dirname, 'src/certificates.html'),
        work: resolve(import.meta.dirname, 'src/work.html'),
      },
    },
  },
});
