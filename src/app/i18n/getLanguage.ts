import { defaultLanguage } from "./languages";
import type { Language } from "./languages";

export function getLanguage(pathname: string): Language {
  const segment = pathname.split("/")[1];

  if (segment === "fr") {
    return "fr";
  }

  if (segment === "de") {
    return "de";
  }

  return defaultLanguage;
}