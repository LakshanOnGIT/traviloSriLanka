import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, isLocale } from '@/lib/i18n/config';

// One address for the whole site: https://www.travilosrilanka.com. The bare domain
// (travilosrilanka.com) gets a permanent redirect so search engines see one copy of each page.
// http → https is done by the server (cPanel → Domains → Force HTTPS Redirect), not here: the
// protocol a proxy reports can't be trusted from code and a mistake would loop.
const CANONICAL_HOST = 'www.travilosrilanka.com';
const BARE_HOST = 'travilosrilanka.com';

// English pages keep their addresses (/transfers) but are built under app/[locale] as /en/…;
// this maps one to the other. /de/…, /ru/…, /fr/… and /pl/… pass straight through.
// Nobody is redirected by browser language: the language switcher and the suggestion bar offer it.
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  const host = (req.headers.get('host') ?? '').split(':')[0].toLowerCase();
  if (host === BARE_HOST) {
    return NextResponse.redirect(`https://${CANONICAL_HOST}${pathname}${search}`, 301);
  }

  // Files (sitemap.xml, robots.txt, images) and llms.txt are served as they are.
  if (pathname === '/llms.txt' || /\.[\w]+$/.test(pathname)) return NextResponse.next();

  const first = pathname.split('/')[1];

  // /en/transfers is the same page as /transfers: one address only.
  if (first === DEFAULT_LOCALE) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }
  if (isLocale(first)) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Not API routes (Meta posts the WhatsApp webhook and must never be redirected) or Next.js files.
  matcher: ['/((?!api/|_next/).*)'],
};
