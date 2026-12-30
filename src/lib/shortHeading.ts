/** A chapter title short enough for the menu beside the page: what stands before the colon or after the first question mark goes. */
export function shortHeading(text: string): string {
  const [question] = text.match(/^.{8,}?\?(?=\s)/) ?? [];
  if (question) return question;
  const [before] = text.split(/\s?:\s/);
  return before.length >= 8 && before !== text ? before : text;
}
