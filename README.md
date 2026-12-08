# CDCPDA — Sample Redesigned Homepage (Connect LLC design preview)

Built 8 Dec 2026 for CDCPDA's website redesign RFP (proposals due Dec 18 2026, budget TBD by proposals; 3rd-party estimate $25,000–$30,000, NOT official).
Live demo: https://c0nn3ct-llc.github.io/cdcpda-redesign-preview/ (GitHub Pages, repo C0nn3ct-LLC/cdcpda-redesign-preview).
Password gate: **McKinney2026** (soft client-side gate; password is in script.js by design — see "Password gate" below).
Mobile-optimized from the start (Lund mobile lessons applied): compact hero + art, Donate button stays visible in the header, single-column stats on phones, full-width stacked hero buttons on small phones, no horizontal overflow. Verified by 390px screenshots before pushing.

## What it is

A single-page static preview of what centraldistrictcpda.org's homepage could look like after a redesign.
It is NOT the full 14+ page rebuild — it is the demo Connect LLC shows CDCPDA's team
(Tatjana Schipper, tschipper@cdcpda.org) to make the case for the full proposal.

## Files

- `index.html` — homepage markup (semantic, accessible)
- `styles.css` — single stylesheet, mobile-first, no framework
- `script.js` — password gate, mobile nav, working on-page search, contact-form preview

## Sections

1. Utility bar — "Preserving Seattle's historic Central District · Established 2019" + McKinney Center address
2. Sticky header — CDCPDA wordmark, nav, working search, Donate button
3. Hero — "Preserving the past. Building the future of the Central District." + stat strip
4. "How can we help?" — audience pathways (rent space, donate, history/alumni, doing business)
5. Mission — the five mission points from CDCPDA's own homepage
6. McKinney Center — three divisions (economic development, cultural preservation, community hub)
7. What we do — five work areas + Rent Space card
8. History — SOIC 1974 / SVI legacy / CDCPDA 2019 / McKinney Center today
9. Doing Business — procurement, public records, board materials, meeting minutes + Donate/Stay involved
10. Contact — McKinney Center address + info@cdcpda.org / Tatjana Schipper + preview contact form
11. Footer — address, email, preview credit line

## RFP requirements demonstrated in the sample

- Findability (the RFP's #1 pain point): audience pathways + a WORKING site search that
  indexes the page's programs and pages; key actions (donate, rent space, newsletter,
  contact) easy to find.
- Correct naming throughout: "The McKinney Center for Community & Economic Development"
  and "Central District Community Preservation & Development Authority (CDCPDA)" spelled
  out on first reference — the RFP flags both as current-site defects.
- Doing Business section: procurement, public records, board materials, meeting minutes —
  the public-authority transparency the RFP requires.
- History & legacy: SOIC/SVI alumni, centennial exhibit, oral histories, timeline.
- WCAG 2.1 AA intent: semantic landmarks, skip link, focus-visible styles, aria labels,
  contrast-checked palette, reduced-motion support.
- Responsive + mobile-first: mobile nav, stacked grids, readable on a phone.
- No vendor lock-in: plain HTML/CSS/JS — any firm can maintain it; the full build would be
  WordPress (CDCPDA's current CMS) so staff can update it themselves.

## Password gate

- The preview is behind a simple password screen: **McKinney2026**.
- It is a soft client-side gate (the password is visible in script.js) — it keeps casual
  visitors out and lets the client in with the emailed password. It is NOT real security
  and must not be used for anything sensitive.
- Once entered, the session remembers it (sessionStorage) so the client isn't asked again
  on the same visit.

## Facts used — all verified from centraldistrictcpda.org or the RFP (8 Dec 2026)

- Full name: Central District Community Preservation & Development Authority (CDCPDA).
- State-chartered public organization; established 2019 by the Washington State Legislature.
- Owns and stewards the McKinney Center for Community & Economic Development at
  2120 S Jackson St, Seattle — a historic community hub originally built during the
  Civil Rights era as the Seattle Opportunities Industrialization Center (SOIC).
- Mission (from CDCPDA's homepage): preserve the rich cultural heritage of the community
  and mitigate the adverse effects of major public works and capital projects on the
  Central District; promote sustainable economic development; provide versatile spaces
  for events, classrooms, offices, and businesses; support local businesses and
  entrepreneurs; foster community engagement and empowerment.
- Work spans community economic development, cultural preservation, tenant stewardship,
  event programming, and public engagement.
- The building has been an integral part of vocational training, employment, and community
  advancement since 1974 (SOIC / Seattle Vocational Institute).
- RFP: website redesign + content audit + usability update; current platform WordPress
  (Elementor + Slider Revolution); proposals due Dec 18 2026; project start Feb 2027;
  target completion May 2027; contact Tatjana Schipper tschipper@cdcpda.org; submit
  single PDF to info@cdcpda.org; budget TBD by proposals.
- RFP asks for: Home, About, McKinney Center, Tenant Directory, Rent Space, Events,
  Media/Gallery, Centennial Exhibit, SOIC/SVI Alumni, Donate, Stay Involved, Contact,
  Board Portal, Meeting Minutes, Doing Business section; newsletter via Constant Contact;
  fundraising via Classy; Google Analytics; WCAG 2.1 AA.
- Vendor requirements: nonprofit/community experience, portfolio, WordPress, WCAG 2.1 AA,
  complete by May 2027, at least two references. Black-owned, women-owned, and/or
  Central District-based vendors strongly encouraged.
- Evaluation: experience/portfolio 30%, approach 25%, cost/value 20%, timeline 15%,
  community rootedness 10%.

## Deliberately NOT invented

- No invented stats, testimonials, awards, tenant names, room rates, or capacities —
  the RFP itself notes there is no tenant directory or rental page with current rates yet.
- No phone number: none is published in the RFP or on the homepage text we read.
  Add it in discovery if CDCPDA provides one.
- No photos: all visuals are CSS/SVG (no copyrighted or stock imagery).
- Brand colours: CDCPDA's exact brand palette was not published in the RFP, so the preview
  uses a deep teal-navy + copper + cream palette that fits a historic Seattle community
  institution. Confirm against CDCPDA's brand guide in discovery and swap the CSS variables.
- Donate button links to centraldistrictcpda.org (verified live homepage); the live
  donation flow runs through CDCPDA's fundraising partners (Classy / Seattle Parks
  Foundation) and stays theirs.
- The contact form is a front-end preview only and says so on the page.

## Before this sample goes to CDCPDA

- Pulkit: review the live link and approve the look + the "Design preview prepared by
  Connect LLC" footer credit line.
- The sample is a homepage only. The formal RFP proposal PDF is still required by
  Dec 18 2026 and needs Pulkit's price + 2 references + portfolio of 2–3 comparable
  projects.
