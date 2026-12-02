# Espee Kaipo — website

Static site for Espee Kaipo, Real Estate Consultant at Harcourts Te Atatu South, Auckland.

- Open `index.html` locally, or serve the folder (preferred, so fonts and video load cleanly):
  `python3 -m http.server 8080 --directory /workspace/website/espee-kaipo`
- Design follows the agency house style in `/workspace/website/style-guide-era.md`.
- Facts, sources, and gaps are in `FACTS.md`. Nothing on the page is invented: missing items are marked `[placeholders]`.
- The contact form posts to `[form endpoint]` and, until that is wired, tells the visitor to call or email instead.

Walkthrough videos (v2, compressed) live in `assets/video/`. Screenshots are in `screenshots/` after a capture pass.

Pages: `index.html` (home), `about.html`, `listings.html`.

When you add an open home, auction, deadline or tender close, wrap the visible date in `<time datetime="2026-12-08T11:00:00+13:00">` (ISO 8601 with the New Zealand offset) and put `data-listing-date`, `data-date-kind` (`open-home`, `auction`, `deadline` or `tender`) and `data-expires` on the element or a wrapper. Open homes expire at the end of the viewing; auctions and deadlines expire at their start time. Group open-home items in `[data-open-homes]`. `js/listing-dates.js` hides past open homes (and the whole line if none remain) and rewords a past auction or deadline as a muted “Auction held 8 Dec 2026, contact Espee for the result” style label. Do not leave an already-past date in the static HTML when you next edit the site. Playwright tests for this live in `tests/listing-dates.spec.mjs` — from this folder run `npx playwright test` (Chrome).

