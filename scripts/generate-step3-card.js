const sharp = require('sharp');

async function generateStep3Card() {
  const width = 220;
  const height = 165;

  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="card-shadow" x="-10%" y="-10%" width="125%" height="135%" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#172337" flood-opacity="0.08" />
      </filter>
    </defs>

    <!-- Soft Ice Blue circular aura behind card -->
    <ellipse cx="110" cy="85" rx="65" ry="60" fill="#EBF4FA" opacity="0.85" />

    <!-- Quotation Card -->
    <g filter="url(#card-shadow)">
      <rect x="42" y="36" width="136" height="98" rx="14" fill="#FFFFFF" />
    </g>

    <!-- Header: "Our Offer" -->
    <text x="56" y="58" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10" font-weight="700" fill="#64748B" letter-spacing="-0.1px">Our Offer</text>

    <!-- Verified Badge Icon -->
    <g transform="translate(144, 44)">
      <!-- Flower/Starburst Badge -->
      <path d="M10 0 L12.5 3 L16 3 L16.8 6.5 L20 8.5 L19.2 12 L21 15 L18.5 17.5 L18.5 21 L15 21.8 L13 25 L9.5 24.2 L6.5 26 L5 23.5 L1.5 23.5 L0.8 20 L-2 18 L-1.2 14.5 L-3 11.5 L-0.5 9 L-0.5 5.5 L3 4.8 L5 1.5 L8.5 2.2 Z" transform="scale(0.55) translate(4, 2)" fill="#42A0E7" />
      <!-- Checkmark -->
      <polyline points="4.5,7.5 6.5,9.5 10.5,5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Neutral Title: "Offer under review" -->
    <text x="56" y="82" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="800" fill="#172337" letter-spacing="-0.3px">Offer under review</text>

    <!-- Skeleton evaluation bars -->
    <rect x="56" y="96" width="108" height="6.5" rx="3.25" fill="#EDF3F9" />
    <rect x="56" y="108" width="72" height="6.5" rx="3.25" fill="#F1F6FB" />
  </svg>
  `;

  await sharp(Buffer.from(svg))
    .png()
    .toFile('public/images/step-03-offer-clean.png');

  console.log('Saved public/images/step-03-offer-clean.png');
}

generateStep3Card();
