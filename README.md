# DFS Website

Static, fast, minimalist website for **DFS** — an independent Android app studio — launching with **Presents Box** (`com.presentsbox.app`, v1.0.0).

Built with plain HTML, CSS, and vanilla JavaScript (zero build step, zero frameworks, zero trackers). Ready to host for **\$0/year** on **GitHub Pages** or **Cloudflare Pages**.

## Structure

```text
dfs-website/
├── index.html             # Main landing page (DFS + Presents Box)
├── privacy-policy.html    # Privacy policy URL for Google Play Console
├── .nojekyll              # Disables Jekyll processing on GitHub Pages
├── assets/
│   ├── icon-512x512.png
│   └── feature-graphic-1024x500.png
├── css/
│   └── styles.css         # Design tokens, light/dark mode, responsive layout
└── js/
    ├── config.js          # Studio info, Google Play URL, future apps list
    ├── i18n.js            # EN / ES dictionary
    └── main.js            # Theme toggle, language switcher (localStorage), dynamic apps grid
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
   - Website: `https://<your-username>.github.io/<repo-name>/`
   - Google Play Privacy Policy: `https://<your-username>.github.io/<repo-name>/privacy-policy.html`

> **Alternative: Cloudflare Pages (\$0/year)**  
> Connect the same GitHub repository in Cloudflare Dashboard → **Workers & Pages → Create → Pages**, leave build command empty, set output directory to `/`, and deploy.

## Common Updates

### 1. Add the Google Play Store URL
When **Presents Box** goes live, open `js/config.js` and fill in `googlePlayUrl`:

```js
googlePlayUrl: "https://play.google.com/store/apps/details?id=com.presentsbox.app",
```

The main button automatically switches from **Coming soon on Google Play** to a live **Get it on Google Play** link (in both EN and ES).

### 2. Use an absolute `og:image` URL
Once published, replace the relative `assets/feature-graphic-1024x500.png` in the `og:image` / `twitter:image` meta tags inside `index.html` and `privacy-policy.html` with your full `https://...` URL so social link previews always resolve cleanly.

### 3. Add future DFS apps
1. Copy the new app's icon into `assets/`.
2. Add a new object to `DFS_CONFIG.apps` in `js/config.js`.
3. Add its tagline key (`en` and `es`) in `js/i18n.js`.

The **DFS Studio** apps grid updates automatically.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Contact

- Developer: **DFS**
- Support: `devfscratch@gmail.com`
