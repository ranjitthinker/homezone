import DefaultHeader from "@/components/common/DefaultHeader";
import Footer from "@/components/common/default-footer";
import MobileMenu from "@/components/common/mobile-menu";
import ProperteyFiltering from "@/components/listing/grid-view/grid-full-3-col/ProperteyFiltering";
import React, { Suspense } from "react";
import {
  buildPageMetadata,
  fetchCategoryBySlug,
  fetchPageSeo,
  formatCmsContent,
  getPropertyCategoryLabel,
  SITE_URL,
} from "@/utils/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(props) {
  const params = await props.params;
  const categorySlug = decodeURIComponent(String(params?.category || "residential"))
    .toLowerCase()
    .trim();

  const [pageData, catData] = await Promise.all([
    fetchPageSeo(categorySlug),
    fetchCategoryBySlug(categorySlug),
  ]);

  const label = catData?.name || getPropertyCategoryLabel(categorySlug);

  return buildPageMetadata(pageData, {
    title:
      catData?.meta_title ||
      `${label} Properties for Sale & Rent || Home Zone Real Estate`,
    description:
      catData?.meta_description ||
      catData?.description ||
      `Explore verified ${label.toLowerCase()} properties for sale and rent on Home Zone. Transparent pricing and direct developer support.`,
    keywords:
      catData?.meta_keywords ||
      `${label} properties, ${label.toLowerCase()} for sale, real estate, Home Zone`,
    canonical: `${SITE_URL}/properties/${categorySlug}`,
  });
}

export default async function PropertyCategoryPage(props) {
  const params = await props.params;
  const categorySlug = decodeURIComponent(String(params?.category || "residential"))
    .toLowerCase()
    .trim();

  const [pageData, catData] = await Promise.all([
    fetchPageSeo(categorySlug),
    fetchCategoryBySlug(categorySlug),
  ]);

  const label = catData?.name || getPropertyCategoryLabel(categorySlug);
  const canonicalUrl = pageData?.canonical_url || `${SITE_URL}/properties/${categorySlug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pageData?.hero_title || `${label} Properties`,
    description:
      pageData?.meta_description ||
      pageData?.hero_subtitle ||
      `Verified ${label.toLowerCase()} properties listed on Home Zone.`,
    url: canonicalUrl,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Properties", item: `${SITE_URL}/properties` },
        { "@type": "ListItem", position: 3, name: label, item: canonicalUrl },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <DefaultHeader />
      <MobileMenu />

      <Suspense fallback={<div className="text-center py-5">Loading properties...</div>}>
        <ProperteyFiltering initialCategory={categorySlug} pageData={pageData} />
      </Suspense>

      {pageData?.content && (
        <section className="py-5 bg-white border-top">
          <div className="container">
            <div
              className="cms-seo-content"
              dangerouslySetInnerHTML={{ __html: formatCmsContent(pageData.content) }}
            />
          </div>
        </section>
      )}

      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
    </>
  );
}
