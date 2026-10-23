const http = require('http');

const routes = [
  '/what-we-buy/macbooks',
  '/what-we-buy/dell-laptops',
  '/what-we-buy/hp-laptops',
  '/what-we-buy/lenovo-laptops',
  '/what-we-buy/asus-laptops',
  '/what-we-buy/acer-laptops',
  '/what-we-buy/msi-laptops',
  '/what-we-buy/samsung-laptops',
  '/what-we-buy/microsoft-surface',
  '/what-we-buy/lg-laptops',
  '/sitemap.xml',
  '/sell?device=laptop&brand=dell',
  '/what-we-buy',
  '/the-becho-way',
  '/'
];

async function checkRoute(path) {
  return new Promise((resolve) => {
    http.get('http://localhost:3000' + path, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({ path, status: res.statusCode, length: data.length });
      });
    }).on('error', (err) => {
      resolve({ path, error: err.message });
    });
  });
}

async function run() {
  console.log('Testing routes on http://localhost:3000 ...');
  // Wait up to 10s for server to respond
  let connected = false;
  for (let i = 0; i < 20; i++) {
    const res = await checkRoute('/');
    if (!res.error) {
      connected = true;
      break;
    }
    await new Promise(r => setTimeout(r, 1000));
  }
  if (!connected) {
    console.error('Could not connect to http://localhost:3000');
    return;
  }

  for (const r of routes) {
    const result = await checkRoute(r);
    if (result.error) {
      console.log(`❌ ${r}: ERROR ${result.error}`);
    } else if (result.status === 200) {
      console.log(`✅ ${r}: 200 OK (${result.length} bytes)`);
    } else {
      console.log(`⚠️ ${r}: Status ${result.status} (${result.length} bytes)`);
    }
  }
}

run();
