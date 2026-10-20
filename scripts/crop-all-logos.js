const sharp = require('sharp');

// In grid-all.png:
// Cards:
// Col 0: x=6
// Col 1: x=201
// Col 2: x=396
// Col 3: x=591
// Col 4: x=786
// Row 0: y=10, height=115
// Row 1: y=136, height=115

const brandConfigs = [
  // Row 1
  { name: 'apple', col: 0, row: 0, logoX: 20, logoY: 15, logoW: 55, logoH: 50 },
  { name: 'dell', col: 1, row: 0, logoX: 20, logoY: 14, logoW: 58, logoH: 50 },
  { name: 'hp', col: 2, row: 0, logoX: 20, logoY: 14, logoW: 55, logoH: 50 },
  { name: 'lenovo', col: 3, row: 0, logoX: 20, logoY: 26, logoW: 86, logoH: 26 },
  { name: 'asus', col: 4, row: 0, logoX: 20, logoY: 26, logoW: 82, logoH: 26 },

  // Row 2
  { name: 'acer', col: 0, row: 1, logoX: 20, logoY: 28, logoW: 88, logoH: 24 },
  { name: 'msi', col: 1, row: 1, logoX: 20, logoY: 18, logoW: 105, logoH: 40 },
  { name: 'samsung', col: 2, row: 1, logoX: 20, logoY: 28, logoW: 102, logoH: 20 },
  { name: 'microsoft', col: 3, row: 1, logoX: 20, logoY: 18, logoW: 40, logoH: 40 },
  { name: 'lg', col: 4, row: 1, logoX: 20, logoY: 18, logoW: 85, logoH: 40 },
];

const colX = [6, 201, 396, 591, 786];
const rowY = [10, 136];

async function run() {
  for (const b of brandConfigs) {
    const cardLeft = colX[b.col];
    const cardTop = rowY[b.row];

    // Crop just the logo
    await sharp('public/images/grid-all.png')
      .extract({
        left: cardLeft + b.logoX,
        top: cardTop + b.logoY,
        width: b.logoW,
        height: b.logoH
      })
      .toFile('public/images/brand-dir-' + b.name + '.png');
  }
  console.log('Successfully cropped all 10 brand logos!');
}

run().catch(console.error);
