export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://homzzone.com').replace(/\/+$/, '');

export function getApiBaseUrl() {
  const rawBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://admin.homzzone.com/api/v1';
  let cleaned = rawBaseUrl.trim().replace(/\/+$/, '');
  if (!cleaned.endsWith('/v1') && cleaned.includes('/api')) {
    cleaned = `${cleaned}/v1`;
  }
  return cleaned;
}

const RESIDENTIAL_SLUGS = new Set([
  'residential',
  'apartment',
  'apartments',
  'villa',
  'villas',
  'builder-floor',
  'luxury-apartments',
  'villas-bungalows',
  'penthouses',
  'gated-communities',
  'studio-apartments',
]);

const COMMERCIAL_SLUGS = new Set([
  'commercial',
  'office-space',
  'shop',
  'showroom',
  'commercial-spaces',
]);

export function getPropertyCategorySlug(property) {
  if (!property) return 'residential';

  const cat = property.category || {};
  if (cat.root_slug) return String(cat.root_slug).toLowerCase();
  if (cat.parent_slug) return String(cat.parent_slug).toLowerCase();

  const childOf = (cat.is_child_of || '').toLowerCase().trim();
  if (childOf === 'residential') return 'residential';
  if (childOf === 'commercial') return 'commercial';
  if (childOf === 'plot / land' || childOf === 'plot-land') return 'plot-land';

  const slug = (cat.slug || '').toLowerCase().trim();
  const name = (cat.name || '').toLowerCase().trim();

  if (RESIDENTIAL_SLUGS.has(slug) || name.includes('residential')) return 'residential';
  if (COMMERCIAL_SLUGS.has(slug) || name.includes('commercial')) return 'commercial';
  if (slug) return slug;

  return 'residential';
}

export function getPropertyCategoryLabel(categorySlug = '') {
  const clean = String(categorySlug || '').toLowerCase().trim();
  if (clean === 'residential') return 'Residential';
  if (clean === 'commercial') return 'Commercial';
  if (clean === 'plot-land') return 'Plot & Land';
  return clean
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ') || 'Properties';
}

export function getPropertyUrl(property) {
  if (!property) return '/properties';
  const slug = property.slug || property.id;
  if (!slug) return '/properties';
  const categorySlug = getPropertyCategorySlug(property);
  return `/properties/${categorySlug}/${slug}`;
}

export function getCategoryUrl(categorySlug) {
  if (!categorySlug || categorySlug === 'all') return '/properties';
  return `/properties/${encodeURIComponent(String(categorySlug).toLowerCase().trim())}`;
}

export function getBlogUrl(blog) {
  if (!blog) return '/blog';
  const slug = blog.slug || blog.id;
  return slug ? `/blog/${slug}` : '/blog';
}

export const DEFAULT_PAGES = {
  home: {
    title: 'Home',
    slug: 'home',
    page_type: 'home',
    hero_badge: 'WELCOME TO HOME ZONE',
    hero_title: 'Find Your Dream Home with Home Zone',
    hero_subtitle: 'Discover verified residential flats, luxury homes, and prime commercial properties in Patiala and across Punjab.',
    meta_title: 'Home Zone - Verified Residential & Commercial Properties',
    meta_description: 'Discover your perfect home with Home Zone. Explore verified residential flats, villas, plots, and commercial properties with transparent pricing.',
    meta_keywords: 'Home Zone, Real Estate, Residential Properties, Commercial Properties, Flats, Villas, Patiala',
    canonical_url: `${SITE_URL}/`,
    robots: 'index, follow',
  },
  properties: {
    title: 'All Properties',
    slug: 'properties',
    page_type: 'properties',
    hero_badge: 'ALL PROPERTIES',
    hero_title: 'Explore Properties',
    hero_subtitle: 'Find your dream residential home and commercial investment opportunities.',
    meta_title: 'Properties || Home Zone Real Estate',
    meta_description: 'Explore verified residential apartments, villas, plots, and commercial properties for sale and rent on Home Zone.',
    meta_keywords: 'Properties for Sale, Residential, Commercial, Home Zone Real Estate',
    canonical_url: `${SITE_URL}/properties`,
    robots: 'index, follow',
  },
  residential: {
    title: 'Residential',
    slug: 'residential',
    page_type: 'residential',
    hero_badge: 'RESIDENTIAL PROPERTIES',
    hero_title: 'Residential Properties & Luxury Flats for Sale in Patiala',
    hero_subtitle: 'Browse RERA-approved 3 BHK apartments, gated residential homes, and modern flats in prime locations like Urban Estate and Bahadurgarh, Patiala.',
    meta_title: 'Residential Properties & Luxury Flats || Home Zone Real Estate',
    meta_description: 'Explore verified residential apartments, builder floors, villas, and gated homes for sale in Patiala with zero spam and direct site visits.',
    meta_keywords: 'Residential Properties, Flats for Sale, Apartments, Villas, Home Zone',
    canonical_url: `${SITE_URL}/properties/residential`,
    robots: 'index, follow',
  },
  commercial: {
    title: 'Commercial',
    slug: 'commercial',
    page_type: 'commercial',
    hero_badge: 'COMMERCIAL PROPERTIES',
    hero_title: 'Commercial Properties, Showrooms & Retail Spaces in Patiala',
    hero_subtitle: 'Explore high-footfall commercial shops, double-height showrooms, and prime retail spaces on Patiala–Rajpura Road and across Patiala.',
    meta_title: 'Commercial Properties, Shops & Showrooms || Home Zone Real Estate',
    meta_description: 'Discover high-yield commercial spaces, retail shops, office suites, and showrooms for sale or lease on Home Zone.',
    meta_keywords: 'Commercial Properties, Showrooms, Office Space, Retail Shops, Home Zone',
    canonical_url: `${SITE_URL}/properties/commercial`,
    robots: 'index, follow',
  },
  about: {
    title: 'About Us',
    slug: 'about',
    page_type: 'about',
    meta_title: 'About Us || Home Zone Real Estate',
    meta_description: 'Learn about Home Zone Real Estate — 100% verified legal documentation, transparent deals, and prime residential & commercial properties.',
    meta_keywords: 'About Home Zone, Real Estate Advisors, Trusted Property Partner',
    canonical_url: `${SITE_URL}/about`,
    robots: 'index, follow',
  },
  blog: {
    title: 'Blog & Insights',
    slug: 'blog',
    page_type: 'blog',
    meta_title: 'Blog & Market Insights || Home Zone Real Estate',
    meta_description: 'Read expert real estate guides, investment tips, and local housing market updates from Home Zone Editorial.',
    meta_keywords: 'Real Estate Blog, Property Guides, Market Insights, Home Zone',
    canonical_url: `${SITE_URL}/blog`,
    robots: 'index, follow',
  },
  contact: {
    title: 'Contact Us',
    slug: 'contact',
    page_type: 'contact',
    meta_title: 'Contact Us || Home Zone Real Estate',
    meta_description: 'Connect with Home Zone property consultants. Instant phone and WhatsApp support for verified residential and commercial properties.',
    meta_keywords: 'Contact Home Zone, Property Consultation, Real Estate Support',
    canonical_url: `${SITE_URL}/contact`,
    robots: 'index, follow',
  },
  calculator: {
    title: 'EMI & Stamp Duty Calculator',
    slug: 'calculator',
    page_type: 'calculator',
    meta_title: 'Home Loan EMI & Stamp Duty Calculator || Home Zone Real Estate',
    meta_description: 'Calculate accurate monthly home loan EMIs, interest breakdown, and Punjab stamp duty/registry charges instantly on Home Zone.',
    meta_keywords: 'EMI Calculator, Home Loan Calculator, Stamp Duty Calculator, Home Zone',
    canonical_url: `${SITE_URL}/calculator`,
    robots: 'index, follow',
  },
};

export async function fetchPageSeo(slug) {
  const cleanSlug = String(slug || '').toLowerCase().trim();
  const fallback = DEFAULT_PAGES[cleanSlug] || null;

  try {
    const res = await fetch(`${getApiBaseUrl()}/pages/${encodeURIComponent(cleanSlug)}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.data) {
        return {
          ...(fallback || {}),
          ...json.data,
        };
      }
    }
  } catch (_) {
    // Graceful fallback if backend is unreachable or not yet migrated
  }

  return fallback;
}

export async function fetchCategoryBySlug(slug) {
  const cleanSlug = String(slug || '').toLowerCase().trim();
  try {
    const res = await fetch(`${getApiBaseUrl()}/property-categories`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      const list = json?.data || [];
      return list.find((c) => (c.slug || '').toLowerCase() === cleanSlug) || null;
    }
  } catch (_) {}
  return null;
}

export function buildPageMetadata(pageData, fallback = {}) {
  const title = pageData?.meta_title || fallback.title || 'Home Zone Real Estate';
  const description = pageData?.meta_description || fallback.description || 'Verified residential and commercial properties on Home Zone.';
  const keywords = pageData?.meta_keywords || fallback.keywords;
  const canonical = pageData?.canonical_url || fallback.canonical || SITE_URL;
  const robots = pageData?.robots || fallback.robots || 'index, follow';

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'Home Zone Real Estate',
      locale: 'en_IN',
      type: 'website',
      ...(pageData?.banner_image ? { images: [{ url: pageData.banner_image }] } : {}),
    },
  };
}

export function formatCmsContent(rawContent = '') {
  const text = String(rawContent || '').trim();
  if (!text) return '';
  if (/<[a-z][\s\S]*>/i.test(text)) {
    return text;
  }
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((para) => `<p>${para.replace(/\r?\n/g, '<br />')}</p>`)
    .join('');
}
