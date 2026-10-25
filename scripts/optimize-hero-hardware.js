const sharp = require('sharp');

async function createOptimizedHeroAsset() {
  const inputPath = 'public/images/hero-bg-seamless.png';
  const outputPath = 'public/images/hero-hardware-composition.png';

  // Crop directly around the hardware composition:
  // In hero-bg-seamless.png:
  // Dell starts: x = 445, faint shadow at 430
  // Tower top: y = 197
  // Tower right: x = 1023
  // Shadows end: y = 450
  
  const left = 425;
  const top = 186; // 11px above tower
  const cropW = 1024 - left; // 599px (reaches 1024)
  const cropH = 278; // 186 + 278 = 464 (covers contact shadows fully)

  // Add 16px padding on right canvas so tower is never clipped by subpixel rounding
  const padRight = 16;
  const w = cropW + padRight;
  const h = cropH;

  const cropped = await sharp(inputPath)
    .extract({ left, top, width: cropW, height: cropH })
    .extend({
      top: 0,
      bottom: 0,
      left: 0,
      right: padRight,
      background: { r: 255, g: 255, b: 255, alpha: 0 }
    })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data } = cropped;

  // Feather boundaries for seamless background blending:
  // Top: y: 0 to 11
  // Left: x: 0 to 22
  // Bottom: y: 255 to 278
  // Right pad: x >= cropW (alpha 0)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;

      let alphaX = 1.0;
      if (x < 22) {
        const t = x / 22;
        alphaX = t * t * (3 - 2 * t);
      } else if (x >= cropW) {
        alphaX = 0.0;
      }

      let alphaY = 1.0;
      if (y < 11) {
        const t = y / 11;
        alphaY = t * t * (3 - 2 * t);
      } else if (y > 255) {
        const t = (h - y) / (h - 255);
        alphaY = Math.max(0, Math.min(1, t * t * (3 - 2 * t)));
      }

      const mult = alphaX * alphaY;
      data[idx + 3] = Math.round(data[idx + 3] * mult);
    }
  }

  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(outputPath);

  console.log(`Successfully generated tight optimized hero asset at ${outputPath} (${w}x${h})`);
}

createOptimizedHeroAsset().catch(console.error);
