# Espee Kaipo — website

Static site for Espee Kaipo, Real Estate Consultant at Harcourts Te Atatu South, Auckland.

- Open `index.html` locally, or serve the folder (preferred, so fonts and video load cleanly):
  `python3 -m http.server 8080 --directory /workspace/website/espee-kaipo`
- Design follows the agency house style in `/workspace/website/style-guide-era.md`.
- Facts, sources, and gaps are in `FACTS.md`. Nothing on the page is invented: missing items are marked `[placeholders]`.
- The contact form posts to `[form endpoint]` and, until that is wired, tells the visitor to call or email instead.

Walkthrough videos (v2, compressed) live in `assets/video/`. Screenshots are in `screenshots/` after a capture pass.

Pages: `index.html` (home), `about.html`, `buying.html` (first-home buyers), `selling.html`, `listings.html`. Nav is About, Buying, Selling, Listings, Contact on every page (desktop and mobile); the footer repeats the page links. `CONTENT-PLAN.md` is the approved plan for the Buying and Selling pages, and `OPEN-PLACEHOLDERS.md` lists every `[placeholder]` still waiting on Espee.

When you add an open home, auction, deadline or tender close, wrap the visible date in `<time datetime="2026-12-08T11:00:00+13:00">` (ISO 8601 with the New Zealand offset) and put `data-listing-date`, `data-date-kind` (`open-home`, `auction`, `deadline` or `tender`) and `data-expires` on the element or a wrapper. Open homes expire at the end of the viewing; auctions and deadlines expire at their start time. Group open-home items in `[data-open-homes]`. `js/listing-dates.js` hides past open homes (and the whole line if none remain) and rewords a past auction or deadline as a muted “Auction held 8 Dec 2026, contact Espee for the result” style label. Do not leave an already-past date in the static HTML when you next edit the site. Playwright tests for this live in `tests/listing-dates.spec.mjs` — from this folder run `npx playwright test` (Chrome; set `PORT=8777` to use another local port). `tests/content-pages.spec.mjs` covers the nav, new pages, form microcopy and axe.

Legal pages: `privacy.html`, `terms.html`, `cookies.html` and `refund-policy.html` are linked from the footer on every page, beside a “Website details” block (licensee, licensed agency, office, contact, REA and settled.govt.nz links). They are NZ templates pending review by a lawyer and the agency; their placeholders are listed in `OPEN-PLACEHOLDERS.md`. Every enquiry form has a required, unticked consent checkbox linking to the Privacy Policy and Terms, with accessible inline errors (`js/main.js`). The site sets no cookies and loads nothing from other domains, so there is no cookie banner; add one before adding analytics or ad pixels. `tests/legal-a11y.spec.mjs` covers the legal pages, footer details, consent, keyboard use, image alt text, the privacy footprint and axe on all nine pages at 1440 and 390 px.

Add `<link rel="canonical">` and `og:url` to every page once the domain is confirmed (the new pages carry a comment marking the spot).

