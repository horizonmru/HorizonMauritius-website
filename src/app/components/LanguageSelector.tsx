import { Globe } from "lucide-react";
import { useLocation } from "react-router-dom";
import { languages } from "../i18n/languages";
import type { Language } from "../i18n/languages";
import { getLanguage } from "../i18n/getLanguage";
import { localizedRoutes } from "../i18n/routes";
import { navigationTranslations } from "../i18n/navigation";

const enabledLanguages: Language[] = ["en", "fr", "de"];

export function LanguageSelector() {
  const location = useLocation();
  const currentLanguage = getLanguage(location.pathname);

  const normalize = (path: string) =>
    path.replace(/\/+$/, "") || "/";

  const currentRoute = Object.values(localizedRoutes).find(
    (route) =>
      normalize(route[currentLanguage]) ===
      normalize(location.pathname)
  );

  const availableLanguages = languages.filter(
    (language) => enabledLanguages.includes(language.code)
  );

  if (availableLanguages.length < 2) {
    return null;
  }

  return (
    <div
      className="horizon-language-selector" role="group"
      aria-label={
        navigationTranslations[currentLanguage].language
      }
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        whiteSpace: "nowrap",
      }}
    >
      <Globe className="horizon-language-globe"
        size={16}
        aria-hidden="true"
        style={{ color: "#F5F3EB" }}
      />

      {availableLanguages.map((language) => (
        <a
          key={language.code}
          href={
            currentRoute?.[language.code] ??
            localizedRoutes.home[language.code]
          }
          lang={language.code}
          hrefLang={language.code}
          aria-label={language.name}
          aria-current={
            currentLanguage === language.code
              ? "true"
              : undefined
          }
          title={language.name}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.78rem",
            fontWeight:
              currentLanguage === language.code ? 700 : 500,
            color:
              currentLanguage === language.code
                ? "#E58A32"
                : "#F5F3EB",
            textDecoration: "none",
          }}
        >
          {language.label}
        </a>
      ))}
    </div>
  );
}