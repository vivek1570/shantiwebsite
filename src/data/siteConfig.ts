// ============================================================================
// SITE CONFIG — the few technical settings of the website.
// See WEBSITE_GUIDE.md → "Google Sheet setup" for how to get these values.
// ============================================================================

export const siteConfig = {
  /**
   * Your final website address (no trailing slash). Used for SEO, sitemap and
   * social-media previews. Change this once you buy your domain.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://santhispecialschool.com",

  /**
   * The "Web app URL" you get after deploying google-apps-script/Code.gs
   * (looks like https://script.google.com/macros/s/AKfy.../exec).
   * Leave empty and the site still works, showing the sample content from
   * src/data/siteData.ts (but food booking & admin panel will be disabled).
   */
  sheetsApiUrl: process.env.NEXT_PUBLIC_SHEETS_API_URL || "",

  /** Link to the Google Sheet itself — shown to the admin as a shortcut. Optional. */
  googleSheetUrl: process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "",
};
