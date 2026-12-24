// Responsive WebP images for build-time rendered pages, made by vite-imagetools.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { esc } from './render-pages.js';

const WIDTHS = [400, 800, 1200]; // vite-imagetools caps these at the source width

/**
 * Returns an <img> tag with a WebP srcset, explicit width/height and lazy loading.
 * Throws (failing the build) if the file does not exist.
 */
export async function responsiveImg(importModule, file, { alt, sizes, className }) {
  if (!existsSync(file)) throw new Error(`Image not found: ${file}`);
  const query = (params) => `${resolve(file)}?${new URLSearchParams({ format: 'webp', ...params })}`;
  const [{ default: srcset }, { default: largest }] = await Promise.all([
    importModule(query({ w: WIDTHS.join(';'), as: 'srcset' })),
    importModule(query({ w: String(WIDTHS.at(-1)), as: 'metadata' })),
  ]);
  return `<img class="${className}" src="${largest.src}" srcset="${srcset}" sizes="${sizes}" width="${largest.width}" height="${largest.height}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
}
