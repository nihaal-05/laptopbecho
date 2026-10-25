const fs = require('fs');
const files = fs.readdirSync('public/brands');
for (const f of files) {
  const content = fs.readFileSync('public/brands/' + f, 'utf8');
  const viewBoxMatch = content.match(/viewBox="([^"]+)"/);
  const widthMatch = content.match(/width="([^"]+)"/);
  const heightMatch = content.match(/height="([^"]+)"/);
  console.log(f, {
    viewBox: viewBoxMatch ? viewBoxMatch[1] : null,
    width: widthMatch ? widthMatch[1] : null,
    height: heightMatch ? heightMatch[1] : null
  });
}
