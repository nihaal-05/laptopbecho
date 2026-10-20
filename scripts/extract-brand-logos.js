const sharp = require('sharp');

const logos = [
  // Row 1
  { name: 'apple', left: 45, top: 238, width: 50, height: 46 },
  { name: 'dell', left: 242, top: 236, width: 54, height: 50 },
  { name: 'hp', left: 438, top: 236, width: 50, height: 50 },
  { name: 'lenovo', left: 633, top: 250, width: 84, height: 28 },
  { name: 'asus', left: 829, top: 251, width: 80, height: 26 },
  // Row 2
  { name: 'acer', left: 45, top: 374, width: 85, height: 26 },
  { name: 'msi', left: 241, top: 366, width: 98, height: 38 },
  { name: 'samsung', left: 437, top: 376, width: 98, height: 22 },
  { name: 'microsoft', left: 635, top: 366, width: 38, height: 38 },
  { name: 'lg', left: 832, top: 366, width: 80, height: 38 },
];

async function extractLogos() {
  for (const c of logos) {
    // We can extract and convert near-white to transparent or keep clean
    await sharp('public/images/section05-reference.png')
      .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
      .toFile('public/images/dir-' + c.name + '.png');
  }
  console.log('Extracted all 10 logos with accurate coords');
}

extractLogos().catch(console.error);
