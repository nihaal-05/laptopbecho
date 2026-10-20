const sharp = require('sharp');

async function processImage() {
  const width = 1024 - 555;
  const height = 472;
  const featherWidth = 80;

  const svgMask = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="white" stop-opacity="0"/>
          <stop offset="${(featherWidth / width) * 100}%" stop-color="white" stop-opacity="1"/>
          <stop offset="100%" stop-color="white" stop-opacity="1"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#fade)"/>
    </svg>
  `);

  await sharp('public/images/section04-laptop-555.png')
    .ensureAlpha()
    .composite([{
      input: svgMask,
      blend: 'dest-in'
    }])
    .toFile('public/images/section04-laptop-feathered.png');

  console.log('Feathered image created successfully');
}

processImage().catch(console.error);
