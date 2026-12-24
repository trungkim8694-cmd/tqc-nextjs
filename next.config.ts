import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  // DEC-066 (Vnjpindex): Aka-pla brand merged into VNJPINDEX.
  // Legacy /b2b-supply pages permanently (301) redirect to the new /vnjpindex service page.
  // Mirrors public/_redirects for non-Cloudflare-Pages runtimes (standalone server).
  async redirects() {
    return [
      { source: '/b2b-supply', destination: '/ja/vnjpindex', statusCode: 301 },
      { source: '/ja/b2b-supply', destination: '/ja/vnjpindex', statusCode: 301 },
      { source: '/en/b2b-supply', destination: '/en/vnjpindex', statusCode: 301 },
      { source: '/vi/b2b-supply', destination: '/vi/vnjpindex', statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: `
              default-src 'self';
              script-src 'self' 'unsafe-eval' 'unsafe-inline' https://*.tiktok.com https://*.tiktokcdn.com https://*.ttwstatic.com https://maps.googleapis.com https://apis.google.com;
              style-src 'self' 'unsafe-inline' https://*.tiktok.com https://*.tiktokcdn.com https://*.ttwstatic.com https://fonts.googleapis.com;
              frame-src 'self' https://*.tiktok.com https://www.tiktok.com https://*.google.com https://www.google.com https://maps.google.com;
              connect-src 'self' https://*.tiktok.com https://*.tiktokcdn.com https://*.ttwstatic.com https://maps.googleapis.com https://script.google.com https://script.googleusercontent.com;
              img-src 'self' blob: data: https://*.tiktok.com https://*.tiktokcdn.com https://*.ttwstatic.com https://maps.gstatic.com https://maps.googleapis.com https://*.byteoversea.com;
              font-src 'self' data: https://fonts.gstatic.com https://*.tiktokcdn.com https://*.ttwstatic.com;
              worker-src 'self' blob:;
            `.replace(/\n/g, '').replace(/\s{2,}/g, ' ').trim(),
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);