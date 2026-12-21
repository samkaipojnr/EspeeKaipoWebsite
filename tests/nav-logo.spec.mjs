import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Sam, 21 Dec 2026: the top-left navigation logo shows only the blue script
// "Espee"; the "Kaipo" surname under it is removed on every page. The link
// keeps its accessible name "Espee Kaipo, home".

const PAGES = ['index.html', 'about.html', 'buying.html', 'selling.html', 'listings.html',
  'privacy.html', 'terms.html', 'cookies.html', 'refund-policy.html'];

for (const f of PAGES) {
  test(`nav logo: only the script "Espee", no visible "Kaipo" on ${f}`, async ({ page }) => {
    await page.goto('/' + f);
    const logo = page.locator('header .logo-mark');
    await expect(logo).toHaveCount(1);
    await expect(logo).toHaveAttribute('aria-label', 'Espee Kaipo, home');
    await expect(logo.locator('.logo-script')).toBeVisible();
    await expect(logo.locator('.logo-surname')).toHaveCount(0);
    const visible = await logo.evaluate((el) => el.innerText.replace(/\s+/g, ' ').trim());
    expect(visible).not.toMatch(/kaipo/i);
    await expect(logo).toHaveAccessibleName('Espee Kaipo, home');
  });
}

for (const [w, h] of [[1440, 900], [390, 844]]) {
  for (const f of ['index.html', 'about.html']) {
    test(`nav logo: aligned top-left and axe clean on ${f} @${w}`, async ({ browser }) => {
      // reduced motion, as in the existing axe suite: mid-fade reveal/scroll states otherwise read as low contrast
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto('/' + f);
      await page.waitForTimeout(1200);
      for (const y of [0, 700]) {
        await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y);
        await page.waitForTimeout(400);
        const m = await page.evaluate(() => {
          const logo = document.querySelector('header .logo-mark').getBoundingClientRect();
          const script = document.querySelector('header .logo-script').getBoundingClientRect();
          return {
            top: logo.top, left: logo.left,
            logoH: logo.height, scriptH: script.height,
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
        });
        expect(m.top).toBeGreaterThanOrEqual(0);
        expect(m.left).toBeGreaterThanOrEqual(0);
        // the logo box hugs the script (no leftover gap where "Kaipo" used to be)
        expect(Math.abs(m.logoH - m.scriptH)).toBeLessThan(8);
        expect(m.overflow).toBeLessThanOrEqual(0);
        const results = await new AxeBuilder({ page }).exclude('.footer-word')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(results.violations).toEqual([]);
      }
      await ctx.close();
    });
  }
}
