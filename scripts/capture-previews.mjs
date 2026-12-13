/**
 * Captures a full-page screenshot of every project's live site into public/projects/.
 *
 *   npm i --no-save playwright && npx playwright install chromium
 *   npm run capture:previews            # all projects
 *   npm run capture:previews -- lumeo   # only images whose file name contains "lumeo"
 *
 * Reads liveUrl / image pairs from src/data/projects.ts, so adding a project there is enough.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(join(root, 'src/data/projects.ts'), 'utf8');
const filter = process.argv[2];

const VIEWPORT_WIDTH = 1280; // desktop layout
const OUTPUT_WIDTH = 800; // stored image width
const MAX_PAGE_HEIGHT = 9000; // CSS px; keeps files small on very long pages

const jobs = [...source.matchAll(/liveUrl:\s*'([^']+)',\s*image:\s*'([^']+)'/g)]
  .map(([, url, image]) => ({ url, file: join(root, 'public', image) }))
  .filter((j) => !filter || j.file.includes(filter));

const scrollThrough = async (page) => {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < Math.min(height, MAX_PAGE_HEIGHT); y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(200);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1200);
};

const browser = await chromium.launch();
let failures = 0;
for (const { url, file } of jobs) {
  const context = await browser.newContext({
    viewport: { width: VIEWPORT_WIDTH, height: 800 },
    deviceScaleFactor: OUTPUT_WIDTH / VIEWPORT_WIDTH,
  });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
    await page.waitForTimeout(2500);
    await scrollThrough(page); // triggers lazy images and reveal-on-scroll animations
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({
      path: file,
      type: 'jpeg',
      quality: 70,
      fullPage: true,
      clip: height > MAX_PAGE_HEIGHT ? { x: 0, y: 0, width: VIEWPORT_WIDTH, height: MAX_PAGE_HEIGHT } : undefined,
      animations: 'disabled',
    });
    console.log(`✓ ${url} → ${file.replace(root + '/', '')}`);
  } catch (error) {
    failures += 1;
    console.error(`✗ ${url}: ${error.message.split('\n')[0]}`);
  }
  await context.close();
}
await browser.close();
process.exit(failures ? 1 : 0);
