# Kerupuk Atom Narita — Storefront

A lightweight, zero-dependency, mobile-first storefront for **Kerupuk Atom Narita** (Moro, Kepulauan Riau), hosted for free on **GitHub Pages**.

- **Live site:** https://vernanng.github.io/narita-store/
- **No build step, no external CDN, no server cost.**

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and accessible order modal |
| `styles.css` | Mobile-first light and dark styling |
| `app.js` | Product catalog, inline SVG art, cart (`localStorage`), `ID / EN` toggle, and WhatsApp order message builder |
| `.nojekyll` | Tells GitHub Pages to serve static files directly |
| `README.md` | This guide |

## Quick Updates

- **Connect WhatsApp 1-tap ordering:** In `app.js`, set `STORE_CONFIG.whatsappNumber` to your number with country code and no `+` (for example, `"6281234567890"`). Once set, a **Kirim via WhatsApp / Send via WhatsApp** button appears automatically inside the order summary.
- **Update prices:** Edit `STORE_CONFIG.prices` in `app.js`.
- **Add real product photos:** Replace `buildProductSvg(...)` in `app.js` with `<img>` elements pointing to optimized photos in an `images/` folder.
