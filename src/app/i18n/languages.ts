export type Language = "en" | "fr" | "de";

export const defaultLanguage: Language = "en";

export const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "de", label: "DE", name: "Deutsch" },
] as const;