import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Privacy Policy at hybrgroup.net/privacy-policy (supplied as a finished HTML page, Dec 2026).
 * Served as is, written out once at build time, same as /GOS_sme.
 */
export const dynamic = "force-static";

const html = readFileSync(path.join(process.cwd(), "src/content/privacy-policy.html"), "utf8");

export function GET() {
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
