import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The section straight after the home hero should rise over the hero under the
// rounded "arch", as it did before the 7 Dec 2026 content update.

async function measure(page) {
  return page.evaluate(() => {
    const hero = document.querySelector('.hero');
    const start = document.querySelector('#start');
    const h = hero.getBoundingClientRect();
    const s = start.getBoundingClientRect();
    const cs = getComputedStyle(start);
    return {
      scrollY: window.scrollY,
      overlap: h.bottom - s.top,
      startTop: s.top,
      radiusTL: parseFloat(cs.borderTopLeftRadius),
      radiusTR: parseFloat(cs.borderTopRightRadius),
      marginTop: parseFloat(cs.marginTop),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
}

for (const [w, h] of [[1440, 900], [390, 844]]) {
  test(`home opening: the curved arch overlaps the hero and rises as you scroll @${w}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    await page.goto('/index.html');
    await page.waitForTimeout(1500);

    await expect(page.locator('#start')).toHaveClass(/\bhas-arch\b/);
    const top = await measure(page);
    expect(top.scrollY).toBe(0);
    expect(top.marginTop).toBeLessThan(0);
    expect(top.radiusTL).toBeGreaterThan(100);
    expect(top.radiusTR).toBeCloseTo(top.radiusTL, 0);
    // the arch already peeks over the bottom of the hero at the top of the page
    expect(top.overlap).toBeGreaterThan(0);
    expect(top.startTop).toBeLessThan(h);

    // scroll down in steps: the arch moves up smoothly with the scroll, no jumps
    const tops = [];
    for (const y of [100, 200, 300, 400]) {
      await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y);
      await page.waitForTimeout(150);
      const m = await measure(page);
      expect(m.scrollY).toBe(y);
      expect(m.overlap).toBeGreaterThan(0);
      expect(m.overflow).toBeLessThanOrEqual(0);
      tops.push(m.startTop);
    }
    for (let i = 1; i < tops.length; i++) {
      expect(tops[i - 1] - tops[i]).toBeGreaterThan(90);
      expect(tops[i - 1] - tops[i]).toBeLessThan(110);
    }
    expect(top.startTop - tops[0]).toBeGreaterThan(90);

    // scrolling back to the top restores the starting position
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(150);
    expect((await measure(page)).startTop).toBeCloseTo(top.startTop, 0);
    await ctx.close();
  });

  test(`home opening: arch is static and all content visible under reduced motion @${w}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/index.html');
    await page.waitForTimeout(800);

    const top = await measure(page);
    expect(top.overlap).toBeGreaterThan(0);
    expect(top.overflow).toBeLessThanOrEqual(0);

    // hero photo is not parallaxed
    const heroTransform = await page.locator('.hero-media img').evaluate((el) => getComputedStyle(el).transform);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(heroTransform);

    await page.evaluate(() => window.scrollTo({ top: 350, behavior: 'instant' }));
    await page.waitForTimeout(300);
    const mid = await measure(page);
    expect(top.startTop - mid.startTop).toBeGreaterThan(340);
    expect(top.startTop - mid.startTop).toBeLessThan(360);

    // reveals in the Start section are shown in their final state
    const hidden = await page.locator('#start [data-reveal]').evaluateAll((els) =>
      els.filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length);
    expect(hidden).toBe(0);
    await expect(page.locator('#start h2')).toBeVisible();

    const results = await new AxeBuilder({ page }).exclude('.footer-word').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
    await ctx.close();
  });
}

test('home opening: arch keeps the current wording of the Start section', async ({ page }) => {
  await page.goto('/index.html');
  await expect(page.locator('#start .kicker')).toHaveText('Start here');
  await expect(page.locator('#start h2')).toContainText('Who to talk to,');
  await expect(page.locator('.hero .scroll-cue')).toHaveAttribute('href', '#start');
});
