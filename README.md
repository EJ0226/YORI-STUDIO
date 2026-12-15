# YORI STUDIO website prototype

Open `index.html` to preview the Japanese site. Open `en/index.html` for the English site. This is a static, multi-page prototype: no installation or build step is required. Online photos and Google Fonts need an internet connection.

## Studio pages

- Japanese: `index.html`, `services.html`, `works.html`, `about.html`, `contact.html`, `privacy.html`
- English: `en/index.html`, `en/services.html`, `en/works.html`, `en/about.html`, `en/contact.html`, `en/privacy.html`

The Japanese and English sites each have matching page structure and navigation. The language control stays on the equivalent page in the other locale.

## Concept projects

- `works/dogo/`: 道後日和 home, Rooms, Experience, Access, FAQ, and Contact; all core pages also have complete English versions in `works/dogo/en/`.
- `works/hakuba/`: complete, consistently structured Home, Stay, Activities, Guide, and Contact pages in `en/` and `ja/`. The top-level route opens the full Japanese homepage and switches directly to the matching English home.

Both accommodation brands are fictional concept projects. There are no false reviews, real property addresses, room availability, or booking/payment functions. Dogo Biyori includes concept-only sample room prices, a bilingual six-question FAQ, a general-area map link, a validated demo inquiry form, reservation-flow CTA, and back-to-top control. The YORI STUDIO Japanese and English inquiry forms submit through Web3Forms to the configured email. The accommodation concept-project forms remain browser-only demos.

## Production setup

GitHub Pages is configured for `https://ej0226.github.io/YORI-STUDIO/`. Canonical URLs and localized `hreflang` links use the deployed origin, and `robots.txt` points to the published `sitemap.xml`. Connect the contact form to the chosen email/backend, replace the prototype privacy copy with the actual operator's policy, review Japanese copy with a native speaker, confirm image usage, and measure the Lighthouse targets on the deployed site. The proposed prices are initial tests, not validated market rates.
