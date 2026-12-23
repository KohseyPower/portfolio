import { useI18n } from "../i18n/context";
import { LANGUAGE_NAMES, LANGUAGES } from "../i18n/locales";
import * as Styled from "./LanguageSwitcher.styled";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();

  return (
    <Styled.Group role="group" aria-label={t.language.label}>
      {LANGUAGES.map((code) => (
        <Styled.Option
          key={code}
          type="button"
          lang={code}
          aria-label={LANGUAGE_NAMES[code]}
          title={LANGUAGE_NAMES[code]}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
        >
          {code.toUpperCase()}
        </Styled.Option>
      ))}
    </Styled.Group>
  );
}
