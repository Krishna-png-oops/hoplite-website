# HOPLITE — Drop 01

Static single-page storefront built with HTML5, CSS3, and vanilla JavaScript. No build step or framework is required; deploy the project root as a static site on Vercel.

## Files

- `index.html` — SEO metadata, Open Graph/Twitter preview (`/assets/og-image.jpg`), fonts, and storefront shell.
- `styles.css` — Responsive light editorial streetwear stylesheet with an isolated, clearly labelled seasonal theme section at the bottom.
- `season.js` — Isolated seasonal theme and offer-window resolver (`Asia/Kolkata` timezone) plus reduced-motion-safe snowfall canvas.
- `script.js` — Single `HOPLITE_CONFIG` source for products, pricing, offer end date, sizes, measurements, gift option, story copy, WhatsApp ordering, UPI payment modal, lightbox gallery, and FAQs.
- `assets/brand/` — Custom wordmark SVGs (`hoplite_wordmark_black_gold.svg`, `hoplite_wordmark_white_gold.svg`), helmet mark (`hoplite_helmet_logo.png`), and 512px favicon (`hoplite_favicon_512.png`).
- `assets/products/` — Optimised JPG and WebP product photos (`chess-king-1`, `chess-king-2`), with untouched sources in `assets/products/originals/`.
- `assets/og-image.jpg` — `1200x630` social share preview image.
- `assets/upi-qr.png` — Static UPI payment QR.
- `robots.txt` — Crawler rules.

## How to edit offer, season, stock, and photos

Open `script.js` and edit `HOPLITE_CONFIG`:

- **End or change the offer**: Edit `HOPLITE_CONFIG.offer` (`regularPrice`, `offerPrice`, `endsOn` in `YYYY-MM-DD`, evaluated in `Asia/Kolkata`). After `endsOn`, the storefront displays only `regularPrice` (`Rs 799`) and hides offer wording.
- **Switch or remove the seasonal theme**: Edit `HOPLITE_CONFIG.season.mode` (`"auto"`, `"christmas"`, `"newyear"`, or `"none"`). To remove seasonal styling completely, set `mode: "none"` or remove `season.js` and the labelled seasonal block at the bottom of `styles.css`.
- **Mark the product sold out**: Set `soldOut: true` on the entry inside `HOPLITE_CONFIG.products` to disable ordering, hide the UPI button, and show `"Sold out. Ask on WhatsApp for the next drop"`.
- **Add or replace product photos**: Save untouched source photos in `assets/products/originals/`, add optimised `.webp` and `.jpg` copies (under ~250 KB each) in `assets/products/`, and update `images` inside `HOPLITE_CONFIG.products` with exact `width`, `height`, and `alt`.

## Local preview

From the project root, run:

```powershell
python -m http.server 8080 --bind 0.0.0.0
```

Open `http://localhost:8080` or `http://127.0.0.1:8080`.

## Vercel deployment

Deploy the project root with **Framework Preset** set to `Other`, an empty **Build Command**, and `.` as **Output Directory**.
