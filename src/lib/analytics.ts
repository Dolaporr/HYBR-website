/**
 * Google Analytics 4. The Measurement ID comes from the NEXT_PUBLIC_GA_ID environment variable
 * (Netlify > Site configuration > Environment variables), for example G-ABC123XYZ9. When it is
 * missing or not a GA4 ID, no Google script is loaded anywhere on the site.
 */
export const GA_ID = (() => {
  const id = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : "";
})();

/** The standard gtag.js snippet for the given ID, as one string of HTML for a <head>. */
export function gaHeadSnippet(id: string) {
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`;
}
