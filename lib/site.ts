// Business facts and schema.org helpers shared by every page, so search engines and AI
// assistants see one consistent description of Travilo.
import { TRAVILO_WHATSAPP } from './enquiry';
import { m } from './i18n/mark';

export const SITE_URL = 'https://www.travilosrilanka.com';

export const BUSINESS = {
  name: 'Travilo Sri Lanka',
  phone: `+${TRAVILO_WHATSAPP}`,
  email: 'info@travilosrilanka.com',
  instagram: 'https://www.instagram.com/travilosrilanka',
  facebook: 'https://www.facebook.com/profile.php?id=61585594491409',
  logo: `${SITE_URL}/images/travilo-logo.png`,
  /** Operating base. */
  base: 'Matara, Southern Province, Sri Lanka',
  /** Full postal address, shown on /about and in search data once filled in (SLTDA expects one). */
  address: '',
  /** SLTDA registration number, shown on /about, the footer and quotes once issued (Tourism Act s.48(9)). */
  sltdaNumber: '',
  /** Shown to visitors as t(BUSINESS.replyHours). */
  replyHours: m('7 am to 9 pm, Sri Lanka time'),
  /** Organisation data for search engines; stays English. */
  description:
    'Sri Lankan travel company offering private tours with a driver, Colombo airport transfers, tailor-made itineraries and beach party nights on the south coast, plus free fair-price and travel guides.',
} as const;

export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

type Ld = Record<string, unknown>;

export function organizationLd(): Ld {
  return {
    '@type': 'TravelAgency',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: SITE_URL,
    logo: BUSINESS.logo,
    image: BUSINESS.logo,
    description: BUSINESS.description,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    address: {
      '@type': 'PostalAddress',
      ...(BUSINESS.address ? { streetAddress: BUSINESS.address } : {}),
      addressLocality: 'Matara',
      addressRegion: 'Southern Province',
      addressCountry: 'LK',
    },
    areaServed: { '@type': 'Country', name: 'Sri Lanka' },
    knowsLanguage: ['en'],
    sameAs: [BUSINESS.instagram, BUSINESS.facebook],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      contactType: 'customer service',
      availableLanguage: ['English'],
    },
  };
}

/** The site as a whole. inLanguage: the language of the page it is shown on (default English). */
export function websiteLd(inLanguage = 'en'): Ld {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BUSINESS.name,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage,
  };
}

/**
 * BreadcrumbList with a Home item first. On a translated page pass the translated home name and
 * the home page in that language: breadcrumbLd(items, { home: t('Home'), homePath: href('/') }).
 */
export function breadcrumbLd(
  items: { name: string; path: string }[],
  { home = 'Home', homePath = '/' }: { home?: string; homePath?: string } = {},
): Ld {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: home, path: homePath }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]): Ld {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** One <script type="application/ld+json"> body holding several schema.org nodes. */
export function ldGraph(...nodes: (Ld | null | undefined | false)[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) }).replace(/</g, '\\u003c');
}
