import { createContext, Fragment, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { browserStorage, defaultLanguage, isLanguage, readLanguage, saveLanguage } from './languages.js';
import earlyMessages from './early.js';
import middleMessages from './middle.js';
import lateMessages from './late.js';
import shellMessages from './shell.js';
import videoMessages from './video.js';
import finaleMessages from './finale.js';
import overlayMessages from './overlays.js';
import airshipMessages from './airship.js';

const translationColumn = { en: 0, es: 1, pl: 2, vi: 3 };
const messages = {
  ...shellMessages,
  ...earlyMessages,
  ...middleMessages,
  ...lateMessages,
  ...videoMessages,
  ...finaleMessages,
  ...overlayMessages,
  ...airshipMessages,
};

const pageTitle = 'Giovanni’s Return Quest · Guia da comunidade';
const pageDescription =
  'Guia da Giovanni’s Return Quest no PokeXGames. Consulte os dez NPCs, as dungeons do Mt. Silver, os duelos da Liga de Johto e a rota do Celebi.';

function translator(language) {
  function getMessage(source) {
    return messages[source]?.[translationColumn[language]] ?? source;
  }

  function t(source, values = {}) {
    return getMessage(source).replace(/\{(\w+)\}/g, (placeholder, name) => values[name] ?? placeholder);
  }

  t.rich = (source, ...nodes) =>
    getMessage(source)
      .split(/\{(\d+)\}/)
      .map((part, index) => (index % 2 === 0 ? part : <Fragment key={part}>{nodes[Number(part)]}</Fragment>));

  return t;
}

const LanguageContext = createContext({ language: defaultLanguage, t: translator(defaultLanguage) });

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children, storage = browserStorage() }) {
  const [language, setLanguage] = useState(() => readLanguage(storage));
  const t = useMemo(() => translator(language), [language]);

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.title = t(pageTitle);
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(pageDescription));
  }, [language, t]);

  function chooseLanguage(nextLanguage) {
    if (!isLanguage(nextLanguage)) return;
    setLanguage(nextLanguage);
    saveLanguage(storage, nextLanguage);
  }

  return <LanguageContext.Provider value={{ language, t, chooseLanguage }}>{children}</LanguageContext.Provider>;
}
