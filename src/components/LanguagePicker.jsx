import { useLanguage } from '../localization/LanguageProvider.jsx';
import { languages } from '../localization/languages.js';

export function LanguagePicker() {
  const { language, t, chooseLanguage } = useLanguage();

  return (
    <select
      className="language-picker"
      aria-label={t('Idioma')}
      value={language}
      onChange={(event) => chooseLanguage?.(event.currentTarget.value)}
    >
      {Object.entries(languages).map(([code, label]) => (
        <option key={code} value={code} lang={code}>
          {label}
        </option>
      ))}
    </select>
  );
}
