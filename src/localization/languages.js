export const defaultLanguage = 'pt-BR';

export const languages = {
  'pt-BR': 'Português (Brasil)',
  en: 'English',
  es: 'Español',
  pl: 'Polski',
  vi: 'Tiếng Việt',
};

const storageKey = 'giovanni-guide-language';

export function isLanguage(value) {
  return Object.hasOwn(languages, value);
}

export function browserStorage() {
  try {
    return globalThis.window?.localStorage;
  } catch {
    return undefined;
  }
}

export function readLanguage(storage) {
  try {
    const saved = storage?.getItem(storageKey);
    return isLanguage(saved) ? saved : defaultLanguage;
  } catch {
    return defaultLanguage;
  }
}

export function saveLanguage(storage, language) {
  if (!isLanguage(language)) return;
  try {
    storage?.setItem(storageKey, language);
  } catch {
    // A escolha continua valendo enquanto a página estiver aberta.
  }
}
