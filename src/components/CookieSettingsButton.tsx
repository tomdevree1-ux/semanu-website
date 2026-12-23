'use client';

/** Footer button that reopens the cookie banner, so a choice can always be changed. */
export function CookieSettingsButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="cursor-pointer transition-colors hover:text-white"
      onClick={() => window.dispatchEvent(new Event('semanu-cookie-settings'))}
    >
      {children}
    </button>
  );
}
