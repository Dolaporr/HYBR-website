import { readFileSync } from "node:fs";
import path from "node:path";
import { GA_ID, gaHeadSnippet } from "@/lib/analytics";

/**
 * Growth Opportunity Sprint campaign page (Charles, 19 Nov 2026) at hybrgroup.net/GOS_sme.
 * A standalone HTML page with its own styles and script (src/content/gos-sme.html), returned as is.
 * force-static: the page is read and written out once at build time, so the live site serves a plain
 * static file (a rewrite to a file in public/ came back 404 on Netlify).
 */
export const dynamic = "force-static";

const page = readFileSync(path.join(process.cwd(), "src/content/gos-sme.html"), "utf8");

/* Google Analytics goes in the <head> only when NEXT_PUBLIC_GA_ID is set (read at build time). */
const html = GA_ID ? page.replace("</head>", `${gaHeadSnippet(GA_ID)}\n</head>`) : page;

export function GET() {
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
