const sharp = require('sharp');

async function processStep02Laptop() {
  const ref = 'C:/Users/saini/.gemini/antigravity-ide/brain/7aab0035-a201-4f9a-8aa8-95902f442abb/.user_uploaded/media_1792479816283.png';
  
  // Extract strictly above the card header (top: 75, height: 252)
  const raw = await sharp(ref)
    .extract({ left: 560, top: 75, width: 440, height: 252 })
    .png()
    .toBuffer();

  const meta = await sharp(raw).metadata();
  const w = meta.width;
  const h = meta.height;

  // Soft feather mask to blend seamlessly
  const maskSvg = `
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="fade" cx="50%" cy="50%" r="55%">
          <stop offset="78%" stop-color="#ffffff" stop-opacity="1" />
          <stop offset="97%" stop-color="#ffffff" stop-opacity="0.3" />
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
    .toFile('public/images/sell-step02-laptop.png');

  console.log('Processed step 02 laptop visual successfully');
}

processStep02Laptop().catch(console.error);
