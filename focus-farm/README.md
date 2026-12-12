# Focus Farm website (Framer template draft)

A four-page website for **Focus Farm**, a poultry, fish and crop farm in Poka-Epe, Lagos,
with a processing unit and doorstep delivery.

Built with React, Vite, [Motion](https://motion.dev) and [Lenis](https://lenis.darkroom.engineering)
as the design and motion reference for a Framer template.

```bash
npm install
npm run dev      # local preview
npm run build    # static build in dist/
```

## Pages

| Route    | Page      | Sections |
|----------|-----------|----------|
| `/`      | Home      | Opening title sequence, exploded-view hero (five photo plates that separate on scroll), scroll-lit statement, full-bleed parallax band, units image accordion, 3D spiral photo gallery, live / ready-to-cook switch, pinned horizontal product reel, egg crate builder, Christmas countdown, "who we feed" list with cursor-following photos, recognition, product marquee, CTA |
| `/about` | Our story | Full-bleed founder hero, story, founder's vision (scroll-lit quote), four commitments, photo mosaic with liquid ripple, recognition, CTA |
| `/farm`  | The farm  | Photo viewfinder, sticky unit index, one section per unit with a spec card and liquid-ripple photo, how processing works, FAQ, CTA |
| `/order` | Order     | Order form that writes the order into a WhatsApp message, visit card, hours |

## Brand system

- **Idea:** "Farming, in focus." Cinematic and dark: headlines rise out of masks, photos wipe open,
  film grain and a soft vignette sit over everything, and scrolling is smoothed with Lenis.
- **Colours:** background `#0A110D`, surface `#142019`, text `#F3EEE3`, muted `#AEB7AD`,
  accent orange `#EE8A2A` and leaf green `#7CC35A` (both from the Focus Farm logo).
- **Type:** Fraunces Light (headings, italic last word), Manrope (body), DM Mono (labels).
  All are Google Fonts and available in Framer.
- **Logo:** `LogoMark` in `src/components/Chrome.jsx` is redrawn from the farm's logo (orange arc, green check and leaf).

## Content and photos

All copy, contact details, units, products and FAQs are in `src/data/site.js`. Content comes from
the farm's own posts, product labels and the founder's Women in Agrinnovation feature.
Photos are the farm's own, in `public/photos/`, cropped to remove social-media overlays.

To confirm: which phone number takes WhatsApp orders (`brand.whatsapp`), and the opening hours.

## Moving it into Framer

- Rebuild each section as a Framer component, using the colours and fonts above as
  Framer colour and text styles.
- Headline reveal: each word slides up from a mask, y 110% → 0, 1.1s, ease `cubic-bezier(0.76, 0, 0.24, 1)`, 0.07s stagger.
- Soft reveal: opacity 0 → 1, blur 6px → 0, y 28 → 0, 1s, ease `cubic-bezier(0.22, 1, 0.36, 1)`.
- Photo reveal: clip-path inset 18% → 0 with the image scaling 1.3 → 1 over 1.4s.
- The interactive pieces (egg crate builder, countdown, live/ready-to-cook switch,
  order form) can become Framer code components or variants.
