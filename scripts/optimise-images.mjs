import { readdir, mkdir, stat } from 'fs/promises';
import { join, basename, extname } from 'path';
import sharp from 'sharp';

const ASSETS = 'public/assets';

const JOBS = [
    // Full-screen hero background — widest, highest quality
    { src: 'hero_done.png',           dest: 'hero_done.webp',           maxW: 2560, q: 82 },

    // Apartment main card / background images
    { src: 'ap1/main_image_ap1.png',  dest: 'ap1/main_image_ap1.webp',  maxW: 1600, q: 82 },
    { src: 'ap2/main_image_ap2.png',  dest: 'ap2/main_image_ap2.webp',  maxW: 1600, q: 82 },
    { src: 'ap3/main_image_ap3.png',  dest: 'ap3/main_image_ap3.webp',  maxW: 1600, q: 82 },

    // Story + gallery images
    { src: 'villa_pool.jpg',          dest: 'villa_pool.webp',          maxW: 2000, q: 82 },
    { src: 'pool_side_main.jpeg',     dest: 'pool_side_main.webp',      maxW: 2000, q: 82 },
    { src: 'front_garden_main.jpeg',  dest: 'front_garden_main.webp',   maxW: 2000, q: 82 },
    { src: 'pavilon_main.png',        dest: 'pavilon_main.webp',        maxW: 2000, q: 82 },
    { src: 'front_terrace_main.jpeg', dest: 'front_terrace_main.webp',  maxW: 2000, q: 82 },
    { src: 'pool_view_main.jpeg',     dest: 'pool_view_main.webp',      maxW: 2000, q: 82 },
];

// Also process every raw photo inside ap1/, ap2/, ap3/ subdirectories
const APT_DIRS = ['ap1', 'ap2', 'ap3'];
const IMG_EXTS = new Set(['.jpg', '.jpeg', '.png']);

async function processDir(dir) {
    const entries = await readdir(join(ASSETS, dir));

    for (const entry of entries) {
        const ext = extname(entry).toLowerCase();

        if (!IMG_EXTS.has(ext) || entry.startsWith('main_image')) {
continue;
}

        JOBS.push({
            src: `${dir}/${entry}`,
            dest: `${dir}/${basename(entry, ext)}.webp`,
            maxW: 1400,
            q: 80,
        });
    }
}

async function optimise({ src, dest, maxW, q }) {
    const srcPath  = join(ASSETS, src);
    const destPath = join(ASSETS, dest);

    const before = (await stat(srcPath)).size;

    await sharp(srcPath)
        .resize({ width: maxW, withoutEnlargement: true })
        .webp({ quality: q, effort: 5 })
        .toFile(destPath);

    const after = (await stat(destPath)).size;
    const saved = (((before - after) / before) * 100).toFixed(1);
    console.log(`  ✓  ${src.padEnd(36)}  ${fmt(before)} → ${fmt(after)}  (${saved}% smaller)`);
}

function fmt(bytes) {
    return bytes >= 1_000_000
        ? `${(bytes / 1_000_000).toFixed(1)} MB`
        : `${(bytes / 1_000).toFixed(0)} KB`;
}

async function run() {
    for (const dir of APT_DIRS) {
await processDir(dir);
}

    console.log(`\nOptimising ${JOBS.length} images…\n`);

    for (const job of JOBS) {
        await optimise(job);
    }

    console.log('\nDone. Update your <img> src attributes to use the .webp paths.\n');
}

run().catch((err) => {
 console.error(err); process.exit(1); 
});
