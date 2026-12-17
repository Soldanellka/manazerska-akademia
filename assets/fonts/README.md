# Písma

Písma sú uložené v repozitári zámerne — appka ich nenačítava z Google Fonts,
aby návštevník neodosielal svoju IP adresu tretej strane.

| súbor | písmo | podmnožina | rezy |
|---|---|---|---|
| `inter-latin.woff2` | Inter (variabilné) | latin | 300–700 |
| `inter-latin-ext.woff2` | Inter (variabilné) | latin-ext | 300–700 |
| `playfair-display-latin.woff2` | Playfair Display (variabilné) | latin | 400–800 |
| `playfair-display-latin-ext.woff2` | Playfair Display (variabilné) | latin-ext | 400–800 |

Podmnožina **latin-ext** je nutná pre slovenčinu (ľ ĺ ŕ ô ď ť ň Ľ).
Prehliadač si stiahne len tú podmnožinu, ktorú stránka naozaj potrebuje
(`unicode-range` v `styles.css`).

**Zdroj:** Google Fonts (fonts.google.com), stiahnuté 17. 12. 2026.

**Licencia:** obe písma sú pod **SIL Open Font License 1.1**, ktorá dovoľuje
ich použitie, úpravu aj šírenie spolu so softvérom.
- Inter — Rasmus Andersson, https://github.com/rsms/inter
- Playfair Display — Claus Eggers Sørensen, https://github.com/clauseggers/Playfair

Plné znenie licencie: https://openfontlicense.org
