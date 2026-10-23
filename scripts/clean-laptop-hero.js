const sharp = require('sharp');

async function cleanLaptopHero() {
  const input = 'public/images/sell-step02-laptop.png';
  const output = 'public/images/sell-step-laptop-clean.png';

  const meta = await sharp(input).metadata();
  const w = meta.width;
  const h = meta.height;

  // Solid white fill covering the text and arrow in the upper left corner with a feathered right edge
  const svgOverlay = `
    <svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fadeH" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
          <stop offset="85%" stop-color="#ffffff" stop-opacity="1" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="148" height="90" fill="url(#fadeH)" />
    </svg>
  `;

  await sharp(input)
    .composite([{ input: Buffer.from(svgOverlay), top: 0, left: 0 }])
    .png()
    .toFile(output);

  console.log('Clean laptop hero regenerated perfectly:', output);
}

cleanLaptopHero().catch(console.error);
