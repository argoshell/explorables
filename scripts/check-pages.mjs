// Opens the home page, each series' page and every explorable at desktop and phone width, scrolls through, changes every scrubbable
// number, and reports console errors, sideways overflow and main-thread long tasks (> 50 ms). Saves full-page
// screenshots in shots/. Exits with an error if anything is wrong.
//   npm run build && npm run preview            then: npm run check
//   npm run preview:example                     then: npm run check -- --url http://localhost:4174/
//   ... --throttle 4   slows the CPU 4x, roughly a mid-range phone (long tasks while loading are then only reported)
//   ... --only tides   checks one explorable
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const argv = process.argv.slice(2);
const arg = (name, fallback) => { const i = argv.indexOf(`--${name}`); return i < 0 ? fallback : argv[i + 1]; };
const base = arg('url', 'http://localhost:4173/'), throttle = Number(arg('throttle', 1)), only = arg('only');

mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
let bad = 0;

async function open(route, phone) {
  const ctx = await browser.newContext(phone
    ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript(() => {
    window.__long = [];
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true });
  });
  if (throttle > 1) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: throttle });
  await page.goto(base + route, { waitUntil: 'networkidle' });
  return { ctx, page, errors, long: () => page.evaluate(() => window.__long.splice(0)) };
}

// The cards on the home page, then those on each series' page
const cards = async (route) => { const v = await open(route, false), to = await v.page.$$eval('a.xh-card', (as) => as.map((a) => a.getAttribute('href'))); await v.ctx.close(); return to; };
const all = ['#/'];
for (const to of await cards('#/')) all.push(to, ...(to.split('/').length === 2 ? await cards(to) : []));
const routes = only ? all.filter((r) => r.endsWith(`/${only}`)) : all;
if (!routes.length) { console.log(`no page ${only}`); bad++; }

for (const route of routes) for (const phone of [false, true]) {
  const { ctx, page, errors, long } = await open(route, phone);
  const name = `${route.replace(/^#\/(.*\/)?/, '') || 'home'}-${phone ? 'phone' : 'desktop'}`;
  await page.waitForTimeout(500 * throttle);
  const loading = await long();
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 500) { await page.evaluate((to) => window.scrollTo(0, to), y); await page.waitForTimeout(150); }
  const scrolling = await long();
  const scrubs = page.locator('.xp-scrub'), n = await scrubs.count();
  for (let i = 0; i < n; i++) {
    const s = scrubs.nth(i), before = await s.textContent();
    await s.focus();
    for (let k = 0; k < 8; k++) await page.keyboard.press('ArrowRight');
    if (await s.textContent() === before) for (let k = 0; k < 8; k++) await page.keyboard.press('ArrowLeft');
    if (await s.textContent() === before) errors.push(`scrubbable number ${i + 1} ("${before}") did not change`);
  }
  await page.waitForTimeout(300);
  const changing = await long();
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 0) errors.push(`the page is ${over} px wider than the screen`);
  if (throttle === 1 && loading.length) errors.push(`long tasks while loading: ${loading} ms`);
  if (scrolling.length) errors.push(`long tasks while scrolling: ${scrolling} ms`);
  if (changing.length) errors.push(`long tasks while changing numbers: ${changing} ms`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `shots/${name}.png`, fullPage: true });
  console.log(`${errors.length ? 'BAD ' : 'ok  '} ${name} (${n} scrubbable numbers${throttle > 1 && loading.length ? `; loading: ${loading} ms` : ''})`);
  for (const e of errors) console.log(`       ${e}`);
  bad += errors.length;
  await ctx.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
