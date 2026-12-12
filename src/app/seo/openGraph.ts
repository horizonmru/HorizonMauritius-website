import { localizedRoutes } from "../i18n/routes";
import { getLanguage } from "../i18n/getLanguage";

const baseUrl = "https://www.horizonmru.com";

const imageByPage: Record<keyof typeof localizedRoutes, string> = {
  home: "home.jpg",
  leMorne: "le-morne.jpg",
  sevenCascadesTrekking: "7-cascades-trekking.jpg",
  sevenCascadesCanyoning: "7-cascades-canyoning.jpg",
  pieterBoth: "pieter-both.jpg",
  fiveHundredFeetCanyoning: "500-feet-canyoning.jpg",
  fiveHundredFeetTrekking: "500-feet-trekking.jpg",
  pitonPetiteRiviereNoire: "black-river-peak.jpg",
  corpsDeGarde: "corps-de-garde.jpg",
};

const locales = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
} as const;

const normalizePath = (path: string) =>
  path.replace(/\/+$/, "") || "/";

export function updateOpenGraph(pathname: string) {
  const language = getLanguage(pathname);
  const currentPath = normalizePath(pathname);

  const pageKey = (
    Object.keys(localizedRoutes) as Array<keyof typeof localizedRoutes>
  ).find((key) =>
    Object.values(localizedRoutes[key]).some(
      (route) => normalizePath(route) === currentPath
    )
  );

  if (!pageKey) return;

  const canonicalUrl =
    baseUrl + localizedRoutes[pageKey][language];

  const title = document.title.trim();

  const description =
    document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    )?.content.trim();

  const canonical =
    document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    )?.href;

  if (!title || !description || canonical !== canonicalUrl) {
    return;
  }

  document.head
    .querySelectorAll('meta[property^="og:"]')
    .forEach((meta) => meta.remove());

  const addMeta = (property: string, content: string) => {
    const meta = document.createElement("meta");
    meta.setAttribute("property", property);
    meta.content = content;
    document.head.appendChild(meta);
  };

  addMeta("og:type", "website");
  addMeta("og:site_name", "HorizonMRU");
  addMeta("og:title", title);
  addMeta("og:description", description);
  addMeta("og:url", canonicalUrl);
  addMeta("og:image", `${baseUrl}/og/${imageByPage[pageKey]}`);
  addMeta("og:image:width", "1200");
  addMeta("og:image:height", "630");
  addMeta("og:image:type", "image/jpeg");
  addMeta("og:locale", locales[language]);

  (Object.keys(locales) as Array<keyof typeof locales>)
    .filter((locale) => locale !== language)
    .forEach((locale) => {
      addMeta("og:locale:alternate", locales[locale]);
    });
}