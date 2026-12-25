import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Brand } from './Brand';
import { LangSwitch } from './LangSwitch';
import { CookieSettingsButton } from './CookieSettingsButton';
import { serviceLinks, type ServicesLocale } from '@/content/services';
import { SOLUTIONS_TITLE, solutionLinks } from '@/content/solutions';
import { PHONE_DISPLAY, PHONE_TEL_HREF } from '@/lib/contact';

// "Company" column — the pages about semanu and how it works.
const COMPANY_LINKS = [
  { key: 'aboutUs', href: '/about' },
  { key: 'work', href: '/references' },
  { key: 'contact', href: '/contact' },
] as const;

// Legal links live in the bottom bar (kept accessible site-wide).
const LEGAL_LINKS = [
  { key: 'imprint', href: '/legal-notice' },
  { key: 'privacy', href: '/privacy' },
] as const;

const headingCls = 'text-sm text-spark';
const linkCls = 'text-paper/80 transition-colors hover:text-white';

/** Footer: brand header, then four columns: Services, Company, Solutions, Contact.
 *  Legal links + copyright sit in the bottom bar. */
export function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const locale = useLocale();
  const services = serviceLinks((['de', 'fr', 'en', 'es', 'nl'].includes(locale) ? locale : 'de') as ServicesLocale);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="container-site pb-14 pt-12">
        {/* Brand header */}
        <div className="flex flex-col gap-5 border-b border-[var(--line-light)] pb-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <Brand className="text-2xl text-white" />
            <p className="mt-3 text-sm text-paper/70">{t('tagline')}</p>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://www.linkedin.com/company/semanu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SEMANU on LinkedIn"
              className="inline-flex items-center gap-2 text-sm text-paper/80 transition-colors hover:text-spark"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V23h-4V8zm7.5 0h3.77v2.05h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V23h-4v-6.18c0-1.47-.03-3.37-2.05-3.37-2.06 0-2.37 1.6-2.37 3.26V23h-4V8z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Services */}
          <div>
            <h5 className={headingCls}>{t('servicesTitle')}</h5>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h5 className={headingCls}>{t('companyTitle')}</h5>
            <ul className="mt-4 space-y-2 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.key}>
                  <Link href={l.href} className={linkCls}>
                    {tn(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions: landing pages outside the main menu */}
          <div>
            <h5 className={headingCls}>{SOLUTIONS_TITLE[locale] ?? SOLUTIONS_TITLE.en}</h5>
            <ul className="mt-4 space-y-2 text-sm">
              {solutionLinks(locale).map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={linkCls}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className={headingCls}>{t('contactTitle')}</h5>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li>
                <a href="mailto:hello@semanu.eu" className="transition-colors hover:text-white">
                  hello@semanu.eu
                </a>
              </li>
              <li>
                <a href={PHONE_TEL_HREF} className="transition-colors hover:text-white">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                {t('location').split(', ').map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </li>
            </ul>
            <div className="mt-5">
              <h5 className={`mb-2 ${headingCls}`}>{t('langLabel')}</h5>
              <LangSwitch />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar: copyright + legal. The extra bottom padding keeps the links clear of
          the floating WhatsApp button at the end of the page. */}
      <div className="container-site flex flex-col gap-3 border-t border-[var(--line-light)] pb-20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-paper/70">
          © {year} <Brand className="text-white" /> - {t('rights')}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-paper/70">
          {LEGAL_LINKS.map((l) => (
            <li key={l.key}>
              <Link href={l.href} className="transition-colors hover:text-white">
                {t(`legal.${l.key}`)}
              </Link>
            </li>
          ))}
          <li>
            <CookieSettingsButton>{t('legal.cookieSettings')}</CookieSettingsButton>
          </li>
        </ul>
      </div>
    </footer>
  );
}
