const sharp = require('sharp');

async function cleanLaptopPhoto() {
  const { data, info } = await sharp('public/images/section03-laptop-raw.png').raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.from(data);

  // 1. Clean the left edge (x: 0 to 14) where the card borders were:
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < 15; x++) {
      const idx = (y * info.width + x) * info.channels;
      if (y >= 440) {
        const srcIdx = (y * info.width + 20) * info.channels;
        out[idx] = out[srcIdx];
        out[idx + 1] = out[srcIdx + 1];
        out[idx + 2] = out[srcIdx + 2];
      } else {
        const srcIdx = (y * info.width + 16) * info.channels;
        out[idx] = out[srcIdx];
        out[idx + 1] = out[srcIdx + 1];
        out[idx + 2] = out[srcIdx + 2];
      }
    }
  }

  // 2. Remove the handwritten slogan & underline (x: 65 to 225, y: 45 to 205)
  for (let y = 45; y < 205; y++) {
    for (let x = 65; x < 225; x++) {
      const idx = (y * info.width + x) * info.channels;
      const r = out[idx];
      const g = out[idx + 1];
      const b = out[idx + 2];

      // Detect stroke pixels (darker than surrounding wall)
      if (r < 145 || g < 160 || b < 180) {
        // Sample from clean wall 22px above or 25px to the right
        const vY = Math.max(20, y - 24);
        const vSrcIdx = (vY * info.width + x) * info.channels;
        out[idx] = out[vSrcIdx];
        out[idx + 1] = out[vSrcIdx + 1];
        out[idx + 2] = out[vSrcIdx + 2];
      }
    }
  }

  // Smooth blur over the inpainting zone
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 46; y < 203; y++) {
      for (let x = 67; x < 223; x++) {
        let sumR = 0, sumG = 0, sumB = 0, count = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nIdx = ((y + dy) * info.width + (x + dx)) * info.channels;
            sumR += out[nIdx];
            sumG += out[nIdx + 1];
            sumB += out[nIdx + 2];
            count++;
          }
        }
        const idx = (y * info.width + x) * info.channels;
        out[idx] = Math.round(sumR / count);
        out[idx + 1] = Math.round(sumG / count);
        out[idx + 2] = Math.round(sumB / count);
      }
    }
  }

  await sharp(out, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .toFile('public/images/section03-laptop-clean.png');

  console.log('Saved public/images/section03-laptop-clean.png perfectly!');
}

cleanLaptopPhoto();
