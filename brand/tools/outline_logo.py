"""Dérive les logos horizontaux web depuis les SVG officiels :
 - texte -> tracés (police du kit : DejaVu Sans Bold), positions de glyphes lues dans Chromium (kerning inclus)
 - viewBox resserré sur le dessin. Aucune couleur, forme ni proportion n'est modifiée."""
import re, sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from playwright.sync_api import sync_playwright

KIT = "brand/kit/SVG"
OUT = "public/brand"
font = TTFont("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")
upem = font["head"].unitsPerEm; cmap = font.getBestCmap(); gs = font.getGlyphSet()

def glyph_path(ch, x, y, fs):
    pen = SVGPathPen(gs); gs[cmap[ord(ch)]].draw(pen)
    s = fs / upem
    return f'<path transform="translate({x:.3f} {y}) scale({s:.6f} {-s:.6f})" d="{pen.getCommands()}"/>'

def positions(page, svg_src):
    page.set_content(f'<body style="margin:0">{svg_src}</body>')
    return page.evaluate("""() => [...document.querySelectorAll('text')].map(t => ({
        n: t.getNumberOfChars(), xs: [...Array(t.getNumberOfChars()).keys()].map(i => t.getStartPositionOfChar(i).x)}))""")

def derive(name, viewbox):
    src = open(f"{KIT}/{name}.svg", encoding="utf-8").read()
    texts = re.findall(r'<text ([^>]*)>([^<]*)</text>', src)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); pos = positions(pg, src); b.close()
    out = src
    for (attrs, content), pinfo in zip(texts, pos):
        a = dict(re.findall(r'([\w-]+)="([^"]*)"', attrs))
        fs = float(a["font-size"]); y = float(a["y"]); fill = a["fill"]
        paths = "".join(glyph_path(ch, x, y, fs) for ch, x in zip(content, pinfo["xs"]))
        out = out.replace(f'<text {attrs}>{content}</text>',
                          f'<g fill="{fill}" aria-hidden="true">{paths}</g>')
    out = re.sub(r'viewBox="[^"]*"', f'viewBox="{viewbox}"', out, count=1)
    w, h = [float(v) for v in viewbox.split()[2:]]
    out = out.replace('<svg xmlns="http://www.w3.org/2000/svg"',
                      f'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NOOR DIGITAL" width="{w:g}" height="{h:g}"', 1)
    out = re.sub(r'\n\s*\n', '\n', out)
    return out

HV = "40 46 495 134"   # dessin horizontal : emblème + séparateur + NOOR / DIGITAL
for name in ("noor-digital-horizontal-dark", "noor-digital-horizontal-light"):
    svg = derive(name, HV)
    open(f"{OUT}/{name}.svg", "w", encoding="utf-8").write(svg)
    print(name, len(svg), "octets")
