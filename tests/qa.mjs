import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const executablePath = process.env.CHROME_PATH;
if (!executablePath) throw new Error('Set CHROME_PATH to a Chromium/Chrome executable.');

const browser = await chromium.launch({ executablePath, headless: true, args: ['--disable-gpu','--disable-dev-shm-usage'] });
const context = await browser.newContext();
await context.route('https://preview.test/**', route => {
  const path = new URL(route.request().url()).pathname;
  return route.fulfill({ path: 'dist' + path + (path.endsWith('/') ? 'index.html' : '') });
});
import { mkdirSync } from "node:fs";
mkdirSync("screenshots", { recursive: true });
const results = [];

for (const viewport of [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  const page = await context.newPage();
  await page.setViewportSize({ width: viewport.width, height: viewport.height });
  const errors = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('https://preview.test/', { waitUntil: 'load' });
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const dimensions = await page.evaluate(() => ({
    bodyWidth: document.body.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
    heading: document.querySelector('h1')?.textContent?.trim(),
    forms: document.querySelectorAll('.signup-link').length,
    concepts: document.querySelectorAll('.concept-screen, .device-stage, .menu-device').length,
    favicon: document.querySelector('link[rel=icon]')?.getAttribute('href'),
  }));

  assert.equal(dimensions.bodyWidth, dimensions.viewportWidth, `${viewport.name}: horizontal overflow`);
  assert.ok(dimensions.heading?.includes('push your boundaries.'), `${viewport.name}: hero heading missing`);
  assert.equal(dimensions.forms, 2, `${viewport.name}: expected two waitlist links`);
  assert.equal(dimensions.concepts, 0, `${viewport.name}: unexpected product mockups`);
  assert.equal(dimensions.favicon, '/favicon.ico');
  assert.deepEqual(errors, [], `${viewport.name}: console errors`);

  for (const link of await page.locator('.signup-link').all()) {
    assert.match(await link.getAttribute('href'), /^https:\/\/preview\.mailerlite\.io\/forms\//);
  }

  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.screenshot({ path: `screenshots/movendo-${viewport.name}.png`, fullPage: true });
  results.push({ viewport: viewport.name, ...dimensions, consoleErrors: errors.length });
  await page.close();
}

const statePage = await context.newPage();
await statePage.goto('https://preview.test/privacy/', { waitUntil: 'load' });
assert.equal(await statePage.locator('h1').innerText(), 'Waitlist privacy');
await statePage.close();

await browser.close();
console.log(JSON.stringify({ ok: true, results }, null, 2));
