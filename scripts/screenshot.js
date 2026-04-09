const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE_URL = 'http://localhost:3001';
const OUTPUT_DIR = path.join(__dirname, '..', 'screenshots');

const pages = [
  { name: '01_home', url: '/', delay: 1500 },
  { name: '02_services', url: '/services', delay: 1500 },
  { name: '03_service_lawn_care', url: '/services/lawn-care', delay: 1500 },
  { name: '04_about', url: '/about', delay: 1500 },
  { name: '05_blog', url: '/blog', delay: 1500 },
  { name: '06_blog_post', url: '/blog/spring-lawn-care-tips', delay: 1500 },
  { name: '07_contact', url: '/contact', delay: 1500 },
];

// Viewport sizes
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function takeScreenshots() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  for (const viewport of viewports) {
    console.log(`\n📐 Capturing ${viewport.name} (${viewport.width}x${viewport.height})...`);

    const page = await browser.newPage();
    await page.setViewport({ width: viewport.width, height: viewport.height });

    for (const p of pages) {
      const url = `${BASE_URL}${p.url}`;
      console.log(`  📸 ${p.name} → ${url}`);

      try {
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
        await sleep(p.delay);

        // Scroll down slowly to trigger animations
        await page.evaluate(async () => {
          await new Promise(resolve => {
            let totalHeight = 0;
            const distance = 300;
            const timer = setInterval(() => {
              window.scrollBy(0, distance);
              totalHeight += distance;
              if (totalHeight >= document.body.scrollHeight) {
                clearInterval(timer);
                window.scrollTo(0, 0);
                resolve();
              }
            }, 100);
          });
        });
        await sleep(500);

        const filename = `${p.name}_${viewport.name}.png`;
        const outputPath = path.join(OUTPUT_DIR, filename);

        await page.screenshot({ path: outputPath, fullPage: true });
        console.log(`    ✅ Saved: ${filename}`);
      } catch (err) {
        console.error(`    ❌ Failed: ${err.message}`);
      }
    }

    await page.close();
  }

  await browser.close();
  console.log(`\n🎉 All screenshots saved to: ${OUTPUT_DIR}`);
}

takeScreenshots().catch(console.error);
