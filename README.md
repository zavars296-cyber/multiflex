# MULTIFLEX (powdermet.com.ua) — redesigned site

Static site, UA (/) + EN (/en/). Content: src/content.mjs. Markup: build.mjs. 3D: src/main.js (three.js).

    npm install
    node build.mjs        # -> dist/
    BASE_URL=https://example.com/ node build.mjs   # canonical/OG URLs for another domain
