# Sueños Café

This is the full static website for the private redesign, revision 4874df09b58f7d7deba9304b5633cc2f14337e85. All source files in dist are editable. No build or npm install is required.

## Run locally

Extract the ZIP. Open a terminal in the folder containing this README. With Python 3 installed, use the command for your system.

Windows

    py -m http.server 8000 --bind 127.0.0.1 --directory dist

macOS or Linux

    python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8000/ in your browser. Use /#intro to replay the entrance, /#signatures for the highlights and /menu/ for the full menu. Press Ctrl+C to stop the server. Opening the HTML by double-clicking can break the menu data request and absolute paths.

## Edit the site

- dist/index.html contains the welcome screen, hero, signatures, story and contact details.
- dist/style.css controls the layouts, colors, typography and animations.
- dist/app.js drives the intro, cup movement and signature reveals.
- dist/nav.js contains shared navigation and motion preferences.
- dist/menu/index.html and dist/menu.js render the menu, search, filters and product dialogs.
- dist/menu.json contains eight categories and 45 products. Each row holds the name, description and price in US dollars.
- The numbered WebP files match product positions starting at zero across all categories. If you reorder items, update filenames and the photo and featured mappings in menu.js. Update homepage signature prices and copy separately.
- The cup and food images are illustrative concepts. The depth effect uses layered images and CSS transforms. Font licenses are in licenses.

## Deploy

Serve the contents of dist at the root of a static web host with directory index support. Keep the menu folder intact. The .openai hosting manifest identifies the original preview and is unnecessary on other hosts.

Ordering, membership, catering, opening updates and the longer story use external links. Review these destinations before replacing the original domain. Checkout and account services are hosted separately.
