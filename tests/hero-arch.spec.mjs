import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The section straight after the home hero should rise over the hero under the
// rounded "arch", as it did before the 7 Dec 2026 content update.
// Since 21 Dec 2026 the opening is also a scroll-driven animation: --hero-scroll
// (0 at the top -> 1 after one hero height) scrubs the photo, the hero copy,
// the Scroll cue and the arch.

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

async function anim(page) {
  return page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const media = document.querySelector('.hero-media');
    const content = document.querySelector('.hero-content');
    const cue = document.querySelector('.hero .scroll-cue');
    const start = document.querySelector('#start');
    const m = new DOMMatrixReadOnly(getComputedStyle(media).transform);
    const c = new DOMMatrixReadOnly(getComputedStyle(content).transform);
    const cueR = cue.getBoundingClientRect();
    const startR = start.getBoundingClientRect();
    // top of the arch dome at the horizontal centre (border box top)
    return {
      heroScroll: parseFloat(root.getPropertyValue('--hero-scroll')),
      cueHide: parseFloat(root.getPropertyValue('--cue-hide')),
      mediaScale: m.a,
      mediaY: m.f,
      mediaTransform: getComputedStyle(media).transform,
      contentOpacity: parseFloat(getComputedStyle(content).opacity),
      contentY: c.f,
      contentScale: c.a,
      contentTransform: getComputedStyle(content).transform,
      cueOpacity: parseFloat(getComputedStyle(cue).opacity),
      cueBottom: cueR.bottom,
      cueTop: cueR.top,
      startTop: startR.top,
      archRadius: parseFloat(getComputedStyle(start).borderTopLeftRadius),
      wrapTransform: getComputedStyle(start.querySelector(':scope > .wrap-narrow')).transform,
      scrim: parseFloat(getComputedStyle(document.querySelector('.hero-scrim'), '::after').opacity),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
}

async function scrollTo(page, y, wait = 200) {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: 'instant' }), y);
  await page.waitForTimeout(wait);
}

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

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
      await scrollTo(page, y, 150);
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
    await scrollTo(page, 0, 150);
    expect((await measure(page)).startTop).toBeCloseTo(top.startTop, 0);
    await ctx.close();
  });

  test(`home opening: scroll-driven hero animation reacts to every scroll position @${w}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    await page.goto('/index.html');
    await page.waitForTimeout(1500);

    // top of the page: resting state, cue visible above the arch
    const s0 = await anim(page);
    expect(s0.heroScroll).toBe(0);
    expect(s0.contentOpacity).toBeCloseTo(1, 2);
    expect(s0.mediaScale).toBeCloseTo(1, 2);
    expect(s0.cueOpacity).toBeGreaterThan(0.99);
    expect(s0.cueBottom).toBeLessThanOrEqual(s0.startTop);
    expect(s0.cueTop).toBeGreaterThan(0);
    expect(s0.cueTop).toBeLessThan(h);
    await expect(page.locator('.hero .scroll-cue')).toBeVisible();
    expect(s0.overflow).toBeLessThanOrEqual(0);

    await scrollTo(page, 250);
    const s250 = await anim(page);
    await scrollTo(page, 500);
    const s500 = await anim(page);

    // progress increases with scroll
    expect(s250.heroScroll).toBeGreaterThan(0.15);
    expect(s500.heroScroll).toBeGreaterThan(s250.heroScroll + 0.15);
    expect(s500.heroScroll).toBeLessThanOrEqual(1);

    // photo zooms and drifts
    expect(s250.mediaScale).toBeGreaterThan(s0.mediaScale + 0.02);
    expect(s500.mediaScale).toBeGreaterThan(s250.mediaScale + 0.02);
    expect(s500.mediaY).toBeGreaterThan(s250.mediaY);
    expect(s250.mediaTransform).not.toBe(s0.mediaTransform);
    expect(s500.scrim).toBeGreaterThan(s250.scrim);

    // hero copy lifts, shrinks and fades
    expect(s250.contentOpacity).toBeLessThan(s0.contentOpacity - 0.1);
    expect(s500.contentOpacity).toBeLessThan(s250.contentOpacity - 0.1);
    expect(s250.contentY).toBeLessThan(-5);
    expect(s500.contentY).toBeLessThan(s250.contentY - 5);
    expect(s500.contentScale).toBeLessThan(1);
    expect(s250.contentTransform).not.toBe(s0.contentTransform);

    // scroll cue glides away and fades out early
    expect(s250.cueOpacity).toBeLessThan(0.05);
    expect(s250.cueHide).toBe(1);

    // arch unfolds: radius shrinks as it rises, and the Start content rises into place
    expect(s250.archRadius).toBeLessThan(s0.archRadius - 20);
    expect(s500.archRadius).toBeLessThan(s250.archRadius - 20);
    expect(s250.wrapTransform).not.toBe(s0.wrapTransform);
    expect(s500.wrapTransform).not.toBe(s250.wrapTransform);

    for (const s of [s250, s500]) expect(s.overflow).toBeLessThanOrEqual(0);

    // scrolling back restores the resting state
    await scrollTo(page, 0, 300);
    const back = await anim(page);
    expect(back.heroScroll).toBe(0);
    expect(back.contentOpacity).toBeCloseTo(1, 2);
    expect(back.cueOpacity).toBeGreaterThan(0.99);

    for (const y of [0, 300]) {
      await scrollTo(page, y, 300);
      const results = await new AxeBuilder({ page }).exclude('.footer-word').withTags(AXE_TAGS).analyze();
      expect(results.violations).toEqual([]);
    }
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

    const r0 = await anim(page);
    await scrollTo(page, 350, 300);
    const mid = await measure(page);
    expect(top.startTop - mid.startTop).toBeGreaterThan(340);
    expect(top.startTop - mid.startTop).toBeLessThan(360);

    // scroll-driven animation stays off: progress 0, nothing moves or fades
    for (const s of [r0, await anim(page)]) {
      expect(s.heroScroll).toBe(0);
      expect(s.cueHide).toBe(0);
      expect(s.contentOpacity).toBeCloseTo(1, 2);
      expect(s.cueOpacity).toBeGreaterThan(0.99);
      expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(s.mediaTransform);
      expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(s.contentTransform);
      expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(s.wrapTransform);
      expect(s.scrim).toBe(0);
      expect(s.overflow).toBeLessThanOrEqual(0);
    }
    expect((await anim(page)).archRadius).toBeCloseTo(r0.archRadius, 0);
    expect(r0.cueBottom).toBeLessThanOrEqual(r0.startTop);

    // reveals in the Start section are shown in their final state
    const hidden = await page.locator('#start [data-reveal]').evaluateAll((els) =>
      els.filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length);
    expect(hidden).toBe(0);
    await expect(page.locator('#start h2')).toBeVisible();

    const results = await new AxeBuilder({ page }).exclude('.footer-word').withTags(AXE_TAGS).analyze();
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
