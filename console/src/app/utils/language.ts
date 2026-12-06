export const supportedLanguages = [
  'vi',
  'zh-TW',
  'de',
  'en',
  'es',
  'fr',
  'id',
  'it',
  'ja',
  'pl',
  'zh',
  'bg',
  'pt',
  'mk',
  'cs',
  'ru',
  'nl',
  'sv',
  'hu',
  'ko',
  'ro',
  'tr',
  'uk',
  'ar',
];
export const supportedLanguagesRegexp: RegExp = /^(?:vi|zh-TW|de|en|es|fr|id|it|ja|pl|zh|bg|pt|mk|cs|ru|nl|sv|hu|ko|ro|tr|uk|ar)$/i;
export const fallbackLanguage: string = 'en';

/** Map browser/profile language tags to an available console locale. */
export function resolveConsoleLanguage(tag?: string): string | undefined {
  const normalized = tag?.trim().toLowerCase();
  if (!normalized) return undefined;
  if (/^zh-(?:hant(?:-|$)|tw(?:-|$)|hk(?:-|$)|mo(?:-|$))/.test(normalized)) return 'zh-TW';
  return supportedLanguages.find((code) => code.toLowerCase() === normalized)
    ?? supportedLanguages.find((code) => code.toLowerCase() === normalized.split('-')[0]);
}
