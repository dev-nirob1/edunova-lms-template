# EduNova - Education Website Template

HTML + Tailwind CSS + Preline UI + Swiper. Open `index.html` with Live Server (or run `npm i && npm run dev`).

```
index.html
pages/            19 pages (about, courses, search, course-details, blog-details, instructor-details, cart, checkout, login, register, faq ...)
assets/
  css/style.css       custom styles (Preline state classes, animations)
  js/main.js          AOS + Swiper init + image fallback
  js/catalog.js       live search / filter / sort (the only custom logic)
  js/tailwind-config.js  theme for the Tailwind CDN
  images/             put your own images here (the demo hot-links Unsplash)
src/input.css, tailwind.config.js, package.json   for the Tailwind CLI
```

## VS Code says "Restricted Mode"?
That is VS Code Workspace Trust, not this project. Click **Trust Folder & Continue** (or trust the parent folder once).
Extensions such as Live Server stay disabled until the folder is trusted.

## Libraries (CDN)
Tailwind CSS, Preline UI 2.7 (navbar collapse, tabs, accordions, dropdown, modals, password toggle), Swiper 11, AOS, Animate.css, Bootstrap Icons.

## Switch to the Tailwind CLI
```
npm install
npm run css:watch
```
Then in every HTML `<head>` replace the two Tailwind CDN `<script>` tags with
`<link rel="stylesheet" href="assets/css/tailwind.css">` (use `../assets/...` inside `pages/`).
Preline JS stays as it is (or import it from `node_modules/preline/dist/preline.js`).

## Images
Photos are hot-linked from Unsplash. If one ever disappears, a gradient placeholder is shown automatically.
Replace the URL in the `<img src>`, or download the photos into `assets/images/` for production.
