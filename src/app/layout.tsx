import type { Metadata } from "next";
import { shareImage } from "@/lib/pageMeta";
import { Montserrat, Raleway, Inter } from "next/font/google";
import { SiteInteractions } from "@/components/HomeInteractions";
import { ContentDrawers } from "@/components/ContentDrawers";
import Script from "next/script";
import { GA_ID } from "@/lib/analytics";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  weight: ["500", "600"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  // Pages set their own title through pageMeta(); "%s | HYBR" is added to it. The homepage keeps the default.
  metadataBase: new URL("https://hybrgroup.net"),
  title: { default: "HYBR | Build Ideas Faster, Smarter", template: "%s | HYBR" },
  description:
    "HYBR helps leaders find clarity, test ideas, and build innovation with purpose.",
  openGraph: {
    description: "HYBR helps leaders find clarity, test ideas, and build innovation with purpose.",
    images: [shareImage],
    siteName: "HYBR",
    title: "HYBR | Build Ideas Faster, Smarter",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    description: "HYBR helps leaders find clarity, test ideas, and build innovation with purpose.",
    images: [shareImage.url],
    title: "HYBR | Build Ideas Faster, Smarter",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contentDrawerScript = `
(() => {
  if (window.__HYBR_CONTENT_DRAWERS__) return;
  const selector = [
    ".figma-content-drop",
    ".insights-content-drop",
    ".webinars-content-drop",
    ".articles-content-drop",
    ".news-content-drop",
    ".who-content-drop",
    ".team-content-drop",
    ".team-tier-drop",
    ".about-content-drop",
    ".what-content-drop",
    ".services-content-drop",
    ".work-content-drop",
    ".impact-content-drop",
    ".careers-content-drop"
  ].join(",");

  window.__HYBR_CONTENT_DRAWERS__ = true;
  const mobileDrawerMedia = "(max-width: 559px)";
  // closed tab peek per Figma frame: 96 (1440), 105 (1280), 70 (800), 58 (390)
  // a page can set its own frame's value with --content-drop-peek on the drawer (e.g. 66px on a 390 frame)
  const closedPeek = (drop) => {
    const own = parseFloat(getComputedStyle(drop).getPropertyValue("--content-drop-peek"));
    if (Number.isFinite(own)) return own;
    // Ntukwasi's content-bar sample (15 Dec, Figma 500:8392): closed, only the round end shows,
    // a half circle as wide as half the drawer's height (77 of a 154 px drawer)
    if (!drop.classList.contains("team-tier-drop")) return drop.offsetHeight / 2;
    const w = window.innerWidth;
    if (w < 560) return 58;
    if (w < 1024) return 70;
    if (w < 1360) return 105;
    return 96;
  };

  // One motion for every drawer at every width (Ntukwasi, 10 Dec: the old one jumped, it was corrected
  // by timers at 120 and 520 ms). The drawer stays where its stylesheet puts it when closed; the script
  // measures that once (and on resize) and moves it with a single transform transition: open = right
  // edge flush with the window, closed = only the tab (closedPeek) showing.
  const layoutDrop = (drop) => {
    const wasOpen = drop.classList.contains("is-content-open");
    drop.style.setProperty("transition", "none", "important");
    drop.style.removeProperty("right");
    drop.style.removeProperty("left");
    drop.classList.remove("is-content-open");
    drop.style.setProperty("transform", "none", "important");

    const rect = drop.getBoundingClientRect();
    if (rect.width > 0) {
      const isMobile = window.matchMedia(mobileDrawerMedia).matches;
      // Figma's drawer outline (corners 1000 / 0 / 800 / 1000, phones 1000 / 0 / 600 / 1000) as Figma draws
      // it: a half-height round left end and a bottom-right curve of 800/1800 (phones 600/1600) of the width.
      if (!drop.classList.contains("team-tier-drop")) {
        const w = drop.offsetWidth;
        const h = drop.offsetHeight;
        const br = Math.min(h, w * (isMobile ? 600 / 1600 : 800 / 1800));
        drop.style.setProperty("border-radius", h / 2 + "px 0 " + br.toFixed(2) + "px " + h / 2 + "px", "important");
      }
      const zoom = window.__HYBR_ZOOM__ || 1;
      const viewportRight = isMobile ? document.documentElement.clientWidth : window.innerWidth;
      const right = getComputedStyle(drop).right;
      drop.style.setProperty("right", right, "important");
      drop.style.setProperty("left", "auto", "important");
      // rects are in screen pixels; the transform is applied inside the zoomed page (fitScript)
      // phones: the open drawer floats 16 px off the screen edge (Figma 233:8607; Ntukwasi, 10 Dec)
      // 17 Dec (Ntukwasi): open, the bar stops short of the screen edge so its tip shows (24 px, the site's
      // image inset), on every page; phones keep 16 px
      const openGap = isMobile ? 16 : 24;
      const openX = (viewportRight - openGap - rect.right) / zoom;
      // Every content drawer closes to its round end (15 Dec sample); the Our Team tier drawer keeps the
      // closed position its page styles give.
      const usePeek = isMobile || !drop.classList.contains("team-tier-drop");
      const closedX = usePeek
        ? (viewportRight + rect.width - closedPeek(drop) * zoom - rect.right) / zoom
        : 0;
      drop.style.setProperty("--drop-x-open", openX + "px");
      drop.style.setProperty("--drop-x-closed", closedX + "px");
    }

    drop.style.removeProperty("transform");
    if (wasOpen) drop.classList.add("is-content-open");
    void drop.offsetWidth;
    drop.style.removeProperty("transition");
  };

  const applyNav = (drop, isOpen) => {
    const isMobile = window.matchMedia(mobileDrawerMedia).matches;
    const nav = drop.querySelector("nav");
    if (
      nav &&
      isMobile &&
      (
        drop.classList.contains("careers-content-drop") ||
        drop.classList.contains("services-content-drop") ||
        drop.classList.contains("work-content-drop")
      )
    ) {
      nav.style.top = "34px";
      nav.style.transform = isOpen ? "translateX(0)" : "translateX(12px)";
    } else if (nav) {
      nav.style.top = "";
      nav.style.transform = "";
    }
  };

  const setOpen = (drop, isOpen) => {
    drop.classList.toggle("is-content-open", isOpen);
    drop.setAttribute("aria-expanded", String(isOpen));
    applyNav(drop, isOpen);
  };

  const closeAll = (except) => {
    document.querySelectorAll(selector).forEach((drop) => {
      if (drop !== except) setOpen(drop, false);
    });
  };

  const prepare = () => {
    document.querySelectorAll(selector).forEach((drop) => {
      if (drop.dataset.contentDrawerReady === "true") return;
      drop.dataset.contentDrawerReady = "true";
      drop.classList.add("site-content-drop");
      setOpen(drop, false);
      layoutDrop(drop);
      if (!drop.hasAttribute("role")) drop.setAttribute("role", "button");
      if (!drop.hasAttribute("tabindex")) drop.tabIndex = 0;
    });
  };

  const onClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const drop = target.closest(selector);
    if (!drop) {
      closeAll();
      return;
    }

    const link = target.closest("a");
    if (link && drop.contains(link) && drop.classList.contains("is-content-open")) {
      window.setTimeout(() => setOpen(drop, false), 120);
      return;
    }

    event.preventDefault();
    const shouldOpen = !drop.classList.contains("is-content-open");
    closeAll(drop);
    setOpen(drop, shouldOpen);
  };

  const onKeydown = (event) => {
    if (event.key === "Escape") {
      closeAll();
      return;
    }

    if (event.key !== "Enter" && event.key !== " ") return;
    const active = document.activeElement instanceof Element ? document.activeElement : null;
    const drop = active?.closest(selector);
    if (!drop || active?.closest("a")) return;

    event.preventDefault();
    const shouldOpen = !drop.classList.contains("is-content-open");
    closeAll(drop);
    setOpen(drop, shouldOpen);
  };

  prepare();
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeydown);
  const relayout = () => {
    document.querySelectorAll(selector).forEach((drop) => layoutDrop(drop));
  };
  window.addEventListener("resize", relayout, { passive: true });
  window.addEventListener("load", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  new MutationObserver(prepare).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
`;

  // Screens 1360-1439 wide (1366 laptops) get the 1440 design scaled to fit instead of full size,
  // like Figma's fit-to-width view (Fawaz, 9 Dec). Runs before first paint and on resize.
  const fitScript = `
(() => {
  const d = document.documentElement;
  const band = window.matchMedia("(min-width: 1360px) and (max-width: 1439px)");
  const fit = () => {
    d.style.zoom = "";
    if (band.matches) {
      const z = d.clientWidth / 1440;
      d.style.zoom = String(z);
      d.style.setProperty("--vw", "14.4px");
      window.__HYBR_ZOOM__ = z;
    } else {
      d.style.removeProperty("--vw");
      window.__HYBR_ZOOM__ = 1;
    }
  };
  fit();
  window.addEventListener("resize", fit);
})();
`;

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${raleway.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: fitScript }} />
      </head>
      <body>
        {/* before SiteInteractions: its effect checks the flag this script sets, so only one drawer handler runs */}
        <ContentDrawers script={contentDrawerScript} />
        <SiteInteractions />
        {children}
        {/* Google Analytics 4, only when NEXT_PUBLIC_GA_ID is set. Page views on client-side
            navigation come from GA's enhanced measurement ("page changes based on browser history"). */}
        {GA_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
