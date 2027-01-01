/**
 * Dev From Scratch (DFS) — Shared theme, i18n, and dynamic showcase logic
 * Works across root pages (data-root=".") and app subpages (data-root="../..")
 */
(function () {
  const STORAGE_KEYS = {
    lang: "dfs_lang",
    theme: "dfs_theme",
  };

  const config = window.DFS_CONFIG || {
    studio: { name: "Dev From Scratch", shortName: "DFS", email: "devfscratch@gmail.com", year: 2027 },
    apps: [],
  };
  const dict = window.DFS_I18N || {};

  let activeFilter = "all";

  function getRoot() {
    const root = document.body.dataset.root || ".";
    return root.endsWith("/") ? root.slice(0, -1) : root;
  }

  function resolvePath(relativePath) {
    if (!relativePath) return "";
    if (/^(https?:|mailto:|#)/.test(relativePath)) return relativePath;
    const root = getRoot();
    const clean = relativePath.replace(/^\.?\//, "");
    return root === "." ? clean : `${root}/${clean}`;
  }

  function getStored(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function setStored(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
  }

  function getSystemTheme() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function getActiveTheme() {
    const saved = getStored(STORAGE_KEYS.theme);
    return saved === "dark" || saved === "light" ? saved : getSystemTheme();
  }

  function getActiveLang() {
    const saved = getStored(STORAGE_KEYS.lang);
    return saved === "es" || saved === "en" ? saved : "en";
  }

  function t(key) {
    const lang = getActiveLang();
    return (dict[lang] && dict[lang][key]) || (dict.en && dict.en[key]) || key;
  }

  function getCurrentApp() {
    const appId = document.body.dataset.appId;
    if (!appId || !Array.isArray(config.apps)) return null;
    return config.apps.find((a) => a.id === appId) || null;
  }

  function isAppLive(app) {
    return (
      Boolean(app) &&
      (app.status === "live" ||
        (typeof app.googlePlayUrl === "string" && app.googlePlayUrl.trim() !== ""))
    );
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      const label = isDark ? t("theme_to_light") : t("theme_to_dark");
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
      toggle.setAttribute("aria-pressed", String(isDark));
    }
  }

  function updateGooglePlayButton() {
    const btn = document.getElementById("google-play-btn");
    const app = getCurrentApp();
    if (!btn || !app) return;

    const labelEl = btn.querySelector("[data-play-label]");
    const hasUrl = typeof app.googlePlayUrl === "string" && app.googlePlayUrl.trim() !== "";

    if (hasUrl) {
      btn.setAttribute("href", app.googlePlayUrl.trim());
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener noreferrer");
      btn.removeAttribute("aria-disabled");
      btn.classList.remove("is-upcoming");
      if (labelEl) labelEl.textContent = t("cta_google_play");
    } else {
      btn.setAttribute("href", "#features");
      btn.removeAttribute("target");
      btn.removeAttribute("rel");
      btn.setAttribute("aria-disabled", "true");
      btn.classList.add("is-upcoming");
      if (labelEl) labelEl.textContent = t("cta_coming_soon");
    }
  }

  function updateSupportEmail() {
    const email = (config.studio && config.studio.email) || "devfscratch@gmail.com";
    const page = document.body.dataset.page;
    const subjectKey = page === "app" ? "pb_mail_subject" : "home_mail_subject";
    const subject = encodeURIComponent(t(subjectKey));

    const mailtoBtn = document.getElementById("support-mailto-btn");
    if (mailtoBtn) {
      mailtoBtn.setAttribute("href", `mailto:${email}?subject=${subject}`);
    }
    document.querySelectorAll("[data-studio-email]").forEach((el) => {
      el.textContent = email;
      if (el.tagName === "A") {
        el.setAttribute("href", `mailto:${email}`);
      }
    });
  }

  function renderFilterBar() {
    const filterBar = document.getElementById("apps-filter-bar");
    if (!filterBar) return;

    const apps = Array.isArray(config.apps) ? config.apps : [];
    // Show filters automatically once there are 3+ apps
    if (apps.length < 3) {
      filterBar.hidden = true;
      return;
    }

    filterBar.hidden = false;
    filterBar.innerHTML = "";
    const filters = [
      { id: "all", label: t("apps_filter_all") },
      { id: "live", label: t("apps_filter_live") },
      { id: "upcoming", label: t("apps_filter_upcoming") },
    ];

    filters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip${activeFilter === f.id ? " active" : ""}`;
      btn.textContent = f.label;
      btn.setAttribute("aria-pressed", String(activeFilter === f.id));
      btn.addEventListener("click", () => {
        activeFilter = f.id;
        renderFilterBar();
        renderShowcaseGrid();
      });
      filterBar.appendChild(btn);
    });
  }

  function renderShowcaseGrid() {
    const grid = document.getElementById("showcase-apps-grid");
    if (!grid) return;

    const apps = Array.isArray(config.apps) ? config.apps : [];
    const filtered = apps.filter((app) => {
      if (activeFilter === "live") return isAppLive(app);
      if (activeFilter === "upcoming") return !isAppLive(app);
      return true;
    });

    const isSingleFeatured = apps.length === 1 && filtered.length === 1 && filtered[0].featured;
    grid.classList.toggle("is-single", isSingleFeatured);
    grid.innerHTML = "";

    filtered.forEach((app) => {
      const live = isAppLive(app);
      const card = document.createElement("article");
      card.className = `showcase-card${isSingleFeatured ? " showcase-card--featured" : ""}`;

      const badgeHtml = Array.isArray(app.badgeKeys)
        ? app.badgeKeys
            .map((key) => `<span class="mode-chip">${t(key)}</span>`)
            .join("")
        : "";

      const bannerHtml =
        app.featureGraphic && isSingleFeatured
          ? `
            <a class="showcase-media" href="${resolvePath(app.pageUrl)}" aria-label="${app.name}">
              <img src="${resolvePath(app.featureGraphic)}" alt="${app.name}" width="1024" height="500" />
            </a>
          `
          : "";

      const playLinkHtml = live && app.googlePlayUrl
        ? `<a class="btn btn-secondary btn-sm" href="${app.googlePlayUrl}" target="_blank" rel="noopener noreferrer">${t("cta_google_play")}</a>`
        : "";

      card.innerHTML = `
        ${bannerHtml}
        <div class="showcase-body">
          <div class="showcase-top">
            <img class="showcase-icon" src="${resolvePath(app.icon)}" alt="${app.name} icon" width="52" height="52" loading="lazy" />
            <div class="showcase-heading">
              <h3><a href="${resolvePath(app.pageUrl)}">${app.name}</a></h3>
              <p class="mono-meta">v${app.version} · ${app.packageName}</p>
            </div>
            <span class="status-dot-pill ${live ? "is-live" : "is-upcoming"}">
              ${live ? t("app_status_live") : t("app_status_upcoming")}
            </span>
          </div>

          <p class="showcase-tagline">${t(app.taglineKey || "pb_subtitle")}</p>
          <p class="showcase-summary">${t(app.summaryKey || "pb_card_summary")}</p>

          <div class="showcase-chips">${badgeHtml}</div>

          <div class="showcase-actions">
            <a class="btn btn-primary btn-sm" href="${resolvePath(app.pageUrl)}">
              <span>${t("view_app")}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </a>
            ${playLinkHtml}
            <a class="inline-link" href="${resolvePath(app.privacyPolicyUrl || "privacy-policy.html")}">${t("apps_privacy_link")}</a>
          </div>
        </div>
      `;

      grid.appendChild(card);
    });

    if (activeFilter === "all" || activeFilter === "upcoming") {
      const placeholder = document.createElement("article");
      placeholder.className = "showcase-card is-placeholder";
      placeholder.innerHTML = `
        <div class="placeholder-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
        <h3>${t("apps_more_title")}</h3>
        <p class="showcase-summary">${t("apps_more_desc")}</p>
      `;
      grid.appendChild(placeholder);
    }
  }

  function applyDocumentMeta(strings) {
    const page = document.body.dataset.page;
    const metaDesc = document.querySelector('meta[name="description"]');

    if (page === "privacy") {
      document.title = strings.privacy_meta_title;
    } else if (page === "app") {
      document.title = strings.pb_meta_title;
      if (metaDesc) metaDesc.setAttribute("content", strings.pb_meta_description);
    } else {
      document.title = strings.home_meta_title;
      if (metaDesc) metaDesc.setAttribute("content", strings.home_meta_description);
    }
  }

  function applyTranslations(lang) {
    const strings = dict[lang] || dict.en;
    if (!strings) return;

    document.documentElement.lang = lang;
    applyDocumentMeta(strings);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (strings[key] !== undefined) {
        el.textContent = strings[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (strings[key] !== undefined) {
        el.innerHTML = strings[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (strings[key] !== undefined) {
        el.setAttribute("alt", strings[key]);
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    applyTheme(getActiveTheme());
    updateGooglePlayButton();
    updateSupportEmail();
    renderFilterBar();
    renderShowcaseGrid();
  }

  function setupListeners() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang-btn");
        if (lang === "en" || lang === "es") {
          setStored(STORAGE_KEYS.lang, lang);
          applyTranslations(lang);
        }
      });
    });

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const next = getActiveTheme() === "dark" ? "light" : "dark";
        setStored(STORAGE_KEYS.theme, next);
        applyTheme(next);
      });
    }

    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => {
        if (!getStored(STORAGE_KEYS.theme)) {
          applyTheme(getSystemTheme());
        }
      };
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", handleChange);
      }
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = (config.studio && config.studio.email) || "devfscratch@gmail.com";
        const label = copyBtn.querySelector("[data-copy-label]");
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const input = document.createElement("input");
            input.value = email;
            document.body.appendChild(input);
            input.select();
            document.execCommand("copy");
            document.body.removeChild(input);
          }
          copyBtn.classList.add("is-copied");
          if (label) label.textContent = t("contact_copied");
          window.setTimeout(() => {
            copyBtn.classList.remove("is-copied");
            if (label) label.textContent = t("contact_copy_cta");
          }, 2000);
        } catch {
          if (label) label.textContent = email;
        }
      });
    }

    const playBtn = document.getElementById("google-play-btn");
    if (playBtn) {
      playBtn.addEventListener("click", (e) => {
        if (playBtn.getAttribute("aria-disabled") === "true") {
          e.preventDefault();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footer-year");
    if (yearEl && config.studio && config.studio.year) {
      yearEl.textContent = String(config.studio.year);
    }
    applyTranslations(getActiveLang());
    setupListeners();
  });
})();
