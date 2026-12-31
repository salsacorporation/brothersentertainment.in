#!/usr/bin/env node
/* Builds responsive image variants (WebP + JPEG) from the master sources kept in
   private/work (not committed). Safe to re-run; all output goes to public/images. */
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = (p) => path.join(root, 'public/images', p);
await mkdir(out('services'), { recursive: true });
await mkdir(out('general'), { recursive: true });
await mkdir(out('projects'), { recursive: true });

async function emit(src, basePath, widths, { aspect = null, sharpen = null, quality = 86, enlarge = false } = {}) {
  for (const w of widths) {
    let img = sharp(src).rotate();
    if (aspect) {
      const meta = await img.metadata();
      const h = Math.round(w / aspect);
      img = img.resize(w, h, { fit: 'cover', position: 'attention' });
    } else {
      img = img.resize({ width: w, withoutEnlargement: !enlarge, kernel: 'lanczos3' });
    }
    if (sharpen) img = img.sharpen(sharpen);
    const buffer = await img.toBuffer();
    await sharp(buffer).webp({ quality, effort: 5 }).toFile(out(`${basePath}-${w}.webp`));
    await sharp(buffer).jpeg({ quality: quality + 3, mozjpeg: true }).toFile(out(`${basePath}-${w}.jpg`));
  }
  console.log('built', basePath, widths.join(','));
}

// 1. Homepage hero — original Brothers Entertainment profile photograph (2359 x 1500)
await emit('private/work/hero-source.jpg', 'general/hero-cinema', [640, 960, 1280, 1600, 2359], { quality: 84 });

// 2. Sourced illustrative photography for service pages (Pexels licence, see IMAGE-CREDITS.md)
const stockDir = 'private/work/stock';
for (const f of (await readdir(stockDir)).filter((f) => f.endsWith('.src.jpg'))) {
  const slug = f.replace('.src.jpg', '');
  if (slug.startsWith('about-')) {
    await emit(path.join(stockDir, f), `general/${slug}`, [480, 800, 1200], { aspect: 16 / 10, sharpen: { sigma: 0.6 } });
  } else {
    await emit(path.join(stockDir, f), `services/${slug}`, [480, 800, 1200], { aspect: 16 / 10, sharpen: { sigma: 0.6 } });
  }
}

// 3. Retained illustrative service images: re-encode into WebP + JPEG variants
for (const name of ['branding-desk', 'product-studio', 'film-set', 'event-stage', 'animation-suite']) {
  await emit(`private/backup-v2.0/public/images/services/${name}.jpg`, `services/${name}`, [480, 800, 1100], { sharpen: { sigma: 0.4 } });
}

// 4. Genuine project photographs recovered natively from the company profile (page 9 grid, ~405 px wide)
for (const f of (await readdir('private/work/native')).filter((f) => f.endsWith('.png'))) {
  const slug = f.replace('.png', '');
  await emit(path.join('private/work/native', f), `projects/${slug}`, [405, 810], { sharpen: { sigma: 0.8, m1: 0.8, m2: 0.5 }, quality: 90, enlarge: true });
}
