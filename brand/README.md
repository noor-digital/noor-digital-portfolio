# Identité visuelle NOOR DIGITAL — logo RAYON

Signature : **« La lumière qui structure »**

## Sources et fichiers servis

| Dossier | Contenu |
|---|---|
| `brand/kit/` | Kit officiel **intact** (SVG, PNG, favicons, guide PDF). Source de vérité, non déployée. |
| `public/brand/` | Ressources servies par le site (voir ci-dessous). |
| `public/favicon.ico`, `public/apple-touch-icon.png` | Favicons officiels « sombre » (emblème sur pastille #171719). |
| `public/og-image.png` | Image de partage 1200×630 (source : `brand/og-image.html`). |

Fichiers de `public/brand/` :

- `noor-digital-horizontal-dark.svg` / `-light.svg` : **dérivés web** des SVG horizontaux officiels. Seuls changements : (1) viewBox resserré sur le dessin (l’original laisse 45 % de vide à droite) ; (2) le texte « NOOR / DIGITAL » est converti en tracés avec la police du kit (DejaVu Sans Bold), pour un rendu identique sur tous les appareils. Couleurs, formes et proportions sont inchangées (écart mesuré : 0,05 % de pixels, lissage de bord).
- `noor-digital-icon-dark.svg` / `-light.svg` : emblème officiel, copie conforme.
- `favicon/` : PNG officiels 16, 32, 48, 192 et 512 px.

## Palette (guide officiel, §2)

| Rôle | Valeur |
|---|---|
| Noir profond (fond, zone calme du logo) | `#171719` |
| Jaune doré (accent unique) | `#F5B900` |
| Blanc cassé (texte, logo) | `#F7F7F5` |

Neutres **dérivés** du noir officiel (surfaces, filets, textes secondaires) : `#1D1D20`, `#242427`, `#2D2D31`, `#27272B`, `#BDBDB9`, `#D5D5D1`, `#8D8D8A`. Tous les jetons sont dans `src/styles/tokens.css` (`--brand-*`, `--charcoal-*`, `--amber`) et dans le bloc `.nh` de `src/styles/home.css` (`--nh-*`) : changer la palette se fait à cet endroit.

## Règles d’usage appliquées

- Le logo est affiché par `src/components/Logo.jsx` (composant `<Logo />` et `<LogoMark />`) à partir des SVG, **jamais** redessiné avec du texte ou du CSS. La largeur découle de la hauteur (ratio 495 : 134), aucune déformation possible.
- Le croissant de l’emblème est formé par un disque `#171719` : le logo « sombre » doit toujours reposer sur du `#171719` exact. L’en-tête, le menu et le pied de page ont donc un fond plein de cette couleur, et le lien du logo porte son propre fond (`.brand-logo`).
- Emblème seul : posé sur une pastille `#171719` (`.brand-mark`), comme les icônes officielles.
- Tailles : 34 px de haut (mobile) à 42 px (bureau) dans l’en-tête, 48–60 px dans le pied de page.
- L’or reste un accent : actions, repères, états actifs. Pas de dégradé décoratif.

## Régénérer les ressources

- Logos web : `python brand/tools/outline_logo.py` (Playwright + fontTools, police DejaVu Sans Bold ; à lancer depuis la racine du dépôt).
- Image de partage : ouvrir `brand/og-image.html` dans Chromium à 1200×630 et capturer.
