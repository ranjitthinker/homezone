import { getApiBaseUrl, getPropertyUrl, SITE_URL } from '@/utils/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function sitemap() {
  const apiBase = getApiBaseUrl();
  const now = new Date();

  const staticRoutes = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/properties`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/properties/residential`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/properties/commercial`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const seen = new Set(staticRoutes.map((r) => r.url));
  const addRoute = (url, lastModified = now, changeFrequency = 'weekly', priority = 0.7) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    staticRoutes.push({ url, lastModified, changeFrequency, priority });
  };

  try {
    const [catsRes, propsRes, blogsRes, pagesRes] = await Promise.all([
      fetch(`${apiBase}/property-categories`, { cache: 'no-store' }).catch(() => null),
      fetch(`${apiBase}/properties?per_page=50`, { cache: 'no-store' }).catch(() => null),
      fetch(`${apiBase}/blogs`, { cache: 'no-store' }).catch(() => null),
      fetch(`${apiBase}/pages`, { cache: 'no-store' }).catch(() => null),
    ]);

    if (catsRes?.ok) {
      const catsJson = await catsRes.json();
      (catsJson?.data || []).forEach((cat) => {
        if (cat?.slug && cat?.is_active !== 0) {
          addRoute(`${SITE_URL}/properties/${cat.slug}`, now, 'weekly', 0.8);
        }
      });
    }

    if (propsRes?.ok) {
      const propsJson = await propsRes.json();
      (propsJson?.data || []).forEach((prop) => {
        const path = getPropertyUrl(prop);
        addRoute(`${SITE_URL}${path}`, prop.created_at ? new Date(prop.created_at) : now, 'weekly', 0.85);
      });
    }

    if (blogsRes?.ok) {
      const blogsJson = await blogsRes.json();
      const blogsList = blogsJson?.data || blogsJson?.blogs || [];
      blogsList.forEach((b) => {
        if (b?.slug && b?.status === 'published') {
          addRoute(`${SITE_URL}/blog/${b.slug}`, b.updated_at ? new Date(b.updated_at) : now, 'monthly', 0.7);
        }
      });
    }

    if (pagesRes?.ok) {
      const pagesJson = await pagesRes.json();
      (pagesJson?.data || []).forEach((p) => {
        if (p?.frontend_path && p?.robots !== 'noindex, nofollow') {
          addRoute(`${SITE_URL}${p.frontend_path}`, p.updated_at ? new Date(p.updated_at) : now, 'weekly', 0.75);
        }
      });
    }
  } catch (_) {}

  return staticRoutes;
}
