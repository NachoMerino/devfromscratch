# Dev From Scratch (DFS) Website

Static, fast, minimalist showcase website for **Dev From Scratch (DFS)** — an independent Android developer persona — built so every app published on Google Play gets its own dedicated page.

Built with plain HTML, CSS, and vanilla JavaScript (zero build step, zero frameworks, zero trackers). Ready to host for **\$0/year** on **GitHub Pages** or **Cloudflare Pages**.

## Structure

```text
dfs-website/
├── index.html                        # Home: "Dev From Scratch" persona + App Showcase directory
├── privacy-policy.html               # Presents Box privacy policy URL (kept at root for Play Console)
├── .nojekyll                         # Disables Jekyll processing on GitHub Pages
├── apps/
│   └── presents-box/
│       └── index.html                # Dedicated showcase page for Presents Box
├── assets/
│   └── presents-box/
│       ├── icon-512x512.png
│       └── feature-graphic-1024x500.png
├── css/
│   └── styles.css                    # Shared design system, light/dark mode, responsive layout
└── js/
    ├── config.js                     # Studio info + central registry of all DFS apps
    ├── i18n.js                       # EN / ES dictionary shared across all pages
    └── main.js                       # Theme toggle, EN/ES switcher, dynamic showcase & Play Store CTA
```

## Quick Setup: Publish on GitHub Pages (\$0/year)

1. Create a new public repository on GitHub (e.g. `dfs-website` or `<your-username>.github.io`).
2. Push this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait ~1 minute. Your URLs will be:
   - Home (**Dev From Scratch**): `https://<your-username>.github.io/<repo-name>/`
   - **Presents Box** page: `https://<your-username>.github.io/<repo-name>/apps/presents-box/`
   - Google Play Privacy Policy: `https://<your-username>.github.io/<repo-name>/privacy-policy.html`

> **Alternative: Cloudflare Pages (\$0/year)**  
> Connect the same GitHub repository in Cloudflare Dashboard → **Workers & Pages → Create → Pages**, leave build command empty, set output directory to `/`, and deploy.

## How to Add a New App to the Showcase

1. **Create asset & page folders:**
   - Put the icon and feature graphic in `assets/<app-slug>/`.
   - Duplicate `apps/presents-box/index.html` into `apps/<app-slug>/index.html` (and add `apps/<app-slug>/privacy-policy.html` for Google Play Console).
   - Update `data-app-id="<app-slug>"` on `<body>`, asset filenames, and features content.
2. **Register the app in `js/config.js`:**
   - Add an object inside `DFS_CONFIG.apps` with `id`, `slug`, `name`, `packageName`, `version`, `status`, `googlePlayUrl`, `pageUrl`, `icon`, `featureGraphic`, `privacyPolicyUrl`, and `badgeKeys`.
3. **Add its short tagline/summary in `js/i18n.js`:**
   - Add matching `en` and `es` keys for `taglineKey` and `summaryKey`.

The **App Showcase** grid on `index.html` updates automatically. Once you have **3 or more apps**, status filter chips (`All` / `Published` / `Coming soon`) appear automatically!

## Update the Google Play URL

When **Presents Box** goes live, open `js/config.js` and fill in `googlePlayUrl` (and set `status: "live"`):

```js
status: "live",
googlePlayUrl: "https://play.google.com/store/apps/details?id=com.presentsbox.app",
```

Both the home showcase card and `apps/presents-box/` update automatically to show **Get it on Google Play** (in both EN and ES).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Contact

- Developer: **Dev From Scratch (DFS)**
- Support: `devfscratch@gmail.com`
