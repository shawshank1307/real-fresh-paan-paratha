---
name: Real Fresh Paan & Paratha
description: Hand-painted Station Street signboard, cast-iron tawa, and warm cream menu-board system for Wentworthville.
colors:
  forest: "#14432A"
  forest-deep: "#0E311E"
  turmeric: "#F2B233"
  chilli: "#C8321E"
  chilli-hover: "#AE2816"
  cream: "#F6E7C8"
  cream-muted: "#DFCFAF"
  tawa: "#1D1A17"
  tawa-warm: "#27221E"
typography:
  display:
    fontFamily: "Yatra One, Georgia, serif"
    fontSize: "clamp(2.15rem, 5.4vw, 4.35rem)"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Yatra One, Georgia, serif"
    fontSize: "clamp(2rem, 4.4vw, 3.3rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Yatra One, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Karla, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Karla, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-order:
    backgroundColor: "{colors.chilli}"
    textColor: "#FFF8EB"
    rounded: "{rounded.md}"
    padding: "12px 28px"
    height: "48px"
  button-order-hover:
    backgroundColor: "{colors.chilli-hover}"
  button-board:
    backgroundColor: "{colors.tawa}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  tab-active:
    backgroundColor: "{colors.turmeric}"
    textColor: "{colors.tawa}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  tab-idle:
    backgroundColor: "{colors.tawa}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  signboard-panel:
    backgroundColor: "{colors.tawa}"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    padding: "24px"
  cream-panel:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.tawa}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Real Fresh Paan & Paratha

## Overview
**Creative North Star: "The Station Street Signboard"**

This design system draws directly from the painted green shop signboard, steel snack counters, hot cast-iron tawa, and laminated counter menu boards inside **Real Fresh Paan & Paratha** at 44 Station Street, Wentworthville. Rather than imitating a muted cream fine-dining restaurant or a generic neon template, deep leafy green owns the wall, turmeric gold carries hand-lettered headings, matte tawa charcoal frames dishes and boards, and chilli red is held strictly for ordering actions.

Every texture and visual proof element comes from real photography inside the Wentworthville shop, anchored by a physical 3D plate-and-tawa opening where genuine samosa and paratha cutouts land, bounce, steam, and melt butter before giving way to an immediately scannable shop menu board.

**Key Characteristics:**
- Deep forest green ground (`#14432A` / `#0E311E`) paired with matte tawa charcoal (`#1D1A17`) and warm cream menu panels (`#F6E7C8`)
- Single signboard display face (`Yatra One`) supporting both Latin and Devanagari (`भैया थोड़ा और तीखा देना`) paired with humanist `Karla` tabular pricing
- Strict Von Restorff isolation reserving `#C8321E` chilli red exclusively for Order CTAs
- Authentic cropped shop photography and zero AI-generated food imagery, glassmorphism, or decorative emojis

## Colors
Color ratios follow a disciplined 60–30–10 balance grounded in `lokesh/color-thief` swatches verified from the real shop logo and counter.

### Primary & Structural Surfaces
- **Forest Signboard (`#14432A`) & Deep Forest (`#0E311E`)**: Main wall canvas across hero, story timeline, and visit sections; deep forest differentiates the menu board band.
- **Cast-Iron Tawa (`#1D1A17`) & Warm Iron (`#27221E`)**: 3D ceramic plate, skillet surface, dark menu board frames, sticky mobile action dock, and photo captions.
- **Cream Paper (`#F6E7C8`) & Warm Cream Muted (`#DFCFAF`)**: Primary light ink on dark surfaces, secondary body text tinted warmly from cream rather than cold gray, plus extras and catering paper panels.

### Accent & Action
- **Turmeric Butter Gold (`#F2B233`)**: Hand-painted display headings, category board headers, active tabs, and menu price anchors.
- **Chilli Red (`#C8321E`, hover `#AE2816`)**: Exclusively assigned to Order actions (`Order Now`, `Order on Uber Eats`, `Order on DoorDash`) so the eye locates conversion immediately.

**The Single Red Rule.** Never spend `#C8321E` chilli red on badges, decorative borders, status pills, or secondary buttons; keep red strictly bound to ordering actions.

## Typography
**Display / Body Fonts:** `Yatra One` (self-hosted WOFF2, Latin + Devanagari) paired with `Karla` (self-hosted WOFF2 400–700).

### Hierarchy
- **Display** (`400`, `clamp(2.15rem, 5.4vw, 4.35rem)`, `1.03` line-height, `-0.02em` tracking): Hero signboard statement in turmeric gold.
- **Headline** (`400`, `clamp(2rem, 4.4vw, 3.3rem)`, `1.08` line-height, `-0.02em` tracking): Major section headings (`Shop Menu Board`, `Our Story on Station Street`, `Kitchen Glimpses`, `Drop By 44 Station Street`).
- **Title** (`400`, `1.5rem`, `1.12` line-height): Board headers, timeline entries, and panel headings.
- **Body** (`400–600`, `1rem`, `1.55` line-height, `50–56ch` measure): Owner-voiced descriptions, dish notes, and form fields.
- **Label & Pricing** (`700`, `0.75rem–1rem`, `tabular-nums`): Category pills, column headers (`With Raita | With Any Curry`), and dotted-leader menu prices.

**The Honest Ledger Rule.** Menu prices, hours, and phone digits always use `tabular-nums` (`font-variant-numeric: tabular-nums`) beside dotted leaders so multi-column board figures align cleanly down the page.

## Layout
A single `max-w-6xl` (`1152px`) container with `16px` mobile and `24px` desktop horizontal padding paces five distinct sections cleanly:
- **Hero (`#top`)**: Open 12-column split (`lg:col-span-6` copy left, `lg:col-span-6` open 3D plate-and-tawa stage right); stacks 3D plate first on mobile (`235px` height) so the full headline and both CTAs stay above the fold.
- **Shop Menu Board (`#menu`)**: Tabbed category filter bar (`Hick's Law`) above a `5/7` photo-to-ledger signboard layout and a cream Extras strip.
- **Our Story (`#story`)**: Left-aligned scrubbed turmeric progress rail pairing `6/6` milestone notes with Station Street photos.
- **Kitchen Glimpses (`#kitchen`)**: Flush 12-column asymmetric photo wall (`6+3+3`, `6`, `3+3+6`) on desktop stacking cleanly on mobile.
- **Visit & Catering (`#visit`)**: Balanced `6/6` split between the dark Visit/Map panel and cream Catering Enquiry card, closing into a grounded colophon footer.

## Elevation & Depth
Elevation uses flat tonal contrast (`#1D1A17` and `#F6E7C8` over `#14432A` / `#0E311E`) paired with crisp `1px` structural borders (`rgba(242, 178, 51, 0.34)` on dark signboard panels, `rgba(29, 26, 23, 0.22)` on cream paper panels) — zero stacked border-plus-shadow noise, zero glassmorphism, zero backdrop blur cards, zero neon drop-shadows.

## Shapes
Clean shopfront geometry with restrained radii: `4px` on inline tags/inputs, `6px` (`rounded-md`) on interactive buttons, tabs, and embedded dish photos, and `8px` (`rounded-lg`) on signboard panels and photo wall frames.

## Components
- **Order Button (`button-order`)**: Solid `#C8321E` fill (`#FFF8EB` bold label, `48px` minimum height, `6px` radius), shifting to `#AE2816` on hover and ringed with `2px solid #F2B233` on `:focus-visible`.
- **Board / Secondary Action (`button-board`)**: Matte `#1D1A17` ground, `1px` `#F6E7C8/45` hairline, `#F6E7C8` text (`48px` height), highlighting border and text to `#F2B233` on hover.
- **Menu Board Tab (`tab-active` / `tab-idle`)**: `44px` minimum height; active tab uses solid `#F2B233` fill with `#1D1A17` bold ink, idle uses `#1D1A17` with `#F6E7C8/25` border and W3C APG arrow-key navigation.
- **Mobile Sticky Thumb Bar**: Fixed bottom dock (`z-40`, `<640px` only) pairing `48px` `Call 0420 643 258` (`#14432A`) beside `Order Now` (`#C8321E`) with `env(safe-area-inset-bottom)` clearance.
- **3D Samosa & Paratha Plate (`HeroScene3D`)**: One-shot `@react-three/rapier` drop-bounce choreography using genuine alpha cutouts on dimensional relief meshes, rising steam wisps, and melting butter glaze; provides a `44px` `Replay plate` button and a static two-photo fallback when `prefers-reduced-motion: reduce` is set.

## Do's and Don'ts

### Do:
- **Do** keep `#C8321E` chilli red strictly on Order triggers across desktop, mobile dock, and delivery links.
- **Do** source every food and shop photograph exclusively from verified assets under `/public/assets/`.
- **Do** label any unverified historical dates or counter-only drink prices transparently with explicit placeholders.
- **Do** maintain `>=44px` (`48px` on mobile CTAs) touch heights and `2px solid #F2B233` keyboard focus outlines.

### Don't:
- **Don't** place kickers or eyebrows above headings (`h1`, `h2`, `h3`).
- **Don't** use `Inter`, purple gradients, frosted glass cards, glowing blobs, emoji icons, or stock food imagery.
- **Don't** hide content behind endless opacity scroll fade-ins or run distracting infinite looping animations.
- **Don't** simulate fake checkouts, fabricated star ratings, or countdown urgency banners.
