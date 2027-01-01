/**
 * Dev From Scratch (DFS) — Studio & Apps Registry
 * ------------------------------------------------
 * Edit this file to add new Android apps or update Google Play Store URLs.
 * Every app listed here appears automatically on the home showcase page.
 */
window.DFS_CONFIG = {
  studio: {
    name: "Dev From Scratch",
    shortName: "DFS",
    email: "devfscratch@gmail.com",
    year: 2027,
  },
  apps: [
    {
      id: "presents-box",
      slug: "presents-box",
      name: "Presents Box",
      packageName: "com.presentsbox.app",
      version: "1.0.0",
      status: "upcoming", // "upcoming" | "live"
      // Paste your Google Play Store URL below once the app is published:
      // e.g. "https://play.google.com/store/apps/details?id=com.presentsbox.app"
      googlePlayUrl: "",
      pageUrl: "apps/presents-box/index.html",
      icon: "assets/presents-box/icon-512x512.png",
      featureGraphic: "assets/presents-box/feature-graphic-1024x500.png",
      privacyPolicyUrl: "privacy-policy.html",
      taglineKey: "pb_subtitle",
      summaryKey: "pb_card_summary",
      badgeKeys: ["badge_offline", "badge_no_ads", "badge_one_time"],
      featured: true,
    },
    /*
    // Template for adding your next Play Store app:
    {
      id: "my-next-app",
      slug: "my-next-app",
      name: "My Next App",
      packageName: "com.dfs.mynextapp",
      version: "1.0.0",
      status: "upcoming",
      googlePlayUrl: "",
      pageUrl: "apps/my-next-app/",
      icon: "assets/my-next-app/icon-512x512.png",
      featureGraphic: "assets/my-next-app/feature-graphic-1024x500.png",
      privacyPolicyUrl: "apps/my-next-app/privacy-policy.html",
      taglineKey: "next_app_subtitle",
      summaryKey: "next_app_summary",
      badgeKeys: ["badge_offline", "badge_no_ads"],
      featured: false,
    },
    */
  ],
};
