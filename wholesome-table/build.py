"""Build a single self-contained HTML file: inlines img/* into src.html placeholders like {{hero}}."""
import base64, pathlib, re
here = pathlib.Path(__file__).parent
src = (here / "src.html").read_text()
mime = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg"}
def inline(m):
    name = m.group(1)
    f = next(here.glob(f"img/{name}.*"))
    return f"data:{mime[f.suffix]};base64," + base64.b64encode(f.read_bytes()).decode()
out = re.sub(r"\{\{([\w-]+)\}\}", inline, src)
(here / "The_Wholesome_Table_Website.html").write_text(out)
print(f"wrote The_Wholesome_Table_Website.html ({len(out)//1024} KB)")
