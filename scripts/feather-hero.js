const sharp = require('sharp');
const fs = require('fs');

async function featherHero() {
  const ref = 'C:/Users/saini/.gemini/antigravity-ide/brain/7aab0035-a201-4f9a-8aa8-95902f442abb/.user_uploaded/media_1792479555534.png';
  
  // Re-extract raw hero
  const raw = await sharp(ref)
    .extract({ left: 490, top: 70, width: 490, height: 285 })
    .png()
    .toBuffer();

  const meta = await sharp(raw).metadata();
  const w = meta.width;
  const h = meta.height;

  // Create an SVG mask with feathered edges
  const maskSvg = `
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="fade" cx="55%" cy="50%" r="58%">
          <stop offset="78%" stop-color="#ffffff" stop-opacity="1" />
          <stop offset="96%" stop-color="#ffffff" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#fade)" />
    </svg>
  `;

  const mask = await sharp(Buffer.from(maskSvg)).png().toBuffer();

  await sharp(raw)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile('public/images/sell-hero-composition.png');

  console.log('Feathered hero successfully');
}

featherHero().catch(console.error);
