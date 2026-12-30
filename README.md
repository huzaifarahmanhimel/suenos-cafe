# Sueños Café website

This folder contains the editable static website from revision c7beb1ca8efdf00c8427b51d8d3d844461e872ce. No build step or npm dependencies are needed.

## Run locally

Extract the archive. Open a terminal beside this file. With Python 3 installed, run one of these commands.

Windows

    py -m http.server 8000 --bind 127.0.0.1 --directory dist

macOS or Linux

    python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

Visit http://127.0.0.1:8000/ and press Ctrl+C in the terminal to stop. Use a local server because the menu fetches JSON and the paths start at the site root.

## Pages and edits

- Home at / uses index.html and app.js.
- Menu at /menu/ uses menu.js and menu.json. Keep the numbered WebP images aligned with product order and check the featured image mapping in menu.js. Update homepage prices separately.
- Our Story at /story/ uses the café table illustration.
- Catering at /catering/ uses package prices in the HTML and the minimum and delivery rules in packages.js. Update the visible terms and calculator together.
- Membership at /club/ uses monthly Stripe destinations in its HTML. Annual inquiries go to https://suenoscafe.com/club/#reserve. Edit data-month and data-year with visible rates. Catering and Membership share packages.js and packages.css.
- Shared layouts and motion live in style.css, pages.css, nav.js and pages.js.
- The four transparent branded cup images are cup0.webp through cup3.webp in dist. The homepage membership section uses all four. Catering uses the burgundy cup and Membership uses the green cup.

## Hosting

Publish the contents of dist at the domain root with directory indexes enabled. Keep the folder structure intact. Use HTTPS. The logo and fonts are bundled. Font licenses are included in licenses.

Ordering, payment processing, annual inquiries and the catering inquiry form use external services. The estimate email link opens the visitor’s mail app. Review the external links if replacing suenoscafe.com. This package contains the website front end only.

## Cinematic homepage

The scene styles are in dist/cinema.css and the scroll logic is in dist/app.js. The WebGL cup uses Three.js with a local image fallback. The interior and food imagery are illustrative.

The compiled mug.js is included. To change the 3D rendering, edit mug-source.js and run these commands inside dist with Node.js installed.

    npm install --no-save three@0.170.0 esbuild@0.24.2
    npx esbuild mug-source.js --bundle --minify --outfile=mug.js

Exclude node_modules from deployment.

## Cinematic site

The cinematic website opens at /. Its supporting pages are /menu/, /catering/, /story/ and /club/. The cinematic inner pages use interior.css for styling and pages.js for motion. The Catering and Story header photographs are illustrative.

Visit /#valley for the new floating cups section. Its styles and animation use valley.css and valley.js.
The menu uses counter.css and the matched PNG masks in dist/masks. Remove or replace the matching mask rule when swapping a numbered photo.
The menu uses dist/menu.js and dist/menu.json. Sandwich and coffee add-on prices are stored in the third element of each relevant category. Prices were checked against https://suenoscafe.com/menu/ on 26 December 2026. Future changes require a manual update.
Catering and membership checked against https://suenoscafe.com/catering/ and https://suenoscafe.com/club/ on 26 December 2026. Coffee boxes are quoted separately.

## January 2027 soft opening

The cinematic site contains 45 pages. The header, footer and notices are included in each HTML file. Update launch.css for their appearance. Search across all HTML files and packages.js when changing hours, dates or plan terms. Keep the nut labels in menu.js aligned with the menu.json item order.

The site has 26 abridged guides under /guides/ and eight menu sections under /menu/. Other routes include /order/, /contact/, /visit/, /sandwich-drop/ and /privacy/. Sandwich Drop opens an email draft. No analytics script is installed.

Before replacing the original domain, configure real inquiry destinations for the existing suenoscafe.com links in the club and catering pages and packages.js. Confirm subscription terms and billing timing with the payment processor. DoorDash and Uber Eats need verified storefront links in order/index.html. Replace each disabled button with a link once available. Check Clover and Grubhub availability before opening. The Spanish edition is a later phase.
