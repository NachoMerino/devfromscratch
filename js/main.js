/**
 * DFS Website — Theme, i18n & dynamic config wiring
 */
(function () {
  const STORAGE_KEYS = {
    lang: "dfs_lang",
    theme: "dfs_theme",
  };

  const config = window.DFS_CONFIG || {
    studio: { name: "DFS", email: "devfscratch@gmail.com", year: 2027 },
    apps: [],
  };
  const dict = window.DFS_I18N || {};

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
      // Ignore storage errors (e.g. strict private browsing)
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
    const app = config.apps && config.apps[0];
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
    const subject = encodeURIComponent(t("support_subject"));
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

  function renderAppsGrid() {
    const grid = document.getElementById("studio-apps-grid");
    if (!grid) return;

    const apps = Array.isArray(config.apps) ? config.apps : [];
    grid.innerHTML = "";

    apps.forEach((app) => {
      const hasUrl = typeof app.googlePlayUrl === "string" && app.googlePlayUrl.trim() !== "";
      const card = document.createElement("article");
      card.className = "studio-app-card";
      card.innerHTML = `
        <div class="studio-app-head">
          <img src="${app.icon}" alt="${app.name} icon" width="48" height="48" loading="lazy" />
          <div class="studio-app-meta">
            <h3>${app.name}</h3>
            <p class="mono-meta">v${app.version} · ${app.packageName}</p>
          </div>
          <span class="status-dot-pill ${hasUrl ? "is-live" : "is-upcoming"}">
            ${hasUrl ? t("app_status_live") : t("app_status_upcoming")}
          </span>
        </div>
        <p class="studio-app-desc">${t(app.taglineKey || "hero_subtitle")}</p>
        <div class="studio-app-links">
          <a href="${app.privacyPolicyUrl || "privacy-policy.html"}" class="inline-link">${t("footer_privacy")} &rarr;</a>
        </div>
      `;
      grid.appendChild(card);
    });

    const placeholder = document.createElement("article");
    placeholder.className = "studio-app-card is-placeholder";
    placeholder.innerHTML = `
      <div class="placeholder-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </div>
      <h3>${t("studio_coming_title")}</h3>
      <p class="studio-app-desc">${t("studio_coming_desc")}</p>
    `;
    grid.appendChild(placeholder);
  }

  function applyTranslations(lang) {
    const strings = dict[lang] || dict.en;
    if (!strings) return;

    document.documentElement.lang = lang;

    const isPrivacyPage = document.body.dataset.page === "privacy";
    document.title = isPrivacyPage ? strings.privacy_meta_title : strings.meta_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && !isPrivacyPage) {
      metaDesc.setAttribute("content", strings.meta_description);
    }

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
    renderAppsGrid();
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

    // Keep synced with OS color scheme when user has not explicitly overridden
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

    // Copy email helper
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
          if (label) label.textContent = t("support_copied");
          window.setTimeout(() => {
            copyBtn.classList.remove("is-copied");
            if (label) label.textContent = t("support_copy_cta");
          }, 2000);
        } catch {
          if (label) label.textContent = email;
        }
      });
    }

    // Upcoming Google Play button click: stay informative without dead navigation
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
