# Sueños Café website

This folder contains the editable static website from revision b0abff239f6de61a440216615b9edf208d3ca780. No build step or npm dependencies are needed.

## Run locally

Extract the archive. Open a terminal beside this file. With Python 3 installed, run one of these commands.

Windows

    py -m http.server 8000 --bind 127.0.0.1 --directory dist

macOS or Linux

    python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

Visit http://127.0.0.1:8000/ and press Ctrl+C in the terminal to stop. Use a local server because the menu fetches JSON and the paths start at the site root.

## Pages and edits

- Home at / uses index.html and app.js. Open /#intro to replay the welcome screen.
- Menu at /menu/ uses menu.js and menu.json. Keep the numbered WebP images aligned with product order and check the featured image mapping in menu.js. Update homepage prices separately.
- Our Story at /story/ uses the café table illustration.
- Catering at /catering/ uses package prices in the HTML and the minimum and delivery rules in pages.js. Update the visible terms and calculator together.
- Membership at /club/ uses three monthly Stripe checkout links. Check prices and checkout destinations together before changing plans.
- Shared layouts and motion live in style.css, pages.css, nav.js and pages.js.
- The four transparent branded cup images are cup0.webp through cup3.webp in dist. The homepage uses all four. Catering uses the burgundy cup and Membership uses the green cup.

## Hosting

Publish the contents of dist at the domain root with directory indexes enabled. Keep the folder structure intact. Use HTTPS. The logo and fonts are bundled. Font licenses are included in licenses.

Ordering, payment processing, annual plans, opening updates and the catering inquiry form use external services. The estimate email link opens the visitor’s mail app. Review the external links if replacing suenoscafe.com. This package contains the website front end only.
