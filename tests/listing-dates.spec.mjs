import { test, expect } from '@playwright/test';

const BEFORE_AUCTION = '2026-12-08T10:59:00+13:00';
const AT_AUCTION = '2026-12-08T11:00:00+13:00';
const HELD = 'Auction held 8 Dec 2026, contact Espee for the result';

async function openAt(page, path, iso) {
  await page.clock.install({ time: new Date(iso) });
  await page.goto(path, { waitUntil: 'domcontentloaded' });
}

test.describe('Newham auction on 8 Dec 2026, 11:00 NZDT', () => {
  for (const path of ['/index.html', '/listings.html']) {
    test(`${path}: still upcoming at 10:59 NZDT`, async ({ page }) => {
      await openAt(page, path, BEFORE_AUCTION);

      await expect(page.getByText(HELD)).toHaveCount(0);
      await expect(page.locator('[data-date-kind="auction"][data-date-status="passed"]')).toHaveCount(0);

      const auctions = page.locator('[data-listing-date][data-date-kind="auction"]');
      await expect(auctions).not.toHaveCount(0);
      await expect(auctions.first()).toBeVisible();
      await expect(page.locator('time[datetime="2026-12-08T11:00:00+13:00"]').first()).toBeVisible();
      await expect(page.getByText(/unless sold prior/i).first()).toBeVisible();
    });

    test(`${path}: marked as held at 11:00 NZDT`, async ({ page }) => {
      await openAt(page, path, AT_AUCTION);

      const held = page.getByText(HELD);
      await expect(held.first()).toBeVisible();
      await expect(page.locator('[data-date-kind="auction"][data-date-status="passed"]').first()).toBeVisible();

      const passed = page.locator('.listing-date-passed').first();
      await expect(passed).toBeVisible();
      await expect(passed).toHaveCSS('font-weight', /^(400|normal)$/);

      // Upcoming auction styling and copy must not remain visible.
      await expect(page.getByText(/unless sold prior/i)).toBeHidden();
      await expect(page.locator('.price[data-date-kind="auction"]')).toHaveCount(0);
      await expect(page.locator('[data-date-upcoming]:visible')).toHaveCount(0);
    });
  }
});

test.describe('Static cleanup as of 2 Dec 2026', () => {
  test('past Newham open homes are not in the static HTML', async ({ page }) => {
    await openAt(page, '/index.html', '2026-12-02T22:00:00+13:00');
    const body = await page.locator('body').innerText();
    expect(body).not.toMatch(/28 November|29 November|28 Nov|29 Nov|Open homes this weekend/i);

    await page.goto('/listings.html', { waitUntil: 'domcontentloaded' });
    const listings = await page.locator('body').innerText();
    expect(listings).not.toMatch(/28 November|29 November|28 Nov|29 Nov/i);
  });
});

test.describe('Open homes', () => {
  test('hides a past open home and the group when none remain', async ({ page }) => {
    await openAt(page, '/listings.html', '2026-12-02T22:00:00+13:00');

    const result = await page.evaluate(() => {
      const group = document.createElement('p');
      group.className = 'note';
      group.setAttribute('data-open-homes', '');
      group.setAttribute('data-testid', 'open-homes-fixture');
      group.innerHTML =
        '<span data-listing-date data-date-kind="open-home" data-expires="2026-11-28T13:30:00+13:00">' +
        '<time datetime="2026-11-28T13:00:00+13:00">Sat 28 Nov, 1:00–1:30 pm NZDT</time></span>' +
        ' &amp; ' +
        '<span data-listing-date data-date-kind="open-home" data-expires="2026-11-29T13:30:00+13:00">' +
        '<time datetime="2026-11-29T13:00:00+13:00">Sun 29 Nov, 1:00–1:30 pm NZDT</time></span>';
      document.body.appendChild(group);
      window.updateListingDates();
      return {
        groupHidden: group.hidden,
        itemsHidden: Array.from(group.querySelectorAll('[data-listing-date]')).map((el) => el.hidden),
      };
    });

    expect(result.itemsHidden).toEqual([true, true]);
    expect(result.groupHidden).toBe(true);
  });

  test('keeps a future open home visible and does not hide the group', async ({ page }) => {
    await openAt(page, '/listings.html', '2026-12-02T22:00:00+13:00');

    const result = await page.evaluate(() => {
      const group = document.createElement('p');
      group.className = 'note';
      group.setAttribute('data-open-homes', '');
      group.innerHTML =
        '<span data-listing-date data-date-kind="open-home" data-expires="2026-11-29T13:30:00+13:00">' +
        '<time datetime="2026-11-29T13:00:00+13:00">Sun 29 Nov</time></span>' +
        ' &amp; ' +
        '<span data-listing-date data-date-kind="open-home" data-expires="2026-12-06T13:30:00+13:00">' +
        '<time datetime="2026-12-06T13:00:00+13:00">Sun 6 Dec, 1:00–1:30 pm NZDT</time></span>';
      document.body.appendChild(group);
      window.updateListingDates();
      const items = group.querySelectorAll('[data-listing-date]');
      return {
        groupHidden: group.hidden,
        firstHidden: items[0].hidden,
        secondHidden: items[1].hidden,
        secondText: items[1].textContent,
      };
    });

    expect(result.firstHidden).toBe(true);
    expect(result.secondHidden).toBe(false);
    expect(result.groupHidden).toBe(false);
    expect(result.secondText).toMatch(/Sun 6 Dec/);
  });
});
