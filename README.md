# Raghav Tripathi · Portfolio
Static site: HTML5, CSS3, vanilla JavaScript. No build step, backend or dependencies.

## Structure
- `index.html` content and sections
- `assets/css/style.css` design tokens (`:root`) and layout
- `assets/js/script.js` social icons, mobile menu, active nav, reveals, lazy iframes
- `assets/icons/favicon.svg`

## Run locally
Open `index.html`, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Customize
Edit text in `index.html`. Social links live in the `links` array in `script.js`. Colours and fonts are CSS variables at the top of `style.css`.

## Add or change a project
Copy an `<article class="proj">` block; update the text, the link, and the iframe `data-src`. Add a GitHub link next to "Open live project" once you have the verified repository URL (none is included because it was not in the resume text).
Sites that send X-Frame-Options or a frame-ancestors CSP will not render in the iframe; the "open in a new tab" link under each preview covers that.

## Deploy
- GitHub Pages: push to a repo, Settings → Pages → deploy from the main branch root.
- Netlify: drag the folder into app.netlify.com/drop.
- Vercel: `vercel` in this folder, framework preset "Other".
