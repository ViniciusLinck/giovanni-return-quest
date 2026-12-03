import { useEffect, useRef } from 'react';
import brazil from '../../assets/flags/br.svg';
import spain from '../../assets/flags/es.svg';
import poland from '../../assets/flags/pl.svg';
import unitedStates from '../../assets/flags/us.svg';
import vietnam from '../../assets/flags/vn.svg';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { languages } from '../localization/languages.js';

const flags = { 'pt-BR': brazil, en: unitedStates, es: spain, pl: poland, vi: vietnam };

function Flag({ language }) {
  return <img className="language-flag" src={flags[language]} alt="" width="18" height="12" loading="lazy" />;
}

export function LanguagePicker() {
  const { language, t, chooseLanguage } = useLanguage();
  const picker = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (picker.current.open && !picker.current.contains(event.target)) picker.current.open = false;
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, []);

  function closeAndFocusTrigger() {
    picker.current.open = false;
    trigger.current.focus({ preventScroll: true });
  }

  return (
    <details
      className="language-picker"
      ref={picker}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !picker.current.open) return;
        event.preventDefault();
        closeAndFocusTrigger();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) picker.current.open = false;
      }}
    >
      <summary ref={trigger} className="language-picker-trigger" aria-label={`${t('Idioma')}: ${languages[language]}`}>
        <Flag language={language} />
        <span lang={language}>{languages[language]}</span>
      </summary>
      <ul className="language-picker-options">
        {Object.entries(languages).map(([code, label]) => (
          <li key={code}>
            <button
              className="language-picker-option"
              type="button"
              lang={code}
              aria-current={code === language || undefined}
              onClick={() => {
                chooseLanguage?.(code);
                closeAndFocusTrigger();
              }}
            >
              <Flag language={code} />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
