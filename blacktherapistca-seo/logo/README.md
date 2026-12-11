# Logo and favicon for blacktherapistca.com

The logo uses the site's own fonts (DM Serif Display and Manrope) and colours: green `#24483f`, terracotta `#a3533f` and cream `#f7f4ec`. Every SVG has its lettering converted to shapes, so it looks the same everywhere, even where the fonts aren't installed.

| File | Use it for |
|---|---|
| `favicon.ico` (contains 16, 32 and 48 px) / `favicon-32.png` | Framer's site favicon setting |
| `apple-touch-icon-180.png` | Framer's Apple touch icon setting (iPhone home-screen icon) |
| `icon-192.png`, `icon-512.png` | Any other place that asks for an app icon |
| `logo-horizontal.svg` / `.png` | The site header and the footer, on a light background |
| `logo-horizontal-reversed.svg` / `.png` | On the dark green background |
| `logo-square-600.png` | The `logo` field in the structured data, Google Business Profile, Psychology Today, Instagram profile picture |
| `logo-mark.svg` / `.png` | The arch monogram on its own |

In the browser tab and Google results the favicon shows a simplified "MP": bigger letters and no underline, so it stays readable at 16 pixels.

## Add the logo to the structured data
Upload `logo-square-600.png` to Framer and copy its link. In the `ProfessionalService` part of the structured data, add this line next to `"image"`:
`"logo": "PASTE_THE_UPLOADED_LINK_HERE",`
