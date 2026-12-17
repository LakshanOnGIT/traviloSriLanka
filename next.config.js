// Security headers for every response. No Content-Security-Policy yet: Google Analytics and
// Next.js inline scripts would need nonces, and a wrong policy breaks the page silently.
const securityHeaders = [
  // Browsers stay on https for a year after their first visit. No includeSubDomains or preload: cPanel
  // subdomains (mail., webmail.) must not be forced onto https by this site, and preload is hard to undo.
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
];

// Google "write a review" link, same as GOOGLE_REVIEW_URL in lib/reviews.ts (a test checks they match).
// travilosrilanka.com/review is short enough to say to a guest or print on a card in the van.
const GOOGLE_REVIEW_URL = 'https://g.page/r/CZEu3axFbM4HECE/review';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  compress: true,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // Temporary (302), so the address can point somewhere new if the Google link ever changes.
  async redirects() {
    return [{ source: '/review', destination: GOOGLE_REVIEW_URL, permanent: false }];
  },
};

module.exports = nextConfig;
