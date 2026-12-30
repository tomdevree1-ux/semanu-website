/** Today in Brussels as YYYY-MM-DD: the calendar of every planned publication. */
export const today = (): string => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(new Date());
