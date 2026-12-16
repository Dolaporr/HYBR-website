/**
 * Google Analytics 4. HYBR's property (sales@hybrgroup.net, stream "hybrgroup.net") has the
 * Measurement ID G-K4HN0N66MD; a Measurement ID is public (it ships in every page), so it lives here.
 * NEXT_PUBLIC_GA_ID (Netlify > Site configuration > Environment variables) overrides it, and setting
 * that variable to "off" turns analytics off. Anything that is not a GA4 ID loads no Google script.
 */
const HYBR_GA_ID = "G-K4HN0N66MD";

export const GA_ID = (() => {
  const id = (process.env.NEXT_PUBLIC_GA_ID ?? HYBR_GA_ID).trim();
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : "";
})();

/** The standard gtag.js snippet for the given ID, as one string of HTML for a <head>. */
export function gaHeadSnippet(id: string) {
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`;
}
