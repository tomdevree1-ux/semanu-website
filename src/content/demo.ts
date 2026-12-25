// Copy for embedded demo configurators: the try-me activation layer (TryMeEmbed).

export type ConfLocale = 'de' | 'fr' | 'en' | 'es' | 'nl';

export const TRY_ME: Record<ConfLocale, { button: string }> = {
  nl: { button: 'Probeer het zelf' },
  en: { button: 'Try me' },
  de: { button: 'Selbst ausprobieren' },
  fr: { button: 'Essayez-le' },
  es: { button: 'Pruébelo' },
};
