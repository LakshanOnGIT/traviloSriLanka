// Sitemap and robots.txt, generated after `next build` (see package.json "build").
// AI search crawlers are named and allowed on purpose: we want ChatGPT, Perplexity, Claude,
// Gemini, Copilot and Apple to read and cite the travel guides.
const AI_AND_SEARCH_BOTS = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Applebot',
  'Applebot-Extended',
  'DuckDuckBot',
  'YandexBot',
  'meta-externalagent',
  'CCBot',
];

// Guides and booking pages matter most; legal pages least.
const priorityFor = (path) => {
  if (path === '/') return 1.0;
  if (['/beach-parties', '/transfers', '/sri-lanka-travel-guide', '/best-time-to-visit-sri-lanka', '/destinations', '/fair-prices', '/gems-and-spices'].includes(path)) return 0.9;
  if (path.startsWith('/tours/') || path.startsWith('/transfers/') || path.startsWith('/destinations/') || path.startsWith('/best-time-to-visit-sri-lanka/')) return 0.8;
  if (path.startsWith('/beach-parties/')) return 0.7;
  if (['/privacy', '/terms'].includes(path)) return 0.2;
  return 0.6;
};

// Languages (keep equal to lib/i18n/config.ts). Pages are built as /en/…, /de/…; English is served
// at the root, and only TRANSLATED pages exist in the other languages.
const SITE_URL = 'https://www.travilosrilanka.com';
const LOCALES = ['en', 'de', 'ru', 'fr', 'pl'];
const TRANSLATED = ['/', '/transfers', '/beach-parties', '/fair-prices', '/about'];
const inLocale = (locale, base) => (locale === 'en' ? base : `/${locale}${base === '/' ? '' : base}`);

/** "/de/transfers" -> { locale: 'de', base: '/transfers' }. */
const split = (path) => {
  const [, first, ...rest] = path.split('/');
  if (!LOCALES.includes(first)) return { locale: 'en', base: path };
  return { locale: first, base: `/${rest.join('/')}`.replace(/\/$/, '') || '/' };
};

module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  exclude: ['/api/*', '/404', '/llms.txt', '/*/social', '/social', '/_not-found', '/*/_not-found'],
  transform: async (config, path) => {
    const { locale, base } = split(path);
    const translated = TRANSLATED.includes(base);
    if (base === '/social' || (locale !== 'en' && !translated)) return null;
    return {
      loc: inLocale(locale, base),
      changefreq: base === '/beach-parties' ? 'daily' : 'weekly',
      priority: priorityFor(base),
      lastmod: new Date().toISOString(),
      alternateRefs: translated
        ? [
            ...LOCALES.map((l) => ({ href: `${SITE_URL}${inLocale(l, base)}`, hreflang: l, hrefIsAbsolute: true })),
            { href: `${SITE_URL}${base}`, hreflang: 'x-default', hrefIsAbsolute: true },
          ]
        : [],
    };
  },
  robotsTxtOptions: {
    policies: [
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: '/api/' })),
      { userAgent: '*', allow: '/', disallow: '/api/' },
    ],
  },
};
