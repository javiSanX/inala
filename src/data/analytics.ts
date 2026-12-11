// Google connectors, carried over from main.
// - Site verification: Google Search Console (meta tag in Layout).
// - Analytics (GA4): loaded directly with gtag.js, only when PUBLIC_GA_TRACKING_ID
//   is set in the environment. Consent Mode starts denied until the visitor chooses.
//   Tag Manager (GTM-W39Z2VCV) was removed: its container had no tags and it doubled
//   the Google script weight (SEO audit, 2026-12-08).
export const googleSiteVerification =
	"tPXeMdX0nIDCBwsNwGIKYV56PGlxsBqEMzj2aU3zFXg";
export const googleAnalyticsMeasurementID: string | undefined = import.meta.env
	.PUBLIC_GA_TRACKING_ID;

/** Same cookie name as main, so consent already given on the live site carries over. */
export const consentCookieName = "inala_cookie_consent";
