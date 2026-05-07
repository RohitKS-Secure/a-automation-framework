import fs from 'node:fs';
import path from 'node:path';

export function getEnv(name, fallback = undefined) {
  const value = process.env[name];
  if (value === undefined || value === '') return fallback;
  return value;
}

export function uniqueId(prefix = 'user') {
  const stamp = new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${stamp}_${rand}`;
}

export async function screenshotOnFailure({ page, testInfo }) {
  if (testInfo.status === testInfo.expectedStatus) return;
  if (page.isClosed()) return;

  const safeName = testInfo.title.replace(/[^a-z0-9]+/gi, '_').replace(/^_+|_+$/g, '');
  const outDir = path.resolve(testInfo.project.outputDir, '..', 'screenshots');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `${safeName}.png`);

  try {
    await page.screenshot({ path: outPath, fullPage: true });
    await testInfo.attach('screenshot', { path: outPath, contentType: 'image/png' });
  } catch {
    // Best-effort: the test may have already ended / page closed.
  }
}

