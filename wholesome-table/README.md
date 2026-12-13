# The Wholesome Table with Bola — website

- `The_Wholesome_Table_Website.html` — the finished site. One self-contained file (images embedded); upload it as-is.
- `src.html` — the editable source. Images are referenced as `{{name}}` placeholders.
- `img/` — optimised WebP images (and the favicon).
- `build.py` — run `python3 build.py` after editing `src.html` or swapping an image to regenerate the finished file.

When the site has a live web address, add `og:image` and `canonical` tags (see the comment in `<head>`).

## Premium version (`premium/`)

A multi-file site: upload the whole `premium/` folder (index.html + assets/) to any static host (Netlify, Vercel, cPanel, GitHub Pages).

Animations: image trail (hero), text roll on hover, scrollytelling (WhatsApp chat in "How to order"),
image sequence on scroll (`assets/seq/`, 36 frames scrubbed on a canvas), Flip layout (routine picker)
and 3D flip product cards. Uses GSAP 3.13 (ScrollTrigger, Flip) and Lenis from public CDNs.
Everything falls back to a static, readable page when "reduce motion" is on or the CDNs fail.

## Blog (`premium/blog/`)

Write each post as a text file in `premium/blog/posts/` (copy an existing one to start).
The instructions are at the top of `premium/blog.py`. After adding or editing a post, run:

    cd premium && python3 blog.py

This rebuilds the blog page (`blog/index.html`), every post page, and the "From the blog"
section on the homepage (latest 3 posts). Put post photos in `premium/assets/blog/`.
Add `draft: yes` to a post's header to hide it until it is ready.
