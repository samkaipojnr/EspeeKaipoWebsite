# Facts log — Espee Kaipo website

Researched on Thursday 26 November 2026 (Pacific/Auckland, NZDT, UTC+13).  
Rule: only verified facts from the briefed sources go on the site. Anything else is recorded here and either marked as a placeholder or listed as unused/unverified.

## Briefed sources

1. https://harcourts.net/nz/office/te-atatu-south/people/espee-kaipo  
   Plus listing pages and the office contact page under the same Harcourts Te Atatu South site (used to complete listing specs, open-home times, and office address).
2. https://www.linkedin.com/in/espee-kaipo-845031126/
3. https://www.facebook.com/espeerealestate/

## What could not be accessed

| Source | Result | What a logged-in browser pass should collect |
| --- | --- | --- |
| Facebook page `facebook.com/espeerealestate/` | WebFetch timed out. `curl` was redirected to a login wall (HTTP 400 after 302). Web search returned no public snippets. | About text, profile photo, phone/email if shown, current posts, testimonials, listing announcements, Instagram/other links, page name / handle confirmation. |
| LinkedIn profile (full page) | WebFetch returned a public preview only: name, location, headline, truncated About, activity, volunteer roles, languages, and redacted Experience/Education headings. A fuller public snippet was available via WebSearch. `curl` returned HTTP 999 (blocked). | Full About text, complete experience dates and locations, education details, featured testimonials, current contact info, and a usable profile photo (do not hotlink). |
| Cloudhi / Harcourts JSON API (`https://api.cloudhi.io/api/...`) | Root and guessed listing endpoints returned 404. `GET /api/team-members/{id}` returned `401 Authorization Token not found`. Member id on the profile is `bebc2ce3-979b-4983-b4f0-0378cdbd60c2`. | Any official API listing of further sold/current properties, sale prices, and open-home feeds. |
| Sale prices | None of the six sold listings on her Harcourts profile publish a sale price (the JSON `price` field is empty). | Confirmed sold prices Espee is happy to publish, if any. |
| Testimonials (full text) | Not present on the Harcourts profile. LinkedIn activity shows she shared RateMyAgent review *titles* (“Life Saver!”, “Espee is the best!”, “Great Experience and Highly Recommended”) about five years ago, but not the review bodies or attributions. | Permissioned, named testimonials with full wording. |
| Official position title on Harcourts | The profile `<title>` and meta literally read `Espee Kaipo – [position] \| Harcourts Te Atatu South`. | Confirm the title to use (LinkedIn and her Harcourts bio say “Real Estate Consultant”). |
| Personal logo, brand photography, domain, form endpoint, Harcourts logo artwork and brand rules | Not in the briefed sources. | See “Still needed from Espee” at the end. |

## Facts used on the site, with sources

### Identity and role

| Fact | Source |
| --- | --- |
| Name: Espee Kaipo | Harcourts profile; LinkedIn |
| Role used on the site: Real Estate Consultant | Harcourts “About Espee” bio (“Experienced Real Estate Consultant”); LinkedIn headline “Real Estate Consultant at Harcourts Real Estate” |
| Office: Harcourts Te Atatu South | Harcourts profile |
| Agency legal line: Shelter Realty Ltd Licensed under REAA 2008 | Footer of her Harcourts profile page |
| Phone: 027 818 3669 (`tel:+64278183669`) | Harcourts profile (displayed as 0278183669) |
| Email: espee.kaipo@harcourts.co.nz | Harcourts profile (`mailto:`) |
| Official portrait (used locally, not hotlinked): `https://assets.cloudhi.io/system/team-members/c77c1a5c-92bf-4bfe-94f2-247d77f28357.jpg` | Harcourts profile / `og:image`. Copied to `assets/img/espee-portrait.jpg`. This is clearly her own profile photograph. Listing property photos were **not** reused. |
| LinkedIn: https://www.linkedin.com/in/espee-kaipo-845031126/ | Brief, confirmed by fetch |
| Facebook page URL (unverified beyond the URL itself): https://www.facebook.com/espeerealestate/ | Brief; page content not retrieved |

### About (Harcourts bio, paraphrased on the site — not copied verbatim)

From the Harcourts “About Espee” section:

- Experienced real estate consultant with a demonstrated history in the industry; skilled in negotiation, sales and marketing.
- Local knowledge from living and working in West Auckland for more than 30 years.
- Has earned a reputation for integrity, honesty and professionalism (this is the agency’s own wording about her; it is not an independent award or third-party citation, and the site does not treat it as one).
- Speaks English and Filipino, and also works with investors, developers and mortgage brokers.
- Emphasises hard work and listening to clients’ needs.

### About (LinkedIn public profile / public search snippet)

- Location: Auckland, New Zealand.
- About (truncated on fetch; fuller on search snippet): “Experienced Real Estate Consultant with a demonstrated history of working in the real estate industry. Skilled in Negotiation, Sales, and Creative Entrepreneurship. Strong real estate professional and studied overseas and The University of Auckland.”
- Languages: English, Spanish, Tagalog, Visayan — Native or bilingual proficiency. (Harcourts says “English and Filipino”; Tagalog and Visayan are Philippine languages. The site mentions English, Filipino, Spanish, Tagalog and Visayan, with sources as above.)
- Experience (from the public LinkedIn search snippet; dates were redacted in the raw WebFetch):
  - Real Estate Consultant, Harcourts Real Estate — Nov 2020–present.
  - Licensed Real Estate Consultant, Ray White Universal, Auckland — Jan 2020–Nov 2020.
  - Real Estate Consultant, Barfoot & Thompson, Auckland — Nov 2017–Dec 2019.
  - Sales Manager, Shah Homes Limited — Sep 2000–Jun 2005. LinkedIn lists the location as “Henderson, Nevada, United States”. This may be a location typo (Henderson is also a West Auckland suburb). **Not used on the site.**
  - Real Estate Consultant, Harcourts Love Realty, Te Atatu South — Jan 2000–Aug 2000.
  - Real Estate Consultant, Rex Davy Real Estate, Glendene, Auckland — Jul 1997–Jan 2000.
  - Mortgage Broker, Mortgage Eliminator — Jan 1995–Jan 1997.
- Education (public search snippet):
  - University of Auckland — English Language and Literature / Letters, 2010–2013, Auckland.
  - Philippine College of Commerce — Bachelor of Science in Commerce, Accounting, Banking & Finance, Commercial Law, Management, Economics, Stenography/Secretarial; full scholar, 1972–1976.
- Volunteer (WebFetch, recorded here, **not used on the marketing site** pending Espee’s preference):
  - President in Primary, Young Women & Relief Society — The Church of Jesus Christ of Latter-day Saints.
  - Self Reliance Specialist (Mentor) — same organisation, May 2019–present. Description: facilitates self-reliance classes covering finance, work, education, food production/storage, problem solving, perseverance and integrity.
- Follower count on the public preview: 76 followers. Not used on the site.

### Office address and phones (Harcourts office contact page, not her personal profile)

Source: https://harcourts.net/nz/office/te-atatu-south/contact (same Harcourts office as her profile).

| Fact | Notes |
| --- | --- |
| Harcourts Te Atatu South, 288 Te Atatu Road, Te Atatū South 0610, phone 09 834 3055 | Used on the site as the office address. Confirmed by Sam on 2 December 2026 from Espee’s Harcourts email signature banner. The official Harcourts office contact page had previously listed 263 Te Atatu Road. |
| `enquiries.teatatusouth@harcourts.co.nz` | Present in the contact-page HTML; WebFetch’s visible text did not clearly show it. **Not used** — her direct email is sufficient. |
| Harcourts New Lynn, 3103 Great North Road, New Lynn, Mon–Fri 09:00 am–05:00 pm, 09 825 1000, newlynn@harcourts.co.nz | Recorded only. Auction for 2A Newham Place is listed “In Rooms 3101 Great North Road, New Lynn” (note 3101 vs 3103). |
| Harcourts Avondale, 1904 Great North Road, Avondale, 09 820 0024 | Recorded only. |

### Current listings (Harcourts profile + individual listing pages), 26 Nov 2026

Current-listing photographs (and a lead photograph on each home-page sold card) were added on 2 December 2026 from each property’s official listing, at Sam’s request; sources are logged in the Updates section below. Cards still link to the official listing.

**2A Newham Place, Henderson, NZ 0610**  
- Type: House for sale. 4 bedrooms, 2 bathrooms. Profile card also shows 1 garage.  
- Price method: Auction 8 Dec 2026 (unless sold prior).  
- Auction: 8 December 2026, 11:00 AM, In Rooms, 3101 Great North Road, New Lynn. (Listing body also says “AUCTION – 8 DECEMBER, 11AM, at Harcourts Shelter New Lynn office”.)  
- Open homes (NZDT as published on the listing): Saturday 28 November 2026, 1:00 pm–1:30 pm; Sunday 29 November 2026, 1:00 pm–1:30 pm. Calendar payloads confirm the location as 2A Newham Place, Henderson, NZ. These viewing times had passed as of 2 December 2026 and were removed from the live pages.  
- Official URL: https://harcourts.net/nz/office/te-atatu-south/people/espee-kaipo/listing/l43741448-2a-newham-place-henderson-nz-0610  
- Marketing headline on Harcourts (“NO PLAN B! MUST BE SOLD AT AUCTION!”) was **not** reused. Site copy is factual only.  
- Listing body describes four bedrooms, two bathrooms including a master ensuite, and open-plan kitchen, dining and lounge. Not quoted verbatim.

**11/32 Brandon Road, Glen Eden, NZ 0602**  
- Type: Townhouse for sale. 3 bedrooms, 1 bathroom. Profile card third figure appears to be an “open space” icon, not clearly a garage — parking **not stated** on the site.  
- Price guide: Enquiries Over $600,000.  
- No open-home times were found on the listing page.  
- Official URL: https://harcourts.net/nz/office/te-atatu-south/people/espee-kaipo/listing/l42533348-11-32-brandon-road-glen-eden-nz-0602  
- Harcourts headline (“Vacant. Modern. Practical. Ready”) was not reused as a slogan; the listing notes it is two-level, three bedrooms upstairs, family bathroom, downstairs living, modern kitchen. Paraphrased lightly, no invented specs.  
- For rent / leased tabs on her profile: “No properties found”.

### Sold results (verified on her Harcourts profile + listing pages)

Sale prices are **not published** on these pages and are **not shown** on the site. Dates below are the “Sold Date” on each listing page.

| Address | Type | Beds / baths / parking | Sold date | Listing URL |
| --- | --- | --- | --- | --- |
| 37 Winery Way, Henderson, NZ 0610 | Townhouse | 3 bed, 2 bath, 1 garage. Floor area stated as 100 square metres on the listing. | 20 November 2024 | …/l30345671-37-winery-way-henderson-nz-0610 |
| 31 Railway Street, Papakura, NZ 2110 | House | 3 bed, 1 bath, 2 garage | 5 February 2024 | …/l25993207-31-railway-street-papakura-nz-2110 |
| 72B St Georges Road, Avondale, NZ 1026 | Townhouse | 3 bed, 2 bath, 1 garage | 26 January 2024 | …/l25993194-72b-st-georges-road-avondale-nz-1026 |
| 3/11 Reid Road, New Lynn, Auckland | Townhouse | 3 bed, 2 bath, 1 garage | 18 May 2023 | …/ts27747-3-11-reid-road-new-lynn-auckland |
| 3/5 Keeling Road, Henderson, Auckland 0612 | Unit | 2 bed, 1 bath, 1 carport | 17 May 2023 | …/ts230422-3-5-keeling-road-henderson-auckland-0612 |
| 1 Rata Street, Waiuku, Auckland 2123 | House | 3 bed, 1 bath, 1 carport (JSON). Profile also shows a garage/open-space icon — parking shown on the site as 1 carport only. | 8 August 2022 | …/ts220703-1-rata-street-waiuku-auckland-2123 |

“View more” on the profile links to the general office listings page, not a complete personal sold history. These six are what the profile itself lists.

### Testimonials

No verified testimonial text is used. The testimonials section is an honest placeholder.

## Facts found elsewhere — not used on the site

These came from pages that were **not** in the brief. Recorded so they can be confirmed later. **Do not treat them as verified for publication.**

- realestate.co.nz agent profile (https://www.realestate.co.nz/agent/676103/espee-kaipo): office line “Shelter Realty Ltd (Licensed: REAA 2008) – Harcourts, Te Atatu South”; address given as **288 Te Atatu Road, auckland** (then in conflict with **263 Te Atatu Road** on the official Harcourts contact page; Sam confirmed 288 Te Atatu Road, Te Atatu South 0610 on 2 December 2026 from Espee’s email signature banner). Extra current listings not on her Harcourts profile as of this research: Lot 56/148 McLeod Road, Te Atatu South ($729,000, 2-bed townhouse); Lot 48/250 Great North Road, Henderson ($989,000, 3 bed 2 bath townhouse); Lot 14/250 Great North Road, Henderson ($1,049,000, 3 bed 2 bath); Lot 12/250 Great North Road, Henderson ($1,069,000 townhouse); Lot 4/250 Great North Road, Henderson ($879,000, 2 bed 2 bath). Also lists 11/32 Brandon Road and 2A Newham Place (matches Harcourts).
- OneRoof (https://www.oneroof.co.nz/agent/espee-kaipo-98562): “Sales Consultant”; “16 Total sold properties” over the last 12 months (average sale price not visible in the snippet). **Not used** — third-party statistic, not from the briefed sources, and no average was even displayed.
- homes.co.nz profile: a longer bio (commerce/finance/business-law background; “clients for life”; first-home and portfolio buyers; invitation to “pop in for a cuppa”). **Not used**, because it is not from the three briefed sources.
- Trade Me agent profile snippets: “Reviews & Testimonials (13)” and truncated RateMyAgent quotes, some with addresses and prices. **Not used** — incomplete text, not from the briefed sources, and not permission-checked.
- An unofficial directory mentioned https://www.espeekaipo.co.nz/. A `curl` to that host did not complete in this environment (no HTTP response). **Not used as a live domain.**
- Search indexers stated “22 years and 9 months” or “26 years” of experience. These are calculated figures, not a first-party claim. **Not used.**

## Media used on the site

- Walkthrough reels from `/workspace/video/real-estate-walkthrough-1/`: `real-estate-walkthrough-1_v2.mp4` (1080×1920, 30 fps, 38.80 s, no audio, H.264 High, ~9.0 Mbps) and `real-estate-walkthrough-1_v2_placeholders.mp4` (same duration/size, placeholder typography `[Address]` / `[Price guide]`). Compressed copies are in `assets/video/`. Poster is a still from v2 (not the v2 contact-sheet image). The reel is presented as a property walkthrough, **not** labelled as a named current listing — the address is not verified in the briefed sources.
- Hero still: frame from the same v2 reel (porch).
- Official Harcourts profile portrait, local copy, as noted above. Kept on file as `assets/img/espee-portrait.jpg` / `.webp`, but no longer shown on the pages. The home-page About section now uses the same white-background circular portrait as the About page.
- About-page portrait, script wordmark and two Reader’s Digest award badges: extracted from Espee’s Harcourts email signature banner, supplied by Sam on 2 December 2026 (see Updates below). Web-optimised copies live in `assets/img/`.

## Still needed from Espee

- Approved personal or Harcourts-compliant logo / wordmark, and Harcourts brand rules for using the Harcourts name and marks. A blue script “Espee” signature from her Harcourts email (supplied 2 December 2026) is in use as a provisional wordmark, pending that approval.
- Additional or preferred photographs (lifestyle, office, or any listing photographs she would rather use in place of the official listing images now on the site).
- Confirmation of official job title (Harcourts profile still says `[position]`).
- Any further current listings (including the Great North Road / McLeod Road lots if they are hers), open-home times for Brandon Road, and any sold results or sale prices she wants published.
- Permissioned testimonials (full text, names, and whether a suburb may be mentioned).
- Preferred domain and whether espeekaipo.co.nz should be used.
- Form endpoint (or CRM) for the appraisal / contact form.
- Social profiles beyond LinkedIn and the Facebook URL (Instagram, TikTok, etc.), and a logged-in check of the Facebook page.
- Whether her church volunteer roles or the Shah Homes / “Henderson, Nevada” LinkedIn entry should appear anywhere.
- Whether the official Harcourts profile portrait (still held as `assets/img/espee-portrait.jpg`) should be used again. The Home and About pages now use the white-background portrait from the email signature.


## Updates — Thursday 26 November 2026, evening (NZDT)

### Instagram (verified)

https://www.instagram.com/espeekaipo/ appears as Espee’s Instagram link on her official Harcourts profile page (title=“Instagram”, `fab fa-instagram`). Used in the site header, footer, About and contact sections. The office Instagram https://www.instagram.com/harcourts_shelterealty (and office Facebook, YouTube and LinkedIn) are on the same Harcourts page as Shelter Realty channels, not as her personal profiles, and are not presented as hers.

### realestate.co.nz listings (authorised additional source)

Fetched 26 November 2026 at 7:57 pm NZDT (Pacific/Auckland) from https://www.realestate.co.nz/agent/676103/espee-kaipo

- HTTP 200, public HTML (360,495 bytes). Not blocked. Listing fields also read from the page’s Next.js `self.__next_f` payload and from visible tile headings.
- JSON-LD on that page: LocalBusiness, name Espee Kaipo, telephone 027 818 3669, member “Harcourts - Te Atatu South”, address in tiles “288 Te Atatu Road, auckland”.
- Six active listings (no seventh on the agent page at this fetch). An earlier web-search snippet had also mentioned Lot 4/250 Great North Road at $879,000; that address was **not** in the six listings on the page at 7:57 pm and is not published on the Listings page.

| Address | Type | Headline (as published) | Price / method (visible tile) | Beds / baths / parking | Floor / land | Open homes | URL | Listing no. | First published (feed) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2A Newham Place, Henderson | House | NO PLAN B! MUST BE SOLD AT AUCTION! | Auction. Auction 8 Dec 2026, 11:00 AM NZDT (+13:00), in rooms 3101 Great North Road, New Lynn | 4 / 2 / 1 garage (`parkingGarageCount`: 1) | 140 m² floor, 370 m² land | Sat 28 Nov 2026 1:00–1:30 pm; Sun 29 Nov 2026 1:00–1:30 pm NZDT | https://www.realestate.co.nz/43177342/residential/sale/2a-newham-place-henderson | TS29237 | 20 Nov 2026 |
| 11/32 Brandon Road, Glen Eden | Townhouse | Vacant. Modern. Practical. Ready | Enquiries Over $600,000 | 3 / 1 / 1 “other” parking (`parkingOtherCount`: 1; not a garage) | 86 m² floor; land not in the agent-profile data | None published (`openHomes`: []) | https://www.realestate.co.nz/43130136/residential/sale/11-32-brandon-road-glen-eden | TS28998 | 17 Sep 2026 |
| Lot 56/148 McLeod Road, Te Atatu South | Townhouse | First Home Buyers to Savvy Investors | $729,000 (fixed price). The feed stored `$$729,000`; the visible tile is `$729,000` | 2 / 1 / 1 other parking | 84 m² floor, 107 m² land | None published | https://www.realestate.co.nz/42368687/residential/sale/lot-56-148-mcleod-road-te-atatu-south | NE230206 | 24 May 2023 |
| Lot 48/250 Great North Road, Henderson | Townhouse | First Home Buyers to Savvy Investors | $989,000 | 3 / 2 / parking counts all zero in the feed | 97 m² floor, 74 m² land | None published | https://www.realestate.co.nz/42306334/residential/sale/lot-48-250-great-north-road-henderson | NE230123 | 31 Jan 2023 |
| Lot 14/250 Great North Road, Henderson | Townhouse | First Home Buyers to Savvy Investors | $1,049,000 | 3 / 2 / 1 other parking | **25 m² floor** as published in the feed (unusually small for a 3-bed townhouse — flag for confirmation), 58 m² land | None published | https://www.realestate.co.nz/42306333/residential/sale/lot-14-250-great-north-road-henderson | NE230122 | 31 Jan 2023 |
| Lot 12/250 Great North Road, Henderson | Townhouse | First Home Buyers to Savvy Investors | $1,069,000 | 3 / 2 / 1 other parking | Floor and land area both `null` in the feed | None published | https://www.realestate.co.nz/42306327/residential/sale/lot-12-250-great-north-road-henderson | NE230121 | 31 Jan 2023 |

The first two listings also appear on Espee’s Harcourts profile. The McLeod Road and Great North Road lots do not appear on that Harcourts “For Sale” list (checked the same day). All six are shown on listings.html because Sam asked for every active listing on the realestate.co.nz agent page. Listing photographs from those official pages were added on 2 December 2026 (see Updates below).

Newham rates figure $3,269.95 per annum exists in the feed; not shown on the cards unless needed later.

### Colour

Harcourts official CSS (`https://resources.cloudhi.io/int/css/styles.min.css`, also reflected in page CSS and the profile HTML) uses:

- Navy `--bs-navy` / `--bs-body-color`: **#001F49** (also body text colour; 16.25:1 on white, WCAG AAA)
- Brand cyan `--bs-brand-color` / `--bs-cyan`: **#00ADEF** (2.55:1 on white — **fails AA as text**; used only as a decorative accent. 6.36:1 on navy, which is AA for text on dark bands)
- White body background
- Dark cyan **#00688F** also appears in that stylesheet and is 6.22:1 on white (AA) — used for in-body links
- Pale fills used for soft bands: #F4F8FD, #E9F0F9, #DFF7FF

The site uses white backgrounds, navy text and navy dark sections, with cyan as an accent only. The Harcourts **logo is not used**. Brand-rule approval (and any required logo artwork) remains an item Espee / Harcourts must supply.

### Social links used on the site

All used in the header, mobile menu, footer, About page and contact sections, with accessible names:

- Facebook: https://www.facebook.com/espeerealestate/ (brief; also linked from her Harcourts profile). Page body still not retrieved (login wall).
- LinkedIn: https://www.linkedin.com/in/espee-kaipo-845031126/
- Instagram: https://www.instagram.com/espeekaipo/ (Harcourts profile)
- Harcourts profile: https://harcourts.net/nz/office/te-atatu-south/people/espee-kaipo
- realestate.co.nz profile: https://www.realestate.co.nz/agent/676103/espee-kaipo

No personal TikTok or X/Twitter profile was found on the briefed pages.


## Updates — Wednesday 2 December 2026 (NZDT, Pacific/Auckland)

### Brand assets from Espee’s Harcourts email signature

On 2 December 2026 Sam supplied Espee’s Harcourts email signature banner (saved as `assets/brand/source/signature-banner.png`, 1026×320). These assets were extracted from that banner and used on the site:

- The blue script “Espee” signature (`assets/brand/espee-script.svg`, fill #00ABEB). Used as the header wordmark on every page and as the home-page hero name, with “Kaipo” set in the site display font (Bodoni Moda) beneath it, so the full name stays readable. The signature itself only writes “Espee”.
- A white-background portrait, used as a circular headshot (`assets/img/espee-avatar-circle.webp` / `.png`) on the home-page About section and on the About page, so it blends with the light section backgrounds. The face is a little soft because it was small in the banner; it is intended for profile-picture size, not large crops.
- Two Reader’s Digest award badges, used small (about 90–110 px tall) in a Recognition strip on the About page, from the legible Lanczos-resized masters (not the sharper Real-ESRGAN versions, whose small lettering was unreliable):
  - Winner Trusted Brand, Real Estate Agencies (years 2013–2021 are visible on the badge)
  - Quality Service Award, Real Estate Sales
- These badges appear on her Harcourts email signature and relate to the Harcourts brand / office (Real Estate Agencies and Real Estate Sales categories). They are **not** described on the site as personal awards. Official high-resolution artwork from Reader’s Digest or Harcourts marketing was not supplied; the badge text has the limits of ~90 px-tall source art.

### Office address confirmed as 288 Te Atatu Road

On 2 December 2026 Sam confirmed the office address as **288 Te Atatu Road, Te Atatu South 0610**, taken from Espee’s Harcourts email signature banner (supplied the same day). The site (JSON-LD, contact blocks, footers, and About details) now uses 288 and no longer flags the street number as unconfirmed. The official Harcourts office contact page had earlier listed 263 Te Atatu Road; that conflict is closed for publication.

### Home About portrait

On 2 December 2026 Sam asked for the home-page About photograph (the official Harcourts portrait on a black background, in a square frame) to be replaced with the updated white-background portrait. The home section now uses the same circular headshot as the About page (`assets/img/espee-avatar-circle.webp` / `.png`).

### Listing photographs

On 2 December 2026 Sam asked for each listing’s own photographs to be shown on the Listings page (and on the home-page listing cards). These are Espee’s listings; the photographs were taken from each property’s official public listing page the same day, and a credit line is used on the site: “Photos: listing images via realestate.co.nz / Harcourts.”

Local copies live in `assets/img/listings/<slug>/` as WebP plus JPEG, resized to a maximum width of 1200 px (not upscaled). Listings.html shows a lead image and a keyboard-accessible thumbnail gallery (with a dialog for a larger view) for each of the six current listings. The home page shows the lead image only, because those cards are whole-card links.

**Current listings (realestate.co.nz), six photographs each.** Image files were downloaded only from that listing’s own media path (`media.realestate.co.nz/listings/<id>/…`). Related or recommended listings on the same HTML page were ignored.

Lots 12, 14 and 48 at 250 Great North Road, Henderson are units in the same development. Their official listing pages each include some of the same development marketing renders and elevation drawings (the same picture sometimes appears under more than one listing). For those three lots, the lead image is that listing’s own `og:image`, unique photographs from that listing are preferred next, and any remaining slots are filled from other photographs published on that same listing page. Each file was still fetched from that listing’s own media path. Several of these images are artist’s impressions or plans, as published.


**2A Newham Place, Henderson** — listing 43177342. Page: https://www.realestate.co.nz/43177342/residential/sale/2a-newham-place-henderson

- `assets/img/listings/2a-newham-place-henderson/01.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43177342/835347e786f09802c0d5aa209d1ce81e.jpg
- `assets/img/listings/2a-newham-place-henderson/02.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43177342/c563e153936b6678e3466e3db7cadb4a.jpg
- `assets/img/listings/2a-newham-place-henderson/03.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43177342/79356a37072d1823129975111e612554.jpg
- `assets/img/listings/2a-newham-place-henderson/04.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43177342/3f12b7a4a8a266179644118d67712b44.jpg
- `assets/img/listings/2a-newham-place-henderson/05.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43177342/2138df254163b2df93b3ba55e73f1406.jpg
- `assets/img/listings/2a-newham-place-henderson/06.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43177342/39eaca98f53a0805d61a77418186d736.jpg

**11/32 Brandon Road, Glen Eden** — listing 43130136. Page: https://www.realestate.co.nz/43130136/residential/sale/11-32-brandon-road-glen-eden

- `assets/img/listings/11-32-brandon-road-glen-eden/01.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43130136/973fd6adf6eb14ce9df3c10575b4e445.jpg
- `assets/img/listings/11-32-brandon-road-glen-eden/02.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43130136/50b03594434732d6f941977a6554b1b6.jpg
- `assets/img/listings/11-32-brandon-road-glen-eden/03.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43130136/cf2fc13ebcb1f17abcc2f22fbe00537d.jpg
- `assets/img/listings/11-32-brandon-road-glen-eden/04.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43130136/51f4906c0fc6ed57415a8c84c69a8588.jpg
- `assets/img/listings/11-32-brandon-road-glen-eden/05.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43130136/1e3572488c4a0b57c364e73dff57531b.jpg
- `assets/img/listings/11-32-brandon-road-glen-eden/06.jpg` (1200×900). Source: https://media.realestate.co.nz/listings/43130136/61d6bb2250493677d05ccdcca4242527.jpg

**Lot 56/148 McLeod Road, Te Atatu South** — listing 42368687. Page: https://www.realestate.co.nz/42368687/residential/sale/lot-56-148-mcleod-road-te-atatu-south

- `assets/img/listings/lot-56-148-mcleod-road-te-atatu-south/01.jpg` (1200×798). Source: https://media.realestate.co.nz/listings/42368687/2fc8b5f721801569aa6d338af3a23cf5.jpg
- `assets/img/listings/lot-56-148-mcleod-road-te-atatu-south/02.jpg` (1200×798). Source: https://media.realestate.co.nz/listings/42368687/e400c693164b769cdcf6099994d0ec1b.jpg
- `assets/img/listings/lot-56-148-mcleod-road-te-atatu-south/03.jpg` (1200×799). Source: https://media.realestate.co.nz/listings/42368687/4c483d2c02317b5f5d8cd54c880c51ae.jpg
- `assets/img/listings/lot-56-148-mcleod-road-te-atatu-south/04.jpg` (1200×798). Source: https://media.realestate.co.nz/listings/42368687/d6be48e9f52fa1e297e38527415149d0.jpg
- `assets/img/listings/lot-56-148-mcleod-road-te-atatu-south/05.jpg` (1200×798). Source: https://media.realestate.co.nz/listings/42368687/3515b087211d2439ea65c892c1ddd9e8.jpg
- `assets/img/listings/lot-56-148-mcleod-road-te-atatu-south/06.jpg` (1200×798). Source: https://media.realestate.co.nz/listings/42368687/b3853b773f82efccc3c9a2b4fccbd4a9.jpg

**Lot 48/250 Great North Road, Henderson** — listing 42306334. Page: https://www.realestate.co.nz/42306334/residential/sale/lot-48-250-great-north-road-henderson

- `assets/img/listings/lot-48-250-great-north-road-henderson/01.jpg` (893×595). Source: https://media.realestate.co.nz/listings/42306334/db2ae261c8795f736a9c6ca281a97e5e.jpg
- `assets/img/listings/lot-48-250-great-north-road-henderson/02.jpg` (1024×724). Source: https://media.realestate.co.nz/listings/42306334/2e0bddc90a54f564dd351258ed0a0c87.jpg
- `assets/img/listings/lot-48-250-great-north-road-henderson/03.jpg` (640×494). Source: https://media.realestate.co.nz/listings/42306334/5c5be0a33231cebedb26b100723e864c.jpg
- `assets/img/listings/lot-48-250-great-north-road-henderson/04.jpg` (655×480). Source: https://media.realestate.co.nz/listings/42306334/1be337d4f8d69affdcb561001d352a25.jpg
- `assets/img/listings/lot-48-250-great-north-road-henderson/05.jpg` (789×494). Source: https://media.realestate.co.nz/listings/42306334/a2022275bfab0df9e2bab700a9787775.jpg
- `assets/img/listings/lot-48-250-great-north-road-henderson/06.jpg` (648×485). Source: https://media.realestate.co.nz/listings/42306334/fbb0d9789d6626665e46f8b3c8f91b4b.jpg

**Lot 14/250 Great North Road, Henderson** — listing 42306333. Page: https://www.realestate.co.nz/42306333/residential/sale/lot-14-250-great-north-road-henderson

- `assets/img/listings/lot-14-250-great-north-road-henderson/01.jpg` (640×494). Source: https://media.realestate.co.nz/listings/42306333/5c5be0a33231cebedb26b100723e864c.jpg
- `assets/img/listings/lot-14-250-great-north-road-henderson/02.jpg` (902×900). Source: https://media.realestate.co.nz/listings/42306333/b8ad10acfb55b053b3c098c6e406761a.jpg
- `assets/img/listings/lot-14-250-great-north-road-henderson/03.jpg` (1200×800). Source: https://media.realestate.co.nz/listings/42306333/8673f8aeb21de2d07ad4b199eb6da1e3.jpg
- `assets/img/listings/lot-14-250-great-north-road-henderson/04.jpg` (1024×724). Source: https://media.realestate.co.nz/listings/42306333/18253acd79888cc486d4516b1a3c03ad.jpg
- `assets/img/listings/lot-14-250-great-north-road-henderson/05.jpg` (893×595). Source: https://media.realestate.co.nz/listings/42306333/db2ae261c8795f736a9c6ca281a97e5e.jpg
- `assets/img/listings/lot-14-250-great-north-road-henderson/06.jpg` (655×480). Source: https://media.realestate.co.nz/listings/42306333/1be337d4f8d69affdcb561001d352a25.jpg

**Lot 12/250 Great North Road, Henderson** — listing 42306327. Page: https://www.realestate.co.nz/42306327/residential/sale/lot-12-250-great-north-road-henderson

- `assets/img/listings/lot-12-250-great-north-road-henderson/01.jpg` (648×485). Source: https://media.realestate.co.nz/listings/42306327/fbb0d9789d6626665e46f8b3c8f91b4b.jpg
- `assets/img/listings/lot-12-250-great-north-road-henderson/02.jpg` (1200×800). Source: https://media.realestate.co.nz/listings/42306327/1e350b900741013f650520c0958c8d94.jpg
- `assets/img/listings/lot-12-250-great-north-road-henderson/03.jpg` (902×900). Source: https://media.realestate.co.nz/listings/42306327/35e78d5af71c2ec10b363beec51c9b1c.jpg
- `assets/img/listings/lot-12-250-great-north-road-henderson/04.jpg` (1024×724). Source: https://media.realestate.co.nz/listings/42306327/347c31e042fb01970c72e35fe295ed29.jpg
- `assets/img/listings/lot-12-250-great-north-road-henderson/05.jpg` (655×480). Source: https://media.realestate.co.nz/listings/42306327/1be337d4f8d69affdcb561001d352a25.jpg
- `assets/img/listings/lot-12-250-great-north-road-henderson/06.jpg` (640×494). Source: https://media.realestate.co.nz/listings/42306327/5c5be0a33231cebedb26b100723e864c.jpg

**Home-page sold cards (Harcourts), lead photograph only.** Each lead was taken from that sold listing’s own `listings-photos.cloudhi.io/properties/<property-id>/` files on its Harcourts page, not from any other property mentioned on the same page. For 31 Railway Street, Papakura and 72B St Georges Road, Avondale the official `og:image` was a “Sold” marketing graphic that included Espee’s portrait; a clean property photograph from the same listing’s gallery was used instead.


- **37 Winery Way, Henderson** — `assets/img/listings/37-winery-way-henderson/01.jpg` (1200×798). Source: https://listings-photos.cloudhi.io/properties/906888/5d869e54-78a5-4937-adba-a2b8003658df.jpg.
- **31 Railway Street, Papakura** — `assets/img/listings/31-railway-street-papakura/01.jpg` (1200×798). Source: https://listings-photos.cloudhi.io/properties/740885/6dcf0d6c-dac2-4498-8f56-8ad6ac441fbc.jpg. Official listing also had a Sold marketing graphic as the og:image; a clean property photograph from the same listing gallery is used instead.
- **72B St Georges Road, Avondale** — `assets/img/listings/72b-st-georges-road-avondale/01.jpg` (1200×798). Source: https://listings-photos.cloudhi.io/properties/740877/6ace98c2-9522-44b9-a27f-a51ccf608564.jpg. Official listing also had a Sold marketing graphic as the og:image; a clean property photograph from the same listing gallery is used instead.
- **3/11 Reid Road, New Lynn** — `assets/img/listings/3-11-reid-road-new-lynn/01.jpg` (1200×800). Source: https://listings-photos.cloudhi.io/properties/493002/8ae6aabc-d5f5-4baa-b4f0-c346de28b5fc.jpg.
- **3/5 Keeling Road, Henderson** — `assets/img/listings/3-5-keeling-road-henderson/01.jpg` (1200×798). Source: https://listings-photos.cloudhi.io/properties/568239/6c9554b8-087b-47aa-84bf-6ead70a28732.jpg.
- **1 Rata Street, Waiuku** — `assets/img/listings/1-rata-street-waiuku/01.jpg` (1200×800). Source: https://listings-photos.cloudhi.io/properties/356616/cc935108-db40-4b14-b02e-0458f6fbc3e8.jpg.

### Listings page card layout

On 2 December 2026 the current-listings cards were tightened so they match the home-page card rhythm: kicker, photograph, address, a single headline, a short spec row, the price or method once, and then a detail line where it adds something new (for example the auction time and place, or “Fixed price”). Internal research notes were taken off the cards. Where a figure was not published, the card now says “[to confirm]” rather than a long caveat:

- 11/32 Brandon Road: land area [to confirm]. The listing described the parking as “other” parking, not a garage; the card says “1 parking space”.
- Lot 48/250 Great North Road: parking [to confirm] (garage, covered and other counts were all zero in the listing data).
- Lot 14/250 Great North Road: 25 m² floor [to confirm] (that floor area is as published, and still unusually small for a 3-bedroom townhouse).
- Lot 12/250 Great North Road: floor area and land area [to confirm] (both were null in the listing data).
- Parking described as “other” on several townhouse listings is shown as “1 parking space”.

Open-home times that were not published are simply omitted from those cards. First-published dates and whether a listing also appeared on the Harcourts profile remain in this file, not on the card. Each card has a “View full listing” link to the official realestate.co.nz page and a “Book a viewing” link to the About contact form.

### Listing dates (open homes, auctions, deadlines)

Standing rule (Sam, 2 December 2026): whenever a listing date — an open home, auction, deadline or tender close, or anything dated — has already passed, it must be removed from the live pages or clearly marked as passed for the viewer.

On 2 December 2026 the published open homes for 2A Newham Place (Saturday 28 and Sunday 29 November 2026, 1:00–1:30 pm NZDT) were already past and were removed from `index.html` and `listings.html`. There were no matching dates in JSON-LD (those scripts describe the RealEstateAgent only). Sold years on the home page, career dates on About, compile and credit lines, and the copyright year are not listing-event dates and were left as they are. The auction at 11:00 am NZDT on Tuesday 8 December 2026 is still upcoming and remains on the pages, with machine-readable markup so it will be marked as held after that time.

**How to add a dated item**

1. Write the visible date inside `<time datetime="…">` using ISO 8601 with the New Zealand offset, for example `datetime="2026-12-08T11:00:00+13:00"`.
2. On that element, or on a wrapper, set `data-listing-date`, `data-date-kind` (`open-home`, `auction`, `deadline` or `tender`) and `data-expires` to the instant the item should stop looking current. Open homes expire at the **end** of the viewing; auctions, deadlines and tenders expire at their **start** time.
3. For a group of open homes, wrap them in an element with `data-open-homes`. Optional: put the upcoming copy in `[data-date-upcoming]` so the script can hide it and insert the passed label without flattening a larger block (used on the home auction banner and the listings-page Newham card).
4. `js/listing-dates.js` runs on load: it hides past open-home items, and hides the whole `[data-open-homes]` line when none remain; for a past auction or deadline it replaces the upcoming styling with a muted line such as “Auction held 8 Dec 2026, contact Espee for the result”. Without JavaScript, keep the static HTML limited to dates that have not yet passed.

Playwright tests in `tests/listing-dates.spec.mjs` mock the clock before and after the Newham auction at 11:00 am NZDT on 8 December 2026.

### Visitor-facing copy cleanup

On the evening of 2 December 2026 (NZDT) internal, source and research notes were taken off the live pages so a visitor no longer sees build provenance. The facts themselves were not changed; they are recorded here.

**Footer (all pages).** Removed: “Colours follow Harcourts navy (#001F49) and brand cyan (#00ADEF) as published on harcourts.net; the Harcourts logo is not used, pending brand-rule approval.” Also removed the portrait/badge credit “from Espee’s Harcourts email signature, supplied 2 December 2026,” and the longer photo line “Photos: listing images via realestate.co.nz / Harcourts.” The About footer had also said “Listing photographs are placeholders pending approved images,” which was already out of date once official listing photographs were added. The live footer now keeps only: “Shelter Realty Ltd Licensed under REAA 2008.”, “© 2026 Espee Kaipo.”, the short credit “Listing photos: Harcourts.”, and the Privacy link. Colour, logo-approval and portrait-source notes remain in earlier updates in this file.

**Home, current listings.** The intro no longer says the six properties were “listed on Espee’s realestate.co.nz profile (fetched 26 November 2026, NZDT),” that lead photographs came from those official listings, or that “Times below are as published, in New Zealand Daylight Time (Pacific/Auckland).” Those details stand: the six current listings were fetched from that profile on 26 November 2026; photographs are from each official listing; auction times are NZDT. The 11/32 Brandon Road card no longer says “Open-home times were not published on the listing when last checked” — no open-home times were found, so the card simply omits them. The section photo-credit line was dropped because the footer now carries the short credit.

**Home, sold results.** The intro no longer explains that the list is “currently published on Espee’s Harcourts profile,” that sale prices “were not listed on those pages,” or that dates are “the sold dates on each official listing.” That is still the case: the six sold cards are the sold list shown on the Harcourts profile; sale prices were not published there, so the page now has a single placeholder “[Sale prices to confirm.]” instead of repeating “Sale price not published on the official listing” on every card. The closing line no longer repeats that this is the Harcourts-profile list or the long photo credit; “[Further sold results to confirm.]” remains.

**Home, testimonials.** The placeholder “[Testimonials to supply]” and the invitation to get in touch remain. Removed the research wording that verified comments will appear “once Espee has confirmed the wording and names she is happy to publish” and “Nothing has been invented in the meantime.”

**About.** The biography no longer discusses the Harcourts profile job-title field still being “[position]”, or that “Real Estate Consultant” comes from her Harcourts biography and LinkedIn headline — that gap is unchanged and still needed from Espee. Source framing (“Her Harcourts biography describes…”, “Her LinkedIn about text adds…”) was taken off the prose; the facts (experience, skills, clients, creative entrepreneurship, study overseas and at the University of Auckland) are unchanged. The area line no longer names the realestate.co.nz or Harcourts profiles as the source of current and past suburbs. Languages are still English and Filipino, and also Spanish, Tagalog and Visayan, at native or bilingual proficiency (Harcourts biography plus LinkedIn), without citing those sources on the page.

The awards note no longer explains that the Reader’s Digest marks appear on Espee’s Harcourts email signature, in the Real Estate Agencies and Real Estate Sales categories, or that they belong to Reader’s Digest and Harcourts and are not personal awards. The live line is the short accuracy note “Brand awards to Harcourts.” The captions still name each mark and category.

Shah Homes Limited (Sales Manager, September 2000 – June 2005): LinkedIn lists the location as Henderson, Nevada, United States. Henderson is also a West Auckland suburb, so the location remains unconfirmed. The live line is “[Location to confirm.]”

**Listings page.** The hero no longer says the page was compiled from Espee’s realestate.co.nz agent profile at 7:57 pm NZDT on Thursday 26 November 2026, or “Nothing has been invented: if a figure or open-home time was not published, it is marked as such,” or that photographs are from each official listing. That compile time and source still stand (see the 26 November 2026 update). The “Source:” line above the grid was removed; figures that were not published remain marked “[to confirm]” on the cards. Visually hidden figcaptions no longer add “from the official listing” or the long photo credit. Artist’s-impression alt text and gallery labels no longer add “from the Lot 12/14/48 listing”; they still say they are artist’s impressions. The visible photo-credit line above the contact block was dropped in favour of the footer credit.

The contact form still tells visitors it is not yet connected to a live inbox, and “[Privacy policy to supply.]” remains on the consent line.


## Updates — Monday 7 December 2026 (NZDT, Pacific/Auckland): content plan built

Sam approved `CONTENT-PLAN.md` as written (message pt36u). Scope: pages, sections, features and messaging only. No visual or design changes: the new pages reuse the existing `page-hero`, `pillars`, `timeline`, `help-grid`, `placeholder-panel`, form and footer components. Reference sites studied for structure only (no text copied): diego.nz, fionali.co.nz, teammalloy.co.nz.

### What was added or changed

- **Home.** New “Start here” section (`#start`) answering who she is, first-home buyers, and sellers, with links to About, Buying and Selling and a line pointing to the no-obligation appraisal. Hero line now reads “Honest guidance for first-home buyers, and for anyone selling…”. The old Advice block (`#help`) was replaced by “Two ways to begin” (`#buy-sell`): Buying and Selling invitations. The four buyer points that were in Advice moved to the Buying page. Testimonials stay a placeholder.
- **About.** New “Why people talk to her” section linking to Buying and Selling. Biography, timeline, study, volunteer roles and awards are unchanged.
- **New `buying.html`.** Why Espee for first-home buyers; six-step guide to buying in NZ; what to expect; homes to look at (links to Listings); contact form preselected to “First home”.
- **New `selling.html`.** Why list with Espee; no-obligation appraisal (`#appraisal`); how a sale works; methods of sale; preparing your home; results and testimonials placeholder; contact form preselected to “A property appraisal”.
- **Nav (all pages, desktop and mobile).** About, Buying, Selling, Listings, Contact. “Advice” removed; no link points at the old `#help` anchor. The footer gained a “Pages” line (About, Buying, Selling, Listings).
- **Form (Home, About, Buying, Selling).** New “First home” interest option; seller microcopy (no-obligation appraisal, market guide, not a registered valuation) and buyer microcopy (ask anything, no pressure). The “not yet connected to a live inbox” notice and the JS message are unchanged. No real submits.
- **Metadata.** Unique title, description, Open Graph and Twitter tags for the new pages; `sitemap.xml` lists both. `rel=canonical` and `og:url` are left as an HTML comment in the new pages, because the domain is still `[domain]`; add them when the domain is confirmed.

### Source of each statement on the new pages

| Statement | Source |
| --- | --- |
| More than 30 years living and working in West Auckland; negotiation, sales, marketing; listens to clients; works with investors, developers and mortgage brokers | Harcourts bio (already on the site) |
| Languages: English, Filipino, Spanish, Tagalog, Visayan | Harcourts bio and LinkedIn (already on the site) |
| Mortgage Broker, Mortgage Eliminator, January 1995 – January 1997 | LinkedIn (already on About). Used only as past experience. The site says she is a real estate consultant, not a mortgage adviser, and points buyers to a broker for loan advice |
| “Used to speaking with first-home buyers” | Already on the home page; Lot 12/250 Great North Road is marketed as “First Home Buyers to Savvy Investors” in its official listing |
| Buying steps, methods of sale (auction, negotiation, set price, tender, deadline sale), preparing a home | General New Zealand process, written originally. Not claims about Espee’s own service. Each page says so and shows a placeholder for her actual process |
| Appraisal is a market guide, not a registered valuation | General New Zealand practice. No claim about what Espee’s appraisal includes |

### Deliberately not claimed

- That the appraisal is free of charge (only “no-obligation”; the free-of-charge wording is a placeholder to confirm).
- Any focus, specialism, ranking, award, sales figure, price, testimonial, marketing channel, staging, cleaning or repair service, auction support or broker/inspector introductions.
- Any date. The new pages contain no `<time>` elements, so there is nothing to go stale; the listing-date script still handles the Newham Place auction on the Home and Listings pages.

The full list of open placeholders is in `OPEN-PLACEHOLDERS.md`.

### Test notes

`tests/content-pages.spec.mjs` covers nav on every page (desktop and mobile), footer links, no `#help` links, titles/descriptions/OG, sitemap, the Home intro and invitations, the About closing section, Buying and Selling content and honesty guards, the form options, microcopy and no-submit behaviour, overflow at 390 and 1440, reduced motion, and axe (WCAG 2 A/AA). axe excludes only `.footer-word`, the decorative aria-hidden “Espee” watermark in the footer (a 10% tint by design). Lighthouse also flags that watermark’s contrast on every page, which is why the accessibility score is 96–97 rather than 100; it was already so before this change.
