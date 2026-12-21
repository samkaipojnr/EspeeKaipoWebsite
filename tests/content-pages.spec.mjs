import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const PAGES = ['index.html', 'about.html', 'buying.html', 'selling.html', 'listings.html'];
const NAV = ['About', 'Buying', 'Selling', 'Listings', 'Contact'];
const FORM_PAGES = ['index.html', 'about.html', 'buying.html', 'selling.html'];

test.describe('navigation', () => {
  for (const page of PAGES) {
    test(`${page}: desktop nav is About, Buying, Selling, Listings, Contact`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const p = await ctx.newPage();
      await p.goto('/' + page);
      const links = p.locator('nav.nav-desktop a');
      // Each link renders its label twice for the hover slide; the second copy is aria-hidden.
      await expect(p.locator('nav.nav-desktop a .link-slide > span > span:first-child')).toHaveText(NAV);
      await expect(p.locator('nav.nav-desktop a', { hasText: 'Advice' })).toHaveCount(0);
      const hrefs = await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')));
      expect(hrefs[1]).toBe('buying.html');
      expect(hrefs[2]).toBe('selling.html');
      expect(hrefs[4]).toMatch(/^(index|about|buying|selling)\.html#contact$/);
      await ctx.close();
    });

    test(`${page}: mobile menu lists Home plus the five pages`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const p = await ctx.newPage();
      await p.goto('/' + page);
      await p.locator('[data-menu-toggle]').click();
      const links = p.locator('#site-menu nav[aria-label="Mobile"] a');
      await expect(links).toHaveText(['Home', ...NAV]);
      await expect(p.locator('#site-menu a', { hasText: 'Advice' })).toHaveCount(0);
      await ctx.close();
    });
  }

  test('current page is marked in the nav on buying and selling', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const [file, label] of [['buying.html', 'Buying'], ['selling.html', 'Selling']]) {
      await page.goto('/' + file);
      await expect(page.locator('nav.nav-desktop a[aria-current="page"] .link-slide > span > span:first-child')).toHaveText(label);
    }
  });

  test('no internal link still points at the old #help (Advice) anchor', async () => {
    for (const f of PAGES) {
      const html = readFileSync(new URL('../' + f, import.meta.url), 'utf8');
      expect(html, f).not.toContain('#help');
      expect(html, f).not.toMatch(/>Advice</);
    }
  });

  test('footer links to About, Buying, Selling and Listings on every page', async ({ page }) => {
    for (const f of PAGES) {
      await page.goto('/' + f);
      const links = page.locator('footer nav[aria-label="Pages"] a');
      await expect(links).toHaveText(['About', 'Buying', 'Selling', 'Listings']);
    }
  });
});

test.describe('SEO and metadata', () => {
  test('every page has a unique title and description; new pages have OG and Twitter tags', async ({ page }) => {
    const titles = new Set();
    const descs = new Set();
    for (const f of PAGES) {
      await page.goto('/' + f);
      const title = await page.title();
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(title.length).toBeGreaterThan(10);
      expect(desc.length).toBeGreaterThan(60);
      expect(desc.length).toBeLessThan(200);
      titles.add(title);
      descs.add(desc);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', desc);
      await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', title);
      await expect(page.locator('h1')).toHaveCount(1);
    }
    expect(titles.size).toBe(PAGES.length);
    expect(descs.size).toBe(PAGES.length);
  });

  test('sitemap.xml lists all five pages', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    const xml = await res.text();
    for (const f of ['about.html', 'buying.html', 'selling.html', 'listings.html']) expect(xml).toContain(`/${f}</loc>`);
    expect(xml).toContain('[domain]/</loc>');
  });
});

test.describe('home page intro and buy/sell invitations', () => {
  test('three questions with links to About, Buying and Selling', async ({ page }) => {
    await page.goto('/index.html');
    const pillars = page.locator('#start .pillar');
    await expect(pillars).toHaveCount(3);
    await expect(pillars.nth(0).locator('a')).toHaveAttribute('href', 'about.html');
    await expect(pillars.nth(1).locator('a')).toHaveAttribute('href', 'buying.html');
    await expect(pillars.nth(2).locator('a')).toHaveAttribute('href', 'selling.html');
    await expect(page.locator('#start a[href="selling.html#appraisal"]')).toHaveCount(1);
    await expect(page.locator('a.scroll-cue')).toHaveCount(0);
  });

  test('buying and selling invitations replace the old Advice block', async ({ page }) => {
    await page.goto('/index.html');
    await expect(page.locator('#help')).toHaveCount(0);
    const items = page.locator('#buy-sell .help-item');
    await expect(items).toHaveCount(2);
    await expect(page.locator('#buy-sell a[href="buying.html"]')).toHaveCount(1);
    await expect(page.locator('#buy-sell a[href="selling.html#appraisal"]')).toHaveCount(1);
  });

  test('testimonials stay a visible placeholder (nothing invented)', async ({ page }) => {
    await page.goto('/index.html');
    await expect(page.locator('#testimonials .placeholder-panel')).toContainText('[Testimonials to supply]');
  });
});

test.describe('about page closing section', () => {
  test('points first-home buyers and sellers to the new pages', async ({ page }) => {
    await page.goto('/about.html');
    await expect(page.getByRole('heading', { name: /Why people talk to her/i })).toBeVisible();
    await expect(page.locator('main a.btn[href="buying.html"]')).toHaveCount(1);
    await expect(page.locator('main a.btn[href="selling.html"]')).toHaveCount(1);
  });
});

test.describe('buying.html', () => {
  test('content, honest wording and placeholders', async ({ page }) => {
    await page.goto('/buying.html');
    await expect(page.locator('h1')).toContainText('Your first home');
    await expect(page.locator('.breadcrumb')).toContainText('Buying');
    await expect(page.locator('#how-buying-works .timeline li')).toHaveCount(6);
    await expect(page.locator('#how-buying-works .source-note')).toContainText('not a lawyer or a financial adviser');
    const body = await page.locator('main').innerText();
    expect(body).toContain('not a mortgage adviser');
    expect(body).toContain('1995–1997');
    expect(body).toMatch(/worked as a\s+mortgage broker/);
    expect(body).not.toMatch(/is a mortgage broker|specialis/i);
    await expect(page.locator('#homes .placeholder-panel')).toContainText('[To confirm with Espee]');
    await expect(page.locator('a[href="listings.html"]').first()).toBeVisible();
    await expect(page.locator('time')).toHaveCount(0); // no dates that could go stale
  });
});

test.describe('selling.html', () => {
  test('content, honest wording and placeholders', async ({ page }) => {
    await page.goto('/selling.html');
    await expect(page.locator('h1')).toContainText('Selling your home');
    await expect(page.locator('#appraisal')).toBeVisible();
    const appraisal = await page.locator('#appraisal').innerText();
    expect(appraisal).toContain('not a registered valuation');
    expect(appraisal).toContain('does not commit you to selling');
    await expect(page.locator('#appraisal .placeholder-panel')).toContainText('free of charge');
    await expect(page.locator('#how-selling-works .timeline li')).toHaveCount(6);
    await expect(page.locator('#methods .help-item')).toHaveCount(4);
    await expect(page.locator('#preparing .help-item')).toHaveCount(4);
    await expect(page.locator('#results .placeholder-panel')).toContainText('[Testimonials to supply]');
    await expect(page.locator('#results a[href="index.html#sold"]')).toHaveCount(1);
    await expect(page.locator('time')).toHaveCount(0);
    const body = await page.locator('main').innerText();
    // No invented claims
    expect(body).not.toMatch(/#1|award-winning|record price|street record|sold over|\$\d/i);
  });
});

test.describe('contact form', () => {
  for (const f of FORM_PAGES) {
    test(`${f}: First home option, seller and buyer microcopy, not-connected notice`, async ({ page }) => {
      await page.goto('/' + f);
      const options = await page.locator('#interest option').allTextContents();
      expect(options).toEqual(['Please choose', 'A property appraisal', 'First home', 'Buying', 'Selling', 'A private viewing', 'Something else']);
      await expect(page.locator('#interest option[value="first-home"]')).toHaveCount(1);
      const details = page.locator('.contact-details');
      await expect(details).toContainText('no-obligation appraisal');
      await expect(details).toContainText('not a registered valuation');
      await expect(details).toContainText('Buying your first home?');
      await expect(details).toContainText('not yet connected to a live inbox');
    });

    test(`${f}: submitting makes no network request and shows the not-connected message`, async ({ page }) => {
      const external = [];
      page.on('request', (r) => {
        const u = new URL(r.url());
        if (u.hostname !== '127.0.0.1' || r.method() !== 'GET') external.push(r.method() + ' ' + r.url());
      });
      await page.goto('/' + f);
      await page.fill('#name', 'Test Person');
      await page.fill('#email', 'test@example.com');
      await page.selectOption('#interest', 'first-home');
      await page.fill('#message', 'Test only, not sent.');
      await page.check('input[name="privacy"]');
      await page.click('form[data-contact-form] button[type="submit"]');
      await expect(page.locator('[data-form-status]')).toContainText('not connected yet');
      expect(external).toEqual([]);
    });
  }

  test('buying and selling preselect the matching interest', async ({ page }) => {
    await page.goto('/buying.html');
    await expect(page.locator('#interest')).toHaveValue('first-home');
    await page.goto('/selling.html');
    await expect(page.locator('#interest')).toHaveValue('appraisal');
  });
});

test.describe('layout and motion', () => {
  for (const f of PAGES) {
    for (const [w, h] of [[390, 844], [1440, 900]]) {
      test(`${f} @${w}: no horizontal overflow`, async ({ browser }) => {
        const ctx = await browser.newContext({ viewport: { width: w, height: h } });
        const p = await ctx.newPage();
        await p.goto('/' + f);
        const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over).toBeLessThanOrEqual(0);
        await ctx.close();
      });
    }
  }

  for (const f of ['index.html', 'buying.html', 'selling.html']) {
    test(`${f}: prefers-reduced-motion shows all content without animation`, async ({ browser }) => {
      const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } });
      const p = await ctx.newPage();
      await p.goto('/' + f);
      await p.waitForTimeout(300);
      const hidden = await p.evaluate(() =>
        [...document.querySelectorAll('[data-reveal]')].filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length);
      expect(hidden).toBe(0);
      await ctx.close();
    });
  }
});

test.describe('axe: no WCAG A/AA violations', () => {
  for (const f of PAGES) {
    for (const [w, h] of [[1440, 900], [390, 844]]) {
      test(`${f} @${w}`, async ({ browser }) => {
        const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: w, height: h } });
        const p = await ctx.newPage();
        await p.goto('/' + f);
        await p.waitForTimeout(400);
        const results = await new AxeBuilder({ page: p })
          // .footer-word is the decorative, aria-hidden “Espee” watermark (10% tint by design).
          .exclude('.footer-word')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
        await ctx.close();
      });
    }
  }
});

test.describe('home: walkthrough section removed, About Espee flows into Current listings', () => {
  test('no walkthrough section, video or links to it remain', async ({ page }) => {
    await page.goto('/index.html');
    await expect(page.locator('#walkthrough')).toHaveCount(0);
    await expect(page.locator('main video')).toHaveCount(0);
    await expect(page.locator('details.video-desc')).toHaveCount(0);
    await expect(page.getByText('Read a description of the video')).toHaveCount(0);
    for (const f of ['index.html', 'about.html', 'buying.html', 'selling.html', 'listings.html']) {
      const html = await (await page.request.get('/' + f)).text();
      expect(html, f).not.toContain('#walkthrough');
    }
  });

  for (const [w, h] of [[1440, 900], [390, 844]]) {
    test(`About Espee leads straight into Current listings on one continuous background @${w}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/index.html');
      const ids = await page.locator('main > section').evaluateAll((s) => s.map((e) => e.id));
      expect(ids.indexOf('listings')).toBe(ids.indexOf('about') + 1);
      const m = await page.evaluate(() => {
        const about = document.getElementById('about');
        const listings = document.getElementById('listings');
        const a = about.getBoundingClientRect();
        const l = listings.getBoundingClientRect();
        const pillars = about.querySelector('.pillars').getBoundingClientRect();
        const kicker = listings.querySelector('.kicker').getBoundingClientRect();
        const cs = getComputedStyle(listings);
        return {
          join: l.top - a.bottom,
          aboutBg: getComputedStyle(about).backgroundColor,
          listingsBg: cs.backgroundColor,
          radius: cs.borderTopLeftRadius,
          gap: kicker.top - pillars.bottom,
          pad: parseFloat(getComputedStyle(about).paddingBottom),
        };
      });
      expect(Math.abs(m.join)).toBeLessThanOrEqual(1);
      expect(m.listingsBg).toBe(m.aboutBg);
      expect(parseFloat(m.radius)).toBe(0);
      // One section's worth of breathing room, not a doubled gap
      expect(m.gap).toBeGreaterThan(m.pad * 0.9);
      expect(m.gap).toBeLessThanOrEqual(m.pad * 2 + 1);
      // Sample what is painted across the join: no white band or arch corners
      const painted = await page.evaluate(() => {
        const join = document.getElementById('listings').getBoundingClientRect().top;
        window.scrollTo(0, join + window.scrollY - window.innerHeight / 2);
        const j = document.getElementById('listings').getBoundingClientRect().top;
        const bad = [];
        for (const dy of [-40, -8, 0, 8, 40, 80]) {
          for (const x of [2, 12, window.innerWidth / 2, window.innerWidth - 12, window.innerWidth - 2]) {
            const y = j + dy;
            if (y < 0 || y >= window.innerHeight) continue;
            const el = document.elementsFromPoint(x, y).find((e) => e.matches('section, body, main'));
            const bg = el ? getComputedStyle(el).backgroundColor : 'none';
            if (bg !== 'rgb(233, 240, 249)') bad.push(`${x},${Math.round(y)} ${el && (el.id || el.tagName)} ${bg}`);
          }
        }
        return bad;
      });
      expect(painted).toEqual([]);
    });
  }
});
