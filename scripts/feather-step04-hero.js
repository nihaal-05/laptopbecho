const sharp = require('sharp');
const path = require('path');

async function processStep04Hero() {
  const inputPath = 'C:/Users/saini/.gemini/antigravity-ide/brain/7aab0035-a201-4f9a-8aa8-95902f442abb/sell_step04_hero_1792489446251.jpg';
  const outputPath = 'public/images/sell-step04-hero.png';

  // Read metadata
  const meta = await sharp(inputPath).metadata();
  const w = meta.width;
  const h = meta.height;

  // Create an elliptical radial fade mask that cleanly feathers the outer edges
  const maskSvg = `
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="fade" cx="50%" cy="50%" r="52%">
          <stop offset="78%" stop-color="#ffffff" stop-opacity="1" />
          <stop offset="96%" stop-color="#ffffff" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#fade)" />
    </svg>
  `;

  const mask = await sharp(Buffer.from(maskSvg)).png().toBuffer();

  await sharp(inputPath)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile(outputPath);

  console.log('Saved feathered hero image to:', outputPath);
}

processStep04Hero().catch(console.error);
