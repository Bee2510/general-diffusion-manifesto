# Focus Farm website (Framer template draft)

A four-page website for **Focus Farm**, a poultry and fish farm in Ekpe, Lagos:
broilers, layers and eggs, turkey, catfish, and a processing unit with doorstep delivery.

Built with React, Vite and [Motion](https://motion.dev) as the design and motion
reference for a Framer template.

```bash
npm install
npm run dev      # local preview
npm run build    # static build in dist/
```

## Pages

| Route    | Page      | Sections |
|----------|-----------|----------|
| `/`      | Home      | Viewfinder hero, farm pulse counters, ear-tag unit cards, live / ready-to-cook switch, scroll-drawn farm-to-door journey, egg crate builder, festive turkey countdown, WhatsApp-style reviews, "who we feed" accordion, delivery-area marquee, CTA |
| `/about` | Our story | Story + founder portrait, handwritten founder letter, four values, sideways-scrolling timeline, numbers band, CTA |
| `/farm`  | The farm  | Sticky unit index, one section per unit with a "produce label" spec card, processing & delivery steps, FAQ, CTA |
| `/order` | Order     | Order form that writes the order into a WhatsApp message, visit card, opening hours |

## Brand system

- **Idea:** "Farming, in focus." Content comes into focus (blur to sharp) as it appears,
  and camera focus brackets frame the imagery.
- **Colours:** forest `#1E4D2B`, deep forest `#12301B`, ink `#16241B`, cream `#F5EFE2`,
  paper `#FBF8F1`, yolk `#F4B41A`, clay `#B9532E`, pond `#1F5E6E`.
- **Type:** Fraunces (headings), Manrope (body), DM Mono (labels), Caveat (signature).
  All are Google Fonts and available in Framer.

## Editing content

All copy, contact details, units, prices and FAQs are in `src/data/site.js`.
Values marked `SAMPLE` are placeholders: phone and WhatsApp number, email, address,
egg prices, farm-pulse numbers, milestones and the founder story.

## Moving it into Framer

- Rebuild each section as a Framer component, using the colours and fonts above as
  Framer colour and text styles.
- The blur-to-sharp reveal is a Framer **Appear** effect: opacity 0 → 1,
  blur 10px → 0, y 24 → 0, 0.8s, ease `cubic-bezier(0.22, 1, 0.36, 1)`.
- The illustrations in `src/components/Art.jsx` are placeholders for real farm photos.
  Each photo slot is labelled ("Broiler house photo" and so on).
- The interactive pieces (egg crate builder, countdown, live/ready-to-cook switch,
  order form) can become Framer code components or variants.
