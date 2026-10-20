const sharp = require('sharp');

async function extractAllAccurately() {
  const cards = [
    // Row 1 (y = 250 to 302 in section05-reference)
    { name: 'apple', x1: 58, x2: 120, y1: 254, y2: 302 },
    { name: 'dell', x1: 250, x2: 312, y1: 254, y2: 302 },
    { name: 'hp', x1: 450, x2: 504, y1: 254, y2: 302 },
    { name: 'lenovo', x1: 630, x2: 730, y1: 268, y2: 298 },
    { name: 'asus', x1: 828, x2: 924, y1: 268, y2: 298 },

    // Row 2 (y = 375 to 425 in section05-reference)
    { name: 'acer', x1: 58, x2: 136, y1: 390, y2: 418 },
    { name: 'msi', x1: 254, x2: 350, y1: 378, y2: 420 },
    { name: 'samsung', x1: 448, x2: 546, y1: 390, y2: 416 },
    { name: 'microsoft', x1: 644, x2: 676, y1: 380, y2: 414 },
    { name: 'lg', x1: 828, x2: 906, y1: 378, y2: 416 },
  ];

  for (const c of cards) {
    const raw = await sharp('public/images/section05-reference.png')
      .extract({ left: c.x1, top: c.y1, width: c.x2 - c.x1, height: c.y2 - c.y1 })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { data, info } = raw;
    // Make pure white transparent
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (r > 248 && g > 248 && b > 248) {
        data[i + 3] = 0;
      } else if (r > 235 && g > 235 && b > 235) {
        const brightness = (r + g + b) / 3;
        data[i + 3] = Math.max(0, Math.min(255, Math.round((255 - brightness) * 12)));
      }
    }

    await sharp(data, {
      raw: {
        width: info.width,
        height: info.height,
        channels: 4,
      }
    })
      .trim()
      .png()
      .toFile('public/images/brand-exact-' + c.name + '.png');
  }

  console.log('All 10 brand-exact-*.png logos generated!');
}

extractAllAccurately().catch(console.error);
