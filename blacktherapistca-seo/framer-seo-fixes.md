# SEO fixes for blacktherapistca.com, ready to paste into Framer

Character counts are in brackets. Titles stay under 60 characters and descriptions under 160, so Google shouldn't cut them off.

---

## 1. Page titles and descriptions

Set these in Framer under each page's settings, in the SEO section.

### Home `/`
- **Title** (49): `Black Therapist in California | Maya Peters, LCSW`
- **Description** (153): `Online therapy in California with Maya Peters, LCSW, a Black therapist. Culturally responsive care for anxiety, depression and grief. Insurance accepted.`

### Therapy `/therapy`
- **Title** (52): `Online Therapy in California | Black Therapist, LCSW`
- **Description** (152): `Online individual, couples, family and teen therapy across California with Maya Peters, LCSW, a Black therapist in LA. Insurance accepted. Free consult.`

### Life Coaching `/coaching`
- **Title** (54): `Black Life Coach Online | Career & Confidence Coaching`
- **Description** (142): `Online life coaching with Maya Peters for career change, confidence, relationships and life transitions. $150 per session, packages available.`

### Book a session `/book-a-session`
- **Title** (55): `Book a Session | Online Therapy & Coaching, Maya Peters`
- **Description** (153): `Book online therapy in California or life coaching with Maya Peters, LCSW. Free 15-minute consultation. $150 per session; insurance accepted for therapy.`

### Privacy Policy `/privacy-policy`
- **Title** (34): `Privacy Policy | Maya Peters, LCSW`
- **Description** (143): `How Maya Peters, LCSW collects, uses and protects your information on this website, including appointment requests made through SimplePractice.`

### Terms of Use `/terms-of-use`
- **Title** (32): `Terms of Use | Maya Peters, LCSW`
- **Description** (147): `Terms of use for blacktherapistca.com, the website of Maya Peters, LCSW, offering online therapy in California and separate life coaching services.`

> **Terms of Use is broken right now.** Framer sends the page out with an empty body, the homepage's title and no canonical tag, so Google sees a blank copy of the homepage. Republish the site, then open `https://www.blacktherapistca.com/terms-of-use` and use View Source. If you can't find the terms text in the HTML, rebuild the page by duplicating the Privacy Policy page and pasting the terms into it.

---

## 2. Share image and favicon

1. Upload `social-share-1200x630.png` as the site-wide social preview image in Framer's site settings. Use the larger `social-share-2400x1260.png` only if Framer asks for a higher-resolution file.
2. Replace Framer's default favicon with your own icon in the same settings. Even a simple "MP" in the site's dark green on cream works.
3. Republish, then check the preview with LinkedIn's Post Inspector or Facebook's Sharing Debugger. Both also refresh any old cached preview.

---

## 3. Page language

The site's `<html>` tag doesn't say what language it's in. Set the site's language or locale to **English (en)** in Framer's site settings.

---

## 4. Updated structured data (JSON-LD)

This replaces the block the site already has. The changes:
- adds `image` and `knowsAbout` to Maya's details
- adds `image`, `logo` and `sameAs` to the practice
- adds `inLanguage` to the website entry

This version is ready to paste as is:
- the `image` fields use Maya's headshot from the site
- every service shows the $150 price, and the free 15-minute consultation is listed as a $0 service
- there's no `logo` yet: add one when you have a square logo file
- add office hours as `openingHoursSpecification` under the practice only if you publish them on the site

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.blacktherapistca.com/#maya-peters",
      "name": "Maya Peters",
      "honorificSuffix": "LCSW",
      "jobTitle": "Licensed Clinical Social Worker",
      "identifier": "California LCSW #94834",
      "image": "https://framerusercontent.com/images/8Q1elUrVJalYOfa5tqk1Je4EYC8.jpg",
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "University of Southern California"
      },
      "knowsAbout": [
        "Anxiety",
        "Depression",
        "Grief and loss",
        "Trauma",
        "Life transitions",
        "Relationships",
        "Culturally responsive therapy",
        "Cognitive behavioral therapy",
        "Motivational interviewing"
      ],
      "worksFor": {
        "@id": "https://www.blacktherapistca.com/#practice"
      },
      "url": "https://www.blacktherapistca.com/",
      "sameAs": [
        "https://www.psychologytoday.com/us/therapists/maya-peters-los-angeles-ca/1107795",
        "https://www.instagram.com/theblacklifecoach/"
      ],
      "knowsLanguage": "en"
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.blacktherapistca.com/#practice",
      "name": "Maya Peters, LCSW",
      "description": "Online therapy in California with a Black Licensed Clinical Social Worker, plus separate, non-clinical life coaching.",
      "url": "https://www.blacktherapistca.com/",
      "image": "https://framerusercontent.com/images/8Q1elUrVJalYOfa5tqk1Je4EYC8.jpg",
      "telephone": "+1-310-292-6712",
      "priceRange": "$150",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "6080 Center Drive, 6th Floor #311",
        "addressLocality": "Los Angeles",
        "addressRegion": "CA",
        "postalCode": "90045",
        "addressCountry": "US"
      },
      "areaServed": {
        "@type": "State",
        "name": "California"
      },
      "founder": {
        "@id": "https://www.blacktherapistca.com/#maya-peters"
      },
      "sameAs": [
        "https://www.psychologytoday.com/us/therapists/maya-peters-los-angeles-ca/1107795",
        "https://www.instagram.com/theblacklifecoach/"
      ],
      "makesOffer": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Online Individual Therapy",
            "url": "https://www.blacktherapistca.com/therapy",
            "areaServed": "California"
          },
          "price": "150",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Online Couples Therapy",
            "url": "https://www.blacktherapistca.com/therapy",
            "areaServed": "California"
          },
          "price": "150",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Online Family Therapy",
            "url": "https://www.blacktherapistca.com/therapy",
            "areaServed": "California"
          },
          "price": "150",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Online Child & Teen Therapy",
            "url": "https://www.blacktherapistca.com/therapy",
            "areaServed": "California"
          },
          "price": "150",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Online Life Coaching",
            "url": "https://www.blacktherapistca.com/coaching"
          },
          "price": "150",
          "priceCurrency": "USD"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Free 15-minute consultation",
            "url": "https://www.blacktherapistca.com/book-a-session"
          },
          "price": "0",
          "priceCurrency": "USD"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.blacktherapistca.com/#website",
      "url": "https://www.blacktherapistca.com/",
      "name": "Maya Peters, LCSW — Black Therapist in California",
      "inLanguage": "en-US",
      "publisher": {
        "@id": "https://www.blacktherapistca.com/#practice"
      }
    }
  ]
}
</script>
```

After publishing, test the homepage with Google's Rich Results Test and the Schema Markup Validator at validator.schema.org.

---

## 5. Other quick fixes

- **FAQ answers on Home and Coaching.** Change these FAQs to work like the one on `/therapy`, so the answer text is in the page's HTML and not loaded only when someone clicks a question open.
- **404 page.** Add a custom "Page not found" page with links to Therapy, Life Coaching and Book a session.
- **Book a session page.** Add 2–3 sentences on what happens after someone requests a time, plus the "In crisis? Call or text 988" note from the Therapy page.
