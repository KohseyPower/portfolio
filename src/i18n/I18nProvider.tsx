import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { I18nContext } from "./context";
import {
  initialLanguage,
  messages,
  storeLanguage,
  type Language,
} from "./locales";

export default function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    storeLanguage(next);
    setLanguageState(next);
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, t: messages[language] }),
    [language, setLanguage],
  );

  return <I18nContext value={value}>{children}</I18nContext>;
}
