import translations from '../data/translations.json';

export function getTranslation(lang = 'ru', key) {
  return translations[lang]?.[key] || translations['ru'][key] || key;
}

export function getCurrentLanguage(url) {
  const match = url.pathname.match(/^\/([a-z]{2})\//);
  return match ? match[1] : 'ru';
}

export function getLocalizedPath(path, lang = 'ru') {
  if (lang === 'ru') return path;
  return `/${lang}${path}`;
}

export function removeLanguageFromPath(path) {
  return path.replace(/^\/[a-z]{2}/, '') || '/';
}

export const supportedLanguages = ['ru', 'kk', 'uk', 'be'];

export const languageNames = {
  'ru': 'Русский',
  'kk': 'Қазақша', 
  'uk': 'Українська',
  'be': 'Беларуская'
};