import { SITE_URL } from '@/utils/seo';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/dashboard-',
          '/login',
          '/register',
          '/invoice',
          '/home-v4',
          '/single-v',
          '/list-all-style',
          '/map-v3',
          '/post-property',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
