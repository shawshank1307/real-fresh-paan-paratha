# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + React Three Fiber / Drei / Rapier + GSAP + Lenis + ColorThief

## Users
Local Wentworthville and Western Sydney diners, families, commuters near Wentworthville station, and takeaway/delivery customers looking for fresh hot vegetarian North Indian parathas, street snacks, and chaat between early morning (6:30am) and late night (11:00pm–11:30pm).

## Product Purpose
A client-facing demo concept website for **Real Fresh Paan & Paratha** (`44 Station Street, Wentworthville NSW 2145`) that showcases the shop's signature samosas and buttered tawa parathas, displays the real menu board with confirmed prices, shows genuine kitchen and storefront photographs, and routes visitors straight to phone orders, in-shop visits, catering enquiries, Uber Eats, and DoorDash.

## Positioning
100% Pure Vegetarian street kitchen on Wentworthville's Station Street serving fresh hand-rolled parathas off the tawa, crisp samosas, live pani puri (`भैया थोड़ा और तीखा देना`), and homestyle thalis from 6:30am until late.

## Operating Context
Mobile-first browsing (thumb-reachable ordering and calling on Station St or at home) paired with rich desktop presentation for catering enquiries and menu browsing. Uses genuine shop assets and verified public details only; marks this explicitly as a Demo concept with `noindex`.

## Capabilities and Constraints
- Confirmed address: `44 Station Street, Wentworthville NSW 2145`
- Confirmed phone: `0420 643 258` (`+61 420 643 258`)
- Confirmed hours: Mon–Thu & Sun `06:30 AM – 11:00 PM`; Fri–Sat `06:30 AM – 11:30 PM`
- Confirmed delivery platforms: Uber Eats (`https://www.ubereats.com/au/store/real-fresh-paratha/uQP6mWfcWNWFqn2W5ub0YA`) and DoorDash (`https://www.doordash.com/store/real-fresh-pan-&-parotha-wentworthville-34440529/`)
- Confirmed menu & prices transcribed directly from the shop's menu board photography (`REAL SPECIAL PARATHA`, `EXTRAS`, `ALL TIME FAVOURITE`, `REAL FRESH CHATAKA`, `THALI (COMBO)`, `ANY CURRY BOX`).
- No invented founder backstory, founding year, awards, or star reviews; missing historical dates and unconfirmed drink/falooda/ice-cream prices carry explicit placeholders.
- Strict asset rule: only genuine restaurant photos and cutouts derived from them under `/public/assets/`; zero AI-generated or stock food photography.
- Must respect `prefers-reduced-motion` and step down 3D complexity cleanly on lower-end/mobile devices.

## Brand Commitments
- Official shop name: **Real Fresh Paan & Paratha** (also listed as Real Fresh Paratha on delivery apps / newer menu stickers)
- Authentic brand assets: `/public/assets/logo/real-fresh-logo.png`, `/public/assets/logo/real-fresh-paan-paratha-badge.png`, `/public/assets/dishes/*`, `/public/assets/shop/*`, `/public/assets/hero/*`
- Pinned visual world: warm, busy Indian street kitchen — `#14432A` forest green background, `#F2B233` turmeric-gold headings, `#C8321E` chilli-red order CTAs, `#F6E7C8` warm parchment panels and body ink, `#1D1A17` cast-iron tawa/plate charcoal; one signboard-style display face (`Yatra One`) + one clean humanist body face (`Karla`).

## Evidence on Hand
- Four shop-provided menu & promo photographs (newer laminated menu board, cropped Restaurant Guru menu board, Samosa promo poster, earlier menu sheet)
- Eleven verified shop and dish photographs from the Restaurant Guru Wentworthville listing (cropped cleanly into `/public/assets/dishes/` and `/public/assets/shop/`, excluding all watermarks)
- `ColorThief` palette verification run against the extracted real logo (`#303d28`, `#d4b168`, `#5c221c`, `#d9cdb4`)
- Deliberately excluded: `06_related_real_fresh_paan_juice_menu.jpeg` (belongs to separate `13-15 Station St` listing until confirmed) and `zestapp_cover.jpg` (generic stock cover).

## Product Principles
1. Clarity first — group dishes cleanly so customers spot best sellers and prices in seconds.
2. Authentic proof — let real shop food, tawa parathas, and Station St kitchen photos do all the persuading.
3. Zero deceptive urgency — honest hours, real delivery links, labelled placeholders where facts aren't verified.
4. Tactile delight without blocking — fast hero samosa-to-plate 3D showcase with instant replay and zero intro lock.

## Accessibility & Inclusion
- WCAG 2.2 AA contrast across `#14432A`, `#1D1A17`, `#F6E7C8`, `#F2B233`, and `#C8321E`
- 44px–48px minimum thumb touch targets; sticky bottom mobile Order + Call bar with safe-area padding
- `prefers-reduced-motion` static fallback for 3D physics and scroll animations
- Semantic HTML landmarks, keyboard focus rings, clear alt text, and Devanagari script support
