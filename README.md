# Nurali Zharylgassyn — portfolio

A responsive personal portfolio for a Software Engineering assignment at Kazakh-British Technical University (KBTU). Features: nine sections, English/Russian/Kazakh switching, local language preference, sticky navigation, portrait fallback and public contact links.

Plain HTML5, CSS and classic JavaScript. Vite is only an optional development server; there is no build step.

## Structure
```text
index.html
css/styles.css
js/translations.js
js/main.js
assets/img/profile.jpg
assets/img/favicon.svg
docs/requirements.md
docs/content-privacy.md
docs/design.md
docs/testing.md
docs/ai-workflow.md
README.md
AGENTS.md
package.json
.gitignore
```

## Run locally
Open `index.html` directly, or run `npm install` followed by `npm run dev` and open the local URL printed by Vite.

## InfinityFree deployment
1. Create or select a hosting account and domain.
2. In File Manager or via FTP, upload **index.html, css/, js/ and assets/** directly into `htdocs`. Preserve the folder structure. Do not upload node_modules, docs, package files or development documentation.
3. Open the domain and inspect every section and language. Verify the portrait loads. The supplied portrait is WebP data copied without modification to the requested `.jpg` path; if your server/browser rejects that format mismatch, obtain the owner's original JPEG and replace it at that path.
4. In the InfinityFree client area, open Free SSL Certificates, request a certificate for the domain and follow the displayed domain validation and installation instructions. Some hosted subdomains may already have HTTPS available.
5. Load the `https://` URL, verify the browser's secure connection indicator and confirm there are no mixed-content warnings in developer tools. Use the HTTPS address for sharing.

Deployment and manual browser testing are not claimed as completed. Use docs/testing.md to record actual results.
