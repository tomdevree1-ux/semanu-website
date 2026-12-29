// Copy for embedded demo configurators: the title above it (TryMeSection)
// and the try-me activation layer (TryMeEmbed).

export type ConfLocale = 'de' | 'fr' | 'en' | 'es' | 'nl';

export const TRY_ME: Record<ConfLocale, { title: string; text: string; button: string }> = {
  nl: {
    title: 'Probeer hieronder zelf onze 3D\u2011configurator',
    text: 'Stel een product samen en draai het rond: alles past zich meteen aan.',
    button: 'Probeer het zelf',
  },
  en: {
    title: 'Try our 3D configurator yourself below',
    text: 'Put a product together and turn it around: everything updates as you go.',
    button: 'Try me',
  },
  de: {
    title: 'Testen Sie unseren 3D\u2011Konfigurator gleich hier',
    text: 'Stellen Sie ein Produkt zusammen und drehen Sie es: alles passt sich sofort an.',
    button: 'Selbst ausprobieren',
  },
  fr: {
    title: 'Essayez vous-même notre configurateur 3D ci-dessous',
    text: 'Composez un produit et faites-le pivoter : tout s’adapte aussitôt.',
    button: 'Essayez-le',
  },
  es: {
    title: 'Pruebe usted mismo nuestro configurador 3D aquí abajo',
    text: 'Configure un producto y gírelo: todo se adapta al instante.',
    button: 'Pruébelo',
  },
};

/** Tab title of the cabinet demo page (/demo/cabinets). */
export const DEMO_TITLE: Record<string, string> = {
  nl: 'Demo: stel een kast op maat samen in 3D',
  en: 'Demo: design a made to measure cabinet in 3D',
  de: 'Demo: Schrank nach Maß in 3D gestalten',
  fr: 'Démo : composer une armoire sur mesure en 3D',
  es: 'Demo: diseñe un armario a medida en 3D',
};
