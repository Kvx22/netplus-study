"""Bundle the multi-file app into ONE self-contained HTML file.

Inlines CSS + every JS file into index.html so the result has zero external
dependencies — it runs by simply opening it (even via file:// on a phone).
Run:  python build_standalone.py
"""
import re, pathlib

root = pathlib.Path(__file__).parent
html = (root / "index.html").read_text(encoding="utf-8")

# 1) Inline the stylesheet.
css = (root / "css" / "styles.css").read_text(encoding="utf-8")
html = html.replace(
    '<link rel="stylesheet" href="css/styles.css">',
    "<style>\n" + css + "\n</style>",
)

# 2) Drop links that need a web server / external files (manifest, touch icon).
html = re.sub(r'\s*<link rel="manifest"[^>]*>', "", html)
html = re.sub(r'\s*<link rel="apple-touch-icon"[^>]*>', "", html)

# 3) Use an inline emoji favicon instead of the external SVG.
html = re.sub(
    r'<link rel="icon"[^>]*>',
    "<link rel=\"icon\" href=\"data:image/svg+xml,"
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>"
    "<text y='.9em' font-size='90'>\U0001F6F0️</text></svg>\">",
    html,
)

# 4) Inline every script in load order.
scripts = ["data-core", "data-d1", "data-d2", "data-d3", "data-d4", "data-d5",
           "tracker", "app", "pwa"]
for name in scripts:
    js = (root / "js" / f"{name}.js").read_text(encoding="utf-8")
    js = js.replace("</script>", "<\\/script>")  # safety: never close the tag early
    html = html.replace(f'<script src="js/{name}.js"></script>', "<script>\n" + js + "\n</script>")

out = root / "netplus-prep-standalone.html"
out.write_text(html, encoding="utf-8")

leftovers = re.findall(r'(?:src|href)="(?:js/|css/|icons/|manifest)[^"]*"', html)
print(f"wrote {out.name}  ({len(html.encode('utf-8')):,} bytes)")
print("remaining external local refs:", leftovers or "none")
