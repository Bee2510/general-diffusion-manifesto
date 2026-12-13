"""Product catalogue for The Wholesome Table.

Edit the PRODUCTS list (names, sizes, prices, descriptions), then run:
    python3 catalogue.py
It rewrites the catalogue cards in index.html between the CATALOGUE markers.

Photos are the official NeoLife Nigeria product images (assets/products/<code>.webp),
from NeoLife's Nigeria shop (shopneolife.com, country NG). Descriptions are short
rewrites of NeoLife's own approved product statements.
Price: your selling price as text, or "" to show "Price on WhatsApp".
"""
import html, pathlib, re, urllib.parse

CATS = [
    ("daily", "Daily nutrition"),
    ("heart", "Heart & circulation"),
    ("immune", "Immune & antioxidants"),
    ("digest", "Digestion & fibre"),
    ("bones", "Joints, bones & muscles"),
    ("energy", "Energy & balance"),
    ("him-her", "For women & men"),
    ("kids", "Children"),
    ("home", "Home & garden"),
]

# code, name, size, category, description, price
PRODUCTS = [
    ("2595", "Pro Vitality+", "30 daily sachets", "daily", "Daily whole-food nutrition in one sachet: Tre-en-en, carotenoids, omega-3s, vitamins and minerals. Bola carries hers to work.", "₦61,500 – ₦90,000"),
    ("2556", "Formula IV Plus", "30 or 60 sachets", "daily", "Broad-spectrum vitamins and minerals with extra Tre-en-en grain concentrates, in an iron-free formula.", "60 sachets: ₦52,750"),
    ("2130", "Tre-en-en Grain Concentrates", "60 or 120 capsules", "daily", "Whole-grain concentrates that help your cells use nutrients efficiently, for everyday energy and vitality.", ""),
    ("2520", "Vegan D", "90 tablets", "bones", "Whole-food vitamin D₂ and D₃ for normal immune function and the calcium absorption that keeps bones strong.", ""),
    ("2671", "Omega-3 Plus", "90 capsules", "heart", "All eight omega-3s from pure salmon oil, to support the heart, brain, eyes and flexible joints.", ""),
    ("2857", "Garlic Allium Complex", "60 tablets", "heart", "Garlic phytonutrients to support healthy blood lipid levels and immune responses — without garlic breath.", ""),
    ("2509", "Lipotropic Adjunct", "90 tablets", "heart", "Lipotropic nutrients that help keep fats emulsified in the bloodstream, as part of a heart-health routine.", ""),
    ("2513", "CoQ10", "60 capsules", "heart", "Coenzyme Q10 for cellular energy production and healthy heart function.", ""),
    ("2774", "Vitamin E 200 IU", "60 capsules", "immune", "Fat-soluble antioxidant vitamin E to support the heart, brain and immune function.", ""),
    ("2561", "Wheat Germ Oil", "60 capsules", "immune", "Cold-pressed wheat germ oil, naturally rich in antioxidant vitamin E.", ""),
    ("2503", "PhytoDefence", "30 sachets", "immune", "A daily phytonutrient pack with the power of six servings of fruits and vegetables, including Carotenoid Complex.", ""),
    ("2564", "Carotenoid Complex", "30 or 90 capsules", "immune", "Carotenoids from whole fruits and vegetables to support normal immune function.", ""),
    ("2790", "Flavonoid Complex", "60 tablets", "immune", "Concentrated antioxidant flavonoids from a wide variety of fruits and vegetables.", ""),
    ("2892", "Cruciferous Plus", "60 tablets", "immune", "The phytonutrients of broccoli, cabbage and other cruciferous vegetables in one tablet.", ""),
    ("2788", "Beta Guard", "100 tablets", "immune", "Antioxidants with B vitamins, zinc, chromium and selenium to support the body's natural detox processes.", ""),
    ("2787", "Chelated Zinc", "100 tablets", "immune", "Gentle, well-absorbed zinc for immune function, skin and cellular repair.", ""),
    ("2512", "Chewable All-C", "90 tablets", "immune", "Chewable vitamin C with whole-orange phytonutrients, to support immune function. Children like them too.", "₦29,200"),
    ("2551", "Vitamin C Sustained Release", "100 tablets", "immune", "500 mg of vitamin C per tablet, released slowly over about six hours.", ""),
    ("2782", "Aloe Vera Plus", "1 litre · Orange", "digest", "Bola's all-time favourite. A refreshing aloe drink with a herbal blend to soothe the digestive system.", ""),
    ("2789", "Fibre Tablets (Neo Fibre)", "120 tablets", "digest", "Soluble and insoluble fibre to support regularity and a pleasant feeling of fullness before meals.", ""),
    ("2504", "All Natural Fibre", "510 g powder", "digest", "Fibre powder for drinks and recipes, to support regularity and digestive health.", ""),
    ("2505", "Full Motion", "90 tablets", "bones", "Glucosamine with herbs and minerals to help promote joint comfort and flexibility. Shellfish-derived.", ""),
    ("2722", "Chelated Cal-Mag with D3", "90 tablets", "bones", "Calcium, magnesium and 500 IU vitamin D3 for strong bones and teeth, and nerve and muscle function.", ""),
    ("2723", "Magnesium Complex", "60 tablets", "bones", "Magnesium for energy production, muscle function and bone health.", ""),
    ("2770", "Ami-Tone", "90 tablets", "bones", "Free-form amino acids to support lean muscle tone and an efficient metabolism.", ""),
    ("2541", "Vitamin B Complex", "60 tablets · sustained release", "energy", "B vitamins released steadily through the day to help turn food into energy and support the nervous system.", "₦55,200 – ₦60,720"),
    ("2915", "NeoLifeTea", "15 sticks", "energy", "An energising herbal tea blend for a refreshing, gentle pick-me-up.", ""),
    ("2515", "Botanical Healthy Balance", "60 tablets", "energy", "Cinnamon, turmeric and other botanicals to support normal blood glucose levels, alongside a balanced diet.", "₦31,000 – ₦48,000"),
    ("2896", "Feminine Herbal Complex", "60 tablets", "him-her", "A herbal blend to support women's cyclical needs, comfort and calm.", ""),
    ("2897", "Masculine Herbal Complex", "60 tablets", "him-her", "A herbal blend to support men's vitality and healthy prostate function.", ""),
    ("2893", "Vita Squares", "180 chewable tablets", "kids", "A chewable multivitamin for children: 18 vitamins and minerals plus Tre-en-en, with no artificial colours.", ""),
    ("2894", "Vita Guard", "120 chewable tablets", "kids", "Chewable antioxidants for children with whole-food carotenoids, from natural fruit essences.", ""),
    ("2670N", "Smart 8 Plus", "60 capsules", "kids", "Salmon-oil omega-3s to support brain, eye and nerve development in children, and brain health in adults.", ""),
    ("2021", "LDC Light Duty Cleaner", "1 litre", "home", "A mild, biodegradable, phosphate-free cleaner for dishes, hand washing and kitchen surfaces.", ""),
    ("2016", "Super 10", "1 litre", "home", "Concentrated heavy-duty cleaner for stubborn stains, floors and grease — a little goes a long way.", ""),
    ("2742", "Super Gro", "1 or 5 litres", "home", "A wetting agent that helps water soak into the soil and reduces run-off, for farms and gardens.", ""),
]

WA = "https://wa.me/2349068002166?text="
CAT_NAME = dict(CATS)


def card(code, name, size, cat, desc, price):
    e = html.escape
    msg = f"Hello Bola, I'd like to order {name} ({size}). Please confirm the current price and delivery."
    price_html = (f'<p class="cprice">{e(price)}<small>Guide price · confirmed on WhatsApp</small></p>' if price
                  else '<p class="cprice muted">Price on WhatsApp<small>Today\'s price confirmed before you pay</small></p>')
    return f'''      <article class="pcard" data-cat="{cat}" data-name="{e(name.lower())} {e(CAT_NAME[cat].lower())}">
        <div class="pimgbox"><img src="assets/products/{code}.webp" width="520" height="520" loading="lazy" decoding="async" alt="NeoLife {e(name)}, {e(size)}"></div>
        <div class="pbody">
          <p class="pcat">{e(CAT_NAME[cat])}</p>
          <h3>{e(name)}</h3>
          <p class="psize">{e(size)}</p>
          <p class="pdesc">{e(desc)}</p>
          <div class="pfoot">{price_html}
            <a class="btn btn-wa sm" href="{WA}{urllib.parse.quote(msg)}" target="_blank" rel="noopener" aria-label="Order {e(name)} on WhatsApp"><svg aria-hidden="true"><use href="#i-wa"/></svg><span data-roll>Order</span></a>
          </div>
        </div>
      </article>'''


def build():
    page = pathlib.Path(__file__).with_name("index.html")
    s = page.read_text()
    chips = '\n'.join(f'        <button class="fchip" type="button" data-f="{k}" aria-pressed="false">{html.escape(v)} <i>{sum(p[3]==k for p in PRODUCTS)}</i></button>' for k, v in CATS)
    block = f'''<!-- CATALOGUE:START -->
    <div class="shelf-head">
      <div><p class="kicker">The full shelf</p><h3 class="shelf-title">Every NeoLife product <em>available in Nigeria</em></h3></div>
      <label class="psearch"><span class="sr-only">Search products</span><input id="psearch" type="search" placeholder="Search e.g. vitamin C, joints, children" autocomplete="off"></label>
    </div>
    <div class="filters" role="group" aria-label="Filter products by need">
        <button class="fchip" type="button" data-f="all" aria-pressed="true">All <i>{len(PRODUCTS)}</i></button>
{chips}
    </div>
    <p class="sr-only" aria-live="polite" id="pcount"></p>
    <div class="pgrid" id="pgrid">
{chr(10).join(card(*p) for p in PRODUCTS)}
    </div>
    <p class="pempty" id="pempty" hidden>No product matches that search. <a href="https://wa.me/2349068002166?text=Hello%20Bola%2C%20I%27m%20looking%20for%20a%20specific%20NeoLife%20product." target="_blank" rel="noopener">Ask Bola on WhatsApp</a> — she&rsquo;ll check current stock.</p>
    <div class="pmore"><button class="btn btn-line" id="pmore" type="button"><span data-roll>Show all {len(PRODUCTS)} products</span></button></div>
    <!-- CATALOGUE:END -->'''
    s2, n = re.subn(r"<!-- CATALOGUE:START -->.*?<!-- CATALOGUE:END -->", lambda m: block, s, flags=re.S)
    assert n == 1, "catalogue markers not found"
    page.write_text(s2)
    print(f"catalogue: {len(PRODUCTS)} products written")


if __name__ == "__main__":
    build()
