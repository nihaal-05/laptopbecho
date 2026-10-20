const sharp = require('sharp');

async function autoDetectLogos() {
  const cardPositions = [
    // Row 1
    { name: 'apple', cardX: 24, cardY: 226, w: 185, h: 115 },
    { name: 'dell', cardX: 221, cardY: 226, w: 185, h: 115 },
    { name: 'hp', cardX: 418, cardY: 226, w: 185, h: 115 },
    { name: 'lenovo', cardX: 615, cardY: 226, w: 185, h: 115 },
    { name: 'asus', cardX: 812, cardY: 226, w: 185, h: 115 },
    // Row 2
    { name: 'acer', cardX: 24, cardY: 350, w: 185, h: 115 },
    { name: 'msi', cardX: 221, cardY: 350, w: 185, h: 115 },
    { name: 'samsung', cardX: 418, cardY: 350, w: 185, h: 115 },
    { name: 'microsoft', cardX: 615, cardY: 350, w: 185, h: 115 },
    { name: 'lg', cardX: 812, cardY: 350, w: 185, h: 115 },
  ];

  const fullImage = await sharp('public/images/section05-reference.png')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = fullImage;
  const imgWidth = info.width;

  for (const card of cardPositions) {
    // Logo search box inside card:
    // x: cardX + 25 to cardX + 115 (logo is comfortably inside card)
    // y: cardY + 15 to cardY + 58 (below card top border, above title text)
    const searchX1 = card.cardX + 25;
    const searchX2 = card.cardX + 115;
    const searchY1 = card.cardY + 15;
    const searchY2 = card.cardY + 58;

    let minX = 9999, maxX = -1, minY = 9999, maxY = -1;

    for (let y = searchY1; y <= searchY2; y++) {
      for (let x = searchX1; x <= searchX2; x++) {
        const idx = (y * imgWidth + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        // If it's not white background (say luminance < 245)
        if (r < 245 || g < 245 || b < 245) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    console.log(`Brand ${card.name}: minX=${minX}, maxX=${maxX}, minY=${minY}, maxY=${maxY}, w=${maxX - minX + 1}, h=${maxY - minY + 1}`);

    // Add 1px padding
    const cropLeft = Math.max(0, minX - 1);
    const cropTop = Math.max(0, minY - 1);
    const cropW = (maxX - minX + 1) + 2;
    const cropH = (maxY - minY + 1) + 2;

    // Extract with transparent background
    const logoRaw = await sharp('public/images/section05-reference.png')
      .extract({ left: cropLeft, top: cropTop, width: cropW, height: cropH })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const lData = logoRaw.data;
    for (let i = 0; i < lData.length; i += 4) {
      const r = lData[i];
      const g = lData[i + 1];
      const b = lData[i + 2];
      if (r > 248 && g > 248 && b > 248) {
        lData[i + 3] = 0;
      } else if (r > 235 && g > 235 && b > 235) {
        const brightness = (r + g + b) / 3;
        lData[i + 3] = Math.max(0, Math.min(255, Math.round((255 - brightness) * 12)));
      }
    }

    await sharp(lData, {
      raw: {
        width: logoRaw.info.width,
        height: logoRaw.info.height,
        channels: 4,
      }
    })
      .png()
      .toFile(`public/images/brand-clean-${card.name}.png`);
  }

  console.log('Finished autodetecting and exporting all 10 logos!');
}

autoDetectLogos().catch(console.error);
