import en from "../locales/en.json";
import fr from "../locales/fr.json";

export const LANGUAGES = ["en", "fr"] as const;
export type Language = (typeof LANGUAGES)[number];

// Messages requires every key of both files, so a key missing from either
// locale fails the type check on `messages` below.
export type Messages = typeof en & typeof fr;

export const messages: Record<Language, Messages> = { en, fr };

// Each language is named in itself, whatever the current language.
export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  fr: "Français",
};

const STORAGE_KEY = "language";

function isLanguage(value: unknown): value is Language {
  return LANGUAGES.includes(value as Language);
}

export function storeLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage can be unavailable (private mode); the switch still works for this visit.
  }
}

function browserLanguage(): Language {
  return /^fr\b/i.test(navigator.language) ? "fr" : "en";
}

// The inline script in index.html sets <html lang> before first paint from
// the stored choice or the browser language; read it back from there.
export function initialLanguage(): Language {
  const value = document.documentElement.lang;
  return isLanguage(value) ? value : browserLanguage();
}

// Replaces {placeholders} in a message, e.g. "{name} GitHub repository".
export function format(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? values[key] : match,
  );
}
