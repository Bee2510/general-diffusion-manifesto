"""Blog builder for The Wholesome Table.

HOW TO ADD A POST
1. Copy any file in blog/posts/ and rename it, e.g. blog/posts/sleep-tips.md
   (the file name becomes the web address: blog/sleep-tips.html).
2. Edit the top section between the --- lines:
     title:    the headline
     summary:  one or two sentences shown on cards and under the title
     category: e.g. Hydration, Digestion, Heart, Sleep, Family
     date:     YYYY-MM-DD (newest posts show first)
     cover:    an image file name inside assets/blog/  (optional)
     cover_alt: a short description of the image
     draft:    yes   (optional — drafts are skipped until you remove this line)
3. Write the post below the second ---. Simple formatting:
     ## Heading          ### Smaller heading
     **bold**            *italic*            [link text](https://...)
     - bullet point      1. numbered point
     > **Tip:** a highlighted box
     ![image description](my-photo.webp)   (put the image in assets/blog/)
4. Run:  python3 blog.py
   It rebuilds blog/index.html, every post page, and the
   "From the blog" section on the homepage (latest 3 posts).
"""
import datetime, html, math, pathlib, re, urllib.parse

ROOT = pathlib.Path(__file__).parent
POSTS = ROOT / "blog" / "posts"
WA = "https://wa.me/2349068002166"
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">')
ICONS = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-link" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></symbol>
</svg>'''
DISCLAIMER = ("These posts share general wellness information for everyday living. They are not medical advice and do not replace "
              "your doctor. If you are pregnant, breastfeeding, on medication or have a health condition, please speak to your "
              "healthcare provider before changing your diet or starting a supplement.")


# ---------------------------------------------------------------- markdown
def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'"([^"\n]+)"', "\u201c\\1\u201d", t)  # curly double quotes
    t = re.sub(r"(\w)'(\w)", "\\1\u2019\\2", t)       # apostrophes: don't -> don’t
    t = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)\)", lambda m: f'<img src="{img_src(m.group(2))}" alt="{m.group(1)}" loading="lazy">', t)
    def link(m):
        ext = ' target="_blank" rel="noopener"' if m.group(2).startswith("http") else ""
        return f'<a href="{m.group(2)}"{ext}>{m.group(1)}</a>'
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?!\*)", r"<em>\1</em>", t)
    return t


def img_src(src):
    return src if src.startswith(("http", "/", "../")) else f"../assets/blog/{src}"


def markdown(md):
    out, blocks = [], re.split(r"\n\s*\n", md.strip())
    for b in blocks:
        lines = b.strip().split("\n")
        first = lines[0]
        if first.startswith("### "):
            out.append(f"<h3>{inline(first[4:])}</h3>")
        elif first.startswith("## "):
            out.append(f"<h2>{inline(first[3:])}</h2>")
        elif all(re.match(r"[-*] ", l) for l in lines):
            out.append("<ul>" + "".join(f"<li>{inline(l[2:])}</li>" for l in lines) + "</ul>")
        elif all(re.match(r"\d+\. ", l) for l in lines):
            items = [re.sub(r"^\d+\. ", "", l) for l in lines]
            out.append("<ol>" + "".join(f"<li>{inline(i)}</li>" for i in items) + "</ol>")
        elif all(l.startswith(">") for l in lines):
            out.append("<blockquote><p>" + inline(" ".join(l.lstrip("> ").strip() for l in lines)) + "</p></blockquote>")
        elif len(lines) == 1 and re.fullmatch(r"!\[[^\]]*\]\([^)]+\)", first):
            alt, src = re.match(r"!\[([^\]]*)\]\(([^)]+)\)", first).groups()
            cap = f"<figcaption>{html.escape(alt)}</figcaption>" if alt else ""
            out.append(f'<figure><img src="{img_src(src)}" alt="{html.escape(alt)}" loading="lazy">{cap}</figure>')
        else:
            out.append(f"<p>{inline(' '.join(l.strip() for l in lines))}</p>")
    return "\n".join(out)


# ---------------------------------------------------------------- posts
def load():
    posts = []
    for f in sorted(POSTS.glob("*.md")):
        raw = f.read_text(encoding="utf-8")
        m = re.match(r"---\s*\n(.*?)\n---\s*\n(.*)", raw, flags=re.S)
        if not m:
            raise SystemExit(f"{f.name}: missing the --- header section")
        meta = {}
        for line in m.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                meta[k.strip().lower()] = v.strip()
        if meta.get("draft", "").lower() in ("yes", "true"):
            continue
        for k in ("title", "summary", "category", "date"):
            if not meta.get(k):
                raise SystemExit(f"{f.name}: please add '{k}:' at the top")
        body = m.group(2)
        words = len(re.findall(r"\w+", body))
        d = datetime.date.fromisoformat(meta["date"])
        posts.append({**meta, "slug": f.stem, "body": body, "date_obj": d,
                      "date_text": f"{d.day} {d.strftime('%B %Y')}", "mins": max(1, math.ceil(words / 220)),
                      "cat_key": re.sub(r"[^a-z0-9]+", "-", meta["category"].lower()).strip("-")})
    posts.sort(key=lambda p: (p["date_obj"], p["slug"]), reverse=True)
    return posts


def cover(p, prefix):
    if not p.get("cover"):
        return f'<div class="im"><img src="{prefix}assets/img/about-logo.webp" alt="" loading="lazy"></div>'
    return f'<div class="im"><img src="{prefix}assets/blog/{p["cover"]}" alt="{html.escape(p.get("cover_alt", ""))}" loading="lazy" decoding="async"></div>'


def card(p, prefix="", link_prefix=""):
    e = html.escape
    return (f'<a class="post rv" href="{link_prefix}{p["slug"]}.html" data-cat="{p["cat_key"]}">{cover(p, prefix)}'
            f'<div class="tx"><span class="tag">{e(p["category"])}</span><h3>{e(p["title"])}</h3><p>{e(p["summary"])}</p>'
            f'<span class="meta">{p["date_text"]} · {p["mins"]} min read</span></div></a>')


# ---------------------------------------------------------------- page shell
def page(title, desc, body, current, extra_head=""):
    e = html.escape
    return f'''<!doctype html>
<html lang="en-NG">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#11301F" />
<title>{e(title)}</title>
<meta name="claude:search" content="Health tips and wellness articles from The Wholesome Table, a small Nigerian wellness business. Warm ivory and deep green editorial blog with large serif headlines, photo cards and readable articles. A food and health blog." />
<meta name="description" content="{e(desc)}" />
<meta property="og:type" content="article" /><meta property="og:title" content="{e(title)}" /><meta property="og:description" content="{e(desc)}" />
<link rel="icon" type="image/png" href="../assets/img/favicon.png" />
{FONTS}
<link rel="stylesheet" href="../assets/blog.css" />
{extra_head}
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
{ICONS}
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="bar">
    <a class="brand" href="../index.html" aria-label="The Wholesome Table with Bola — home"><img src="../assets/img/logo.webp" alt="" width="44" height="44"><span><b>The Wholesome Table</b><small>with Bola</small></span></a>
    <nav class="menu" aria-label="Main">
      <a href="../index.html" data-roll>Home</a>
      <a href="../index.html#learn" data-roll>Learn</a>
      <a href="../index.html#products" data-roll>Products</a>
      <a href="index.html" data-roll{' aria-current="page"' if current == "blog" else ""}>Blog</a>
      <a href="../index.html#about" data-roll>About Bola</a>
    </nav>
    <a class="btn btn-wa" href="{WA}?text=Hello%20Bola%2C%20I%20read%20your%20blog%20and%20I%27d%20like%20to%20ask%20a%20question." target="_blank" rel="noopener" aria-label="Ask Bola on WhatsApp"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>Ask Bola</span></a>
  </div>
  {'<i class="progress" id="progress"></i>' if current == "post" else ""}
</header>
<main id="main">
{body}
</main>
<footer>
  <div class="wrap">
    <div class="fr">
      <div><b>The Wholesome Table with Bola</b><p>Honest wellness guidance for Nigerian homes.</p></div>
      <ul><li><a href="../index.html">Home</a></li><li><a href="index.html">Blog</a></li><li><a href="../index.html#products">Products</a></li>
        <li><a href="{WA}" target="_blank" rel="noopener">WhatsApp: +234 906 800 2166</a></li><li><a href="https://www.instagram.com/wholesometablewithbola" target="_blank" rel="noopener">Instagram</a></li></ul>
    </div>
    <p class="disc"><b>Independent distributor disclosure:</b> The Wholesome Table with Bola is operated by an independent NeoLife distributor and is not an official NeoLife website or account. {DISCLAIMER}</p>
  </div>
</footer>
<script>
{{
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('[data-roll]').forEach(el => {{
    const t = el.textContent.trim();
    const row = c => '<span class="r ' + c + '">' + Array.from(t).map((ch, i) => '<span class="c" style="--i:' + i + '">' + (ch === ' ' ? '&nbsp;' : ch.replace(/&/g, '&amp;').replace(/</g, '&lt;')) + '</span>').join('') + '</span>';
    el.innerHTML = '<span class="sr-only"></span><span class="roll" aria-hidden="true">' + row('r1') + row('r2') + '</span>';
    el.firstChild.textContent = t;
  }});
  const io = 'IntersectionObserver' in window && !RM ? new IntersectionObserver(es => es.forEach(e => {{ if (e.isIntersecting) {{ e.target.classList.add('in'); io.unobserve(e.target); }} }}), {{ rootMargin: '0px 0px -8% 0px' }}) : null;
  $$('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  setTimeout(() => $$('.rv:not(.in)').forEach(el => {{ if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }}), 2000);
  const bar = document.getElementById('progress'), art = document.querySelector('.body');
  if (bar && art) {{
    const upd = () => {{ const r = art.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .4 - r.top) / r.height)); bar.style.transform = 'scaleX(' + p + ')'; }};
    addEventListener('scroll', upd, {{ passive: true }}); upd();
  }}
  const share = document.getElementById('shareWa');
  if (share) share.href = 'https://wa.me/?text=' + encodeURIComponent(document.title.split(' | ')[0] + ' ' + location.href);
  const copy = document.getElementById('copyLink');
  if (copy) copy.addEventListener('click', () => {{
    const done = () => {{ copy.querySelector('.lbl').textContent = 'Link copied'; setTimeout(() => copy.querySelector('.lbl').textContent = 'Copy link', 2200); }};
    (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).then(done, () => {{ copy.querySelector('.lbl').textContent = location.href; }});
  }});
  const cats = $$('.cat'), posts = $$('.grid .post, .feature');
  cats.forEach(c => c.addEventListener('click', () => {{
    cats.forEach(x => x.setAttribute('aria-pressed', x === c));
    posts.forEach(p => p.hidden = !(c.dataset.c === 'all' || p.dataset.cat === c.dataset.c));
    const live = document.getElementById('bcount'); if (live) live.textContent = posts.filter(p => !p.hidden).length + ' posts shown.';
  }}));
}}
</script>
</body>
</html>
'''


def build_post(p, posts):
    e = html.escape
    others = [o for o in posts if o["slug"] != p["slug"]]
    same = [o for o in others if o["cat_key"] == p["cat_key"]]
    more = (same + [o for o in others if o not in same])[:3]
    ask = urllib.parse.quote(f"Hello Bola, I just read \"{p['title']}\" and I have a question.")
    cov = (f'<div class="cover rv"><img src="../assets/blog/{p["cover"]}" alt="{e(p.get("cover_alt", ""))}" fetchpriority="high"></div>'
           if p.get("cover") else "")
    more_html = (f'<section class="more"><div class="wrap"><p class="kicker">Keep reading</p><h2>More from <em>the table</em></h2>'
                 f'<div class="grid">{"".join(card(o, "../") for o in more)}</div></div></section>') if more else ""
    body = f'''<article>
  <div class="ahead"><div class="wrap"><div class="inner">
    <a class="back" href="index.html"><svg aria-hidden="true"><use href="#i-arrow"/></svg>All posts</a>
    <p class="kicker">{e(p["category"])}</p>
    <h1>{e(p["title"])}</h1>
    <p class="sum">{e(p["summary"])}</p>
    <div class="byline"><img src="../assets/img/logo.webp" alt=""><span><b>Bola</b>{p["date_text"]} · {p["mins"]} min read</span></div>
  </div></div></div>
  {cov}
  <div class="body">
{markdown(p["body"])}
  </div>
  <div class="share"><span>Found this useful?</span>
    <a class="btn btn-wa" id="shareWa" href="https://wa.me/" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg>Share on WhatsApp</a>
    <button class="btn btn-line" id="copyLink" type="button"><svg aria-hidden="true"><use href="#i-link"/></svg><span class="lbl">Copy link</span></button>
  </div>
  <aside class="author" aria-label="About the author"><img src="../assets/img/logo.webp" alt="">
    <div><b>Bola</b><p>Abimbola — founder of The Wholesome Table. Environmental Health Science background, and a NeoLife user for over two years before ever selling a product. Questions about this post? Ask me directly.</p>
    <a class="btn btn-wa" href="{WA}?text={ask}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span data-roll>Ask Bola on WhatsApp</span></a></div>
  </aside>
  <p class="note">{DISCLAIMER}</p>
</article>
{more_html}'''
    return page(f'{p["title"]} | The Wholesome Table', p["summary"], body, "post")


def build_index(posts):
    e = html.escape
    cats = []
    for p in posts:
        if (p["cat_key"], p["category"]) not in cats:
            cats.append((p["cat_key"], p["category"]))
    chips = '<button class="cat" type="button" data-c="all" aria-pressed="true">All</button>' + "".join(
        f'<button class="cat" type="button" data-c="{k}" aria-pressed="false">{e(v)}</button>' for k, v in cats)
    if posts:
        f = posts[0]
        feature = (f'<a class="feature rv" href="{f["slug"]}.html" data-cat="{f["cat_key"]}">{cover(f, "../")}<div class="tx">'
                   f'<span class="tag">Latest · {e(f["category"])}</span><h2>{e(f["title"])}</h2><p>{e(f["summary"])}</p>'
                   f'<p class="meta" style="margin-top:18px">{f["date_text"]} · {f["mins"]} min read</p></div></a>')
        grid = "".join(card(p, "../") for p in posts[1:])
    else:
        feature, grid = '<p class="empty">The first post is coming soon.</p>', ""
    body = f'''<section class="bhero"><div class="wrap">
  <p class="kicker">The Wholesome Table blog</p>
  <h1>Knowledge from <em>the table.</em></h1>
  <p class="lede">Practical health tips for Nigerian homes — what to put on the plate, how to move, how to rest, and where a supplement honestly fits. Written by Bola, in plain language.</p>
  <div class="cats" role="group" aria-label="Filter posts by topic">{chips}</div>
  <p class="sr-only" aria-live="polite" id="bcount"></p>
</div></section>
<section class="wrap" aria-label="Posts">
  {feature}
  <div class="grid">{grid}</div>
</section>'''
    return page("Blog — Knowledge from the table | The Wholesome Table", "Practical health tips for Nigerian homes, written by Bola.", body, "blog")


def build_home_section(posts):
    e = html.escape
    cards = "".join(
        f'<a class="bcard rv" href="blog/{p["slug"]}.html"><div class="bim">'
        + (f'<img src="assets/blog/{p["cover"]}" alt="{e(p.get("cover_alt", ""))}" loading="lazy" decoding="async">' if p.get("cover") else "")
        + f'</div><div class="btx"><span class="btag">{e(p["category"])} · {p["mins"]} min read</span><h3>{e(p["title"])}</h3><p>{e(p["summary"])}</p>'
        f'<span class="bread">Read the post <svg aria-hidden="true"><use href="#i-arrow"/></svg></span></div></a>' for p in posts[:3])
    return f'''<!-- BLOG:START -->
<section class="blog-sec" id="blog" aria-labelledby="blog-h">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">From the blog</p><h2 id="blog-h">Health tips, <em>plainly told.</em></h2></div>
      <p class="lede">Short, practical reads from Bola — food, water, movement and rest for busy Nigerian homes. Education first, always.</p>
    </div>
    <div class="bgrid">{cards}</div>
    <div class="ball"><a class="btn btn-line" href="blog/index.html"><span data-roll>Read all posts</span></a></div>
  </div>
</section>
<!-- BLOG:END -->'''


def build():
    posts = load()
    out = ROOT / "blog"
    for old in out.glob("*.html"):
        if old.name != "index.html" and old.stem not in {p["slug"] for p in posts}:
            old.unlink()  # remove pages for posts that were deleted or set to draft
    for p in posts:
        (out / f"{p['slug']}.html").write_text(build_post(p, posts), encoding="utf-8")
    (out / "index.html").write_text(build_index(posts), encoding="utf-8")
    home = ROOT / "index.html"
    s = home.read_text(encoding="utf-8")
    s2, n = re.subn(r"<!-- BLOG:START -->.*?<!-- BLOG:END -->", lambda m: build_home_section(posts), s, flags=re.S)
    if n != 1:
        raise SystemExit("index.html: BLOG markers not found")
    home.write_text(s2, encoding="utf-8")
    print(f"blog: {len(posts)} posts built")


if __name__ == "__main__":
    build()
