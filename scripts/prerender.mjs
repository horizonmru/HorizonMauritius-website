import { chromium } from "playwright";
import { preview } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { localizedRoutes } from "../src/app/i18n/routes.ts";

const domain = "https://www.horizonmru.com";
const outputDir = path.resolve(
  process.argv.includes("--production") ? "dist" : "dist-prerender-test"
);
const routes = Object.values(localizedRoutes).flatMap(group =>
  Object.entries(group).map(([language, route]) => ({
    language,
    route,
    group,
  }))
);

let server;
let browser;

try {
  console.log(`Preparing ${routes.length} routes...`);

  server = await preview({
    configFile: "vite.figma.config.ts",
    preview: {
      host: "127.0.0.1",
      port: 4175,
      strictPort: true,
      open: false,
    },
  });

  const useServerlessChromium =
    process.env.VERCEL === "1" &&
    process.platform === "linux";

  if (useServerlessChromium) {
    const { default: serverlessChromium } =
      await import("@sparticuz/chromium");

    console.log("[Browser] Vercel serverless Chromium");

    browser = await chromium.launch({
      executablePath: await serverlessChromium.executablePath(),
      args: serverlessChromium.args,
      headless: true,
    });
  } else {
    console.log("[Browser] Standard Playwright Chromium");

    browser = await chromium.launch({
      channel: "chromium",
      headless: true,
    });
  }

  const snapshots = [];

  for (const { language, route, group } of routes) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });

    try {
      const response = await page.goto(
        `http://127.0.0.1:4175${route}`,
        { waitUntil: "domcontentloaded", timeout: 60000 }
      );

      if (!response || !response.ok()) {
        throw new Error(`HTTP failure: ${route}`);
      }

      await page.waitForFunction(
        ({ language, canonical, alternates }) => {
          const root = document.querySelector("#root");
          const links = Array.from(
            document.querySelectorAll('link[rel="alternate"][hreflang]')
          );

          return (
            document.documentElement.lang === language &&
            document.title.trim().length > 0 &&
            Boolean(document.querySelector(
              'meta[name="description"]'
            )?.content.trim()) &&
            document.querySelector(
              'link[rel="canonical"]'
            )?.href === canonical &&
            document.querySelectorAll(
              'link[rel="canonical"]'
            ).length === 1 &&
            document.querySelectorAll("h1").length === 1 &&
            root?.innerText.trim().length > 100 &&
            links.length === 4 &&
            Object.entries(alternates).every(([lang, url]) =>
              links.some(link =>
                link.hreflang === lang && link.href === url
              )
            )
          );
        },
        {
          language,
          canonical: domain + route,
          alternates: {
            en: domain + group.en,
            fr: domain + group.fr,
            de: domain + group.de,
            "x-default": domain + group.en,
          },
        },
        { timeout: 30000 }
      );

      const imageByRoute = {
        "/": "home.jpg",
        "/le-morne-mountain-trekking": "le-morne.jpg",
        "/7-cascades-trekking": "7-cascades-trekking.jpg",
        "/7-cascades-canyoning": "7-cascades-canyoning.jpg",
        "/pieter-both-trekking": "pieter-both.jpg",
        "/500-feet-waterfall-canyoning": "500-feet-canyoning.jpg",
        "/500-feet-waterfall-trekking": "500-feet-trekking.jpg",
        "/piton-de-la-petite-riviere-noire": "black-river-peak.jpg",
        "/corps-de-garde-sunset-trekking": "corps-de-garde.jpg",
      };

      const locales = {
        en: "en_US",
        fr: "fr_FR",
        de: "de_DE",
      };

      const image = imageByRoute[group.en];

      if (!image) {
        throw new Error(`Missing Open Graph image mapping: ${route}`);
      }

      const expectedOpenGraph = {
        "og:type": "website",
        "og:site_name": "HorizonMRU",
        "og:url": domain + route,
        "og:image": `${domain}/og/${image}`,
        "og:image:width": "1200",
        "og:image:height": "630",
        "og:image:type": "image/jpeg",
        "og:locale": locales[language],
      };

      const expectedLocales = Object.entries(locales)
        .filter(([lang]) => lang !== language)
        .map(([, locale]) => locale);

      await page.waitForFunction(
        ({ expectedOpenGraph, expectedLocales }) => {
          const tags = Array.from(
            document.head.querySelectorAll('meta[property^="og:"]')
          );

          const values = (property) =>
            tags
              .filter(tag => tag.getAttribute("property") === property)
              .map(tag => tag.content);

          const expected = {
            ...expectedOpenGraph,
            "og:title": document.title.trim(),
            "og:description": document.querySelector(
              'meta[name="description"]'
            )?.content.trim(),
          };

          const primaryValid = Object.entries(expected).every(
            ([property, value]) => {
              const actual = values(property);
              return Boolean(value) &&
                actual.length === 1 &&
                actual[0] === value;
            }
          );

          const alternateLocales = values("og:locale:alternate");

          return (
            tags.length === 12 &&
            primaryValid &&
            alternateLocales.length === 2 &&
            expectedLocales.every(locale =>
              alternateLocales.includes(locale)
            )
          );
        },
        { expectedOpenGraph, expectedLocales },
        { timeout: 15000 }
      );

      const imageResponse = await page.request.get(
        `http://127.0.0.1:4175/og/${image}`
      );

      if (
        !imageResponse.ok() ||
        !imageResponse.headers()["content-type"]?.includes("image/jpeg")
      ) {
        throw new Error(`Open Graph image unavailable: ${route}`);
      }

      console.log(`[OG PASS] ${route}`);

      await page.evaluate(() => document.fonts.ready);

      const html = await page.content();
      const relativeRoute = route.replace(/^\/+|\/+$/g, "");
   const isProduction = process.argv.includes("--production");

const destination =
  isProduction && !route.endsWith("/")
    ? path.join(outputDir, `${relativeRoute}.html`)
    : path.join(outputDir, relativeRoute, "index.html");

      snapshots.push({ destination, html });

      console.log(
        `[PASS ${snapshots.length}/${routes.length}] ${route}`
      );
    } finally {
      await page.close();
    }
  }

  for (const { destination, html } of snapshots) {
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, html, "utf8");
  }

  console.log(`SUCCESS: ${snapshots.length} HTML pages generated.`);
  console.log(`Output: ${outputDir}`);

} catch (error) {
  console.error("PRERENDER FAILED:", error);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  if (server) {
    await new Promise(resolve => server.httpServer.close(resolve));
  }
}
