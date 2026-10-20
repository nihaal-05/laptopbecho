const sharp = require('sharp');

const cards = [
  // Row 1
  { name: 'apple', left: 45, top: 40, width: 48, height: 48 },
  { name: 'dell', left: 242, top: 38, width: 60, height: 60 },
  { name: 'hp', left: 438, top: 38, width: 56, height: 56 },
  { name: 'lenovo', left: 636, top: 52, width: 88, height: 32 },
  { name: 'asus', left: 830, top: 53, width: 86, height: 30 },
  // Row 2
  { name: 'acer', left: 46, top: 174, width: 88, height: 28 },
  { name: 'msi', left: 242, top: 162, width: 104, height: 44 },
  { name: 'samsung', left: 438, top: 174, width: 104, height: 26 },
  { name: 'microsoft', left: 636, top: 162, width: 44, height: 44 },
  { name: 'lg', left: 830, top: 164, width: 88, height: 42 },
];

async function extractLogosTransparent() {
  for (const c of cards) {
    const raw = await sharp('public/images/grid-all.png')
      .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { data, info } = raw;
    // Make pure/near white transparent
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // If near white
      if (r > 248 && g > 248 && b > 248) {
        data[i + 3] = 0;
      } else if (r > 235 && g > 235 && b > 235) {
        // smooth feathering
        const brightness = (r + g + b) / 3;
        const alpha = Math.max(0, Math.min(255, Math.round((255 - brightness) * 12)));
        data[i + 3] = alpha;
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
      .toFile('public/images/brand-clean-' + c.name + '.png');
  }
  console.log('All 10 transparent brand logos generated!');
}

extractLogosTransparent().catch(console.error);
