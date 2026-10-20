const sharp = require('sharp');
const fs = require('fs');

async function processStep3() {
  const { data, info } = await sharp('public/images/step-03-offer.png').raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);
  
  // Clear the fictional 28,000 text area
  for (let y = 68; y < 105; y++) {
    for (let x = 54; x < 165; x++) {
      const idx = (y * info.width + x) * info.channels;
      out[idx] = 255;
      out[idx + 1] = 255;
      out[idx + 2] = 255;
      out[idx + 3] = 255;
    }
  }

  // Add the compliant neutral label: "Offer under review"
  const svg = `
    <svg width="${info.width}" height="${info.height}">
      <text x="58" y="91" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="800" fill="#172337" letter-spacing="-0.2px">Offer under review</text>
    </svg>
  `;

  await sharp(out, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
    .toFile('public/images/step-03-offer-neutral.png');

  console.log('Successfully created public/images/step-03-offer-neutral.png');
}

processStep3();
