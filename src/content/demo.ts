// Copy for embedded demo configurators: the try-me activation layer (TryMeEmbed).
// Quote requests and orders are not processed.

export type ConfLocale = 'de' | 'fr' | 'en' | 'es' | 'nl';

export const TRY_ME: Record<ConfLocale, { button: string; text: string }> = {
  nl: { button: 'Probeer het zelf', text: 'Demo: offerteaanvragen en bestellingen worden niet verwerkt.' },
  en: { button: 'Try me', text: 'Demo: quote requests and orders are not processed.' },
  de: { button: 'Selbst ausprobieren', text: 'Demo: Angebotsanfragen und Bestellungen werden nicht verarbeitet.' },
  fr: { button: 'Essayez-le', text: 'Démo : les demandes de devis et les commandes ne sont pas traitées.' },
  es: { button: 'Pruébelo', text: 'Demo: las solicitudes de presupuesto y los pedidos no se procesan.' },
};
