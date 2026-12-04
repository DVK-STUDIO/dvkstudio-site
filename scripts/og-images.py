#!/usr/bin/env python3
"""Génère une image de partage (1200x630) par guide, à partir du site construit.

Usage : DVK_PUBLIC_BUILD=1 npm run build && python3 scripts/og-images.py
Écrit public/images/og/<slug>.jpg. Base.astro l'utilise automatiquement si le fichier existe.
Dépendances : Pillow, fontTools, brotli (pip install --break-system-packages pillow fonttools brotli).
"""
import html
import pathlib
import re
import tempfile

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

RACINE = pathlib.Path(__file__).resolve().parent.parent
DIST = RACINE / "dist" / "blog"
SORTIE = RACINE / "public" / "images" / "og"
FOND = RACINE / "public" / "images" / "og-dvk-studio.jpg"
MODULES = RACINE / "node_modules"

CREME, NUIT, BLEU, CUIVRE, GRIS = "#f7f3ec", "#1f2a2e", "#0b4b66", "#b77a3c", "#4a5458"


def police(source: pathlib.Path) -> str:
    f = TTFont(str(source))
    f.flavor = None
    cible = pathlib.Path(tempfile.gettempdir()) / (source.stem + ".ttf")
    f.save(str(cible))
    return str(cible)


FRAUNCES = police(MODULES / "@fontsource/fraunces/files/fraunces-latin-600-normal.woff")
MONTSERRAT = police(MODULES / "@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2")


def lignes(texte, fonte, largeur, dessin):
    mots, courant, sortie = texte.split(), "", []
    for mot in mots:
        essai = (courant + " " + mot).strip()
        if dessin.textlength(essai, font=fonte) <= largeur:
            courant = essai
        else:
            sortie.append(courant)
            courant = mot
    sortie.append(courant)
    return sortie


def texte_propre(fragment):
    return html.unescape(re.sub(r"<[^>]+>", " ", fragment)).replace(" ", " ").strip()


def image(titre, surtitre, cible):
    toile = Image.new("RGB", (1200, 630), CREME)
    # Le Zèbre, recadré depuis l'image de partage du site, à droite.
    fond = Image.open(FOND).convert("RGB").crop((300, 0, 720, 630))
    toile.paste(fond, (780, 0))
    d = ImageDraw.Draw(toile)
    d.rectangle((0, 0, 780, 10), fill=BLEU)
    petit = ImageFont.truetype(MONTSERRAT, 24)
    petit.set_variation_by_axes([650])
    d.text((64, 64), surtitre.upper(), font=petit, fill=CUIVRE)
    taille = 58
    while True:
        grand = ImageFont.truetype(FRAUNCES, taille)
        texte = lignes(titre, grand, 660, d)
        if len(texte) <= 5 or taille <= 40:
            break
        taille -= 4
    y = 112
    for ligne in texte[:6]:
        d.text((64, y), ligne, font=grand, fill=NUIT)
        y += int(taille * 1.18)
    pied = ImageFont.truetype(MONTSERRAT, 22)
    pied.set_variation_by_axes([500])
    d.text((64, 540), "dvkstudio.fr", font=pied, fill=BLEU)
    d.text((64, 572), "Kévin DE VLIEGER · chef de projet travaux hemea", font=pied, fill=GRIS)
    SORTIE.mkdir(parents=True, exist_ok=True)
    toile.save(cible, "JPEG", quality=86, optimize=True, progressive=True)


def main():
    for page in sorted(DIST.glob("*/index.html")):
        contenu = page.read_text(encoding="utf-8")
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", contenu, re.S)
        if not h1 or "déménagé" in contenu[:400]:
            continue
        sur = re.search(r'class="surtitre[^"]*"[^>]*>(.*?)</p>', contenu, re.S)
        surtitre = texte_propre(sur.group(1)) if sur else "Guide · Oise & Somme"
        cible = SORTIE / f"{page.parent.name}.jpg"
        image(texte_propre(h1.group(1)), surtitre, cible)
        print(cible.relative_to(RACINE))


if __name__ == "__main__":
    main()
