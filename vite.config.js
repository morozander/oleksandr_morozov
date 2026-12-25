import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import analytics from './render/analytics.js';
import renderPages from './render/render-pages.js';
import renderCertificates from './render/certificates.js';
import renderCaseStudies from './render/case-studies.js';
import renderTestimonials from './render/testimonials.js';

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: 'public',
  plugins: [
    imagetools(),
    analytics(),
    renderPages({
      certificates: renderCertificates,
      'case-studies': renderCaseStudies,
      testimonials: renderTestimonials,
    }),
  ],
  build: {
    outDir: '../dist/production',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'src/index.html'),
        services: resolve(import.meta.dirname, 'src/services.html'),
        certificates: resolve(import.meta.dirname, 'src/certificates.html'),
        work: resolve(import.meta.dirname, 'src/work.html'),
      },
    },
  },
});
