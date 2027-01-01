/**
 * DFS Studio & Apps Registry
 * ---------------------------
 * Edit this file to update store links or add future DFS apps.
 */
window.DFS_CONFIG = {
  studio: {
    name: "DFS",
    email: "devfscratch@gmail.com",
    year: 2027,
  },
  apps: [
    {
      id: "presents-box",
      name: "Presents Box",
      packageName: "com.presentsbox.app",
      version: "1.0.0",
      // Paste your Google Play Store URL below once the app is live:
      // Example: "https://play.google.com/store/apps/details?id=com.presentsbox.app"
      googlePlayUrl: "",
      icon: "assets/icon-512x512.png",
      featureGraphic: "assets/feature-graphic-1024x500.png",
      privacyPolicyUrl: "privacy-policy.html",
      taglineKey: "app_presents_tagline",
      featured: true,
    },
    /*
    // Example for adding a future DFS app:
    {
      id: "next-app",
      name: "Next DFS App",
      packageName: "com.dfs.nextapp",
      version: "1.0.0",
      googlePlayUrl: "",
      icon: "assets/next-app-icon.png",
      featureGraphic: "",
      privacyPolicyUrl: "privacy-policy.html",
      taglineKey: "app_next_tagline",
      featured: false,
    },
    */
  ],
};
