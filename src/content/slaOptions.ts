// The two service levels of SEMANU as an answer in the price builders. The ERP and the 3D
// configurator show the same ones (Tom, 31 December 2026).
export type Hosting = 'essential' | 'premium' | 'self';
export type HostingOption = { id: Hosting; name: string; text: string; points?: string[] };

export const SLA_OPTIONS: Record<'nl' | 'en' | 'de' | 'fr' | 'es', HostingOption[]> = {
  nl: [
    { id: 'essential', name: 'Ja, met SLA Essential', text: 'Hosting in de EU, back-ups, beveiligingsupdates en onderhoud.', points: ['Bereikbaar op werkdagen van 9:00 tot 16:00', 'Reactie binnen 48 uur', 'Oplossing binnen 5 werkdagen'] },
    { id: 'premium', name: 'Ja, met SLA Premium', text: 'Alles van Essential, met snellere hulp en ook in het weekend.', points: ['Bereikbaar 7 op 7 van 9:00 tot 18:00', 'Reactie binnen 4 uur', 'Oplossing binnen 24 uur'] },
  ],
  en: [
    { id: 'essential', name: 'Yes, with SLA Essential', text: 'Hosting in the EU, backups, security updates and maintenance.', points: ['Available on working days from 9:00 to 16:00', 'Response within 48 hours', 'Solution within 5 working days'] },
    { id: 'premium', name: 'Yes, with SLA Premium', text: 'Everything in Essential, with faster help and also at the weekend.', points: ['Available 7 days a week from 9:00 to 18:00', 'Response within 4 hours', 'Solution within 24 hours'] },
  ],
  de: [
    { id: 'essential', name: 'Ja, mit SLA Essential', text: 'Hosting in der EU, Backups, Sicherheitsupdates und Wartung.', points: ['Erreichbar an Werktagen von 9:00 bis 16:00 Uhr', 'Reaktion innerhalb von 48 Stunden', 'Lösung innerhalb von 5 Werktagen'] },
    { id: 'premium', name: 'Ja, mit SLA Premium', text: 'Alles aus Essential, mit schnellerer Hilfe und auch am Wochenende.', points: ['Erreichbar an 7 Tagen pro Woche von 9:00 bis 18:00 Uhr', 'Reaktion innerhalb von 4 Stunden', 'Lösung innerhalb von 24 Stunden'] },
  ],
  fr: [
    { id: 'essential', name: 'Oui, avec SLA Essential', text: 'Hébergement dans l’UE, sauvegardes, mises à jour de sécurité et maintenance.', points: ['Disponible les jours ouvrables de 9h à 16h', 'Réponse sous 48 heures', 'Solution sous 5 jours ouvrables'] },
    { id: 'premium', name: 'Oui, avec SLA Premium', text: 'Tout le contenu d’Essential, avec une aide plus rapide et aussi le week-end.', points: ['Disponible 7 jours sur 7 de 9h à 18h', 'Réponse sous 4 heures', 'Solution sous 24 heures'] },
  ],
  es: [
    { id: 'essential', name: 'Sí, con SLA Essential', text: 'Alojamiento en la UE, copias de seguridad, actualizaciones de seguridad y mantenimiento.', points: ['Disponible en días laborables de 9:00 a 16:00', 'Respuesta en 48 horas', 'Solución en 5 días laborables'] },
    { id: 'premium', name: 'Sí, con SLA Premium', text: 'Todo lo de Essential, con ayuda más rápida y también el fin de semana.', points: ['Disponible los 7 días de 9:00 a 18:00', 'Respuesta en 4 horas', 'Solución en 24 horas'] },
  ],
};
