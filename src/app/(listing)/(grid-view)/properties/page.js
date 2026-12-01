import DefaultHeader from "@/components/common/DefaultHeader";
import Footer from "@/components/common/default-footer";
import MobileMenu from "@/components/common/mobile-menu";
import ProperteyFiltering from "@/components/listing/grid-view/grid-full-3-col/ProperteyFiltering";
import React, { Suspense } from "react";
import { permanentRedirect } from "next/navigation";
import { buildPageMetadata, fetchPageSeo, formatCmsContent, SITE_URL } from "@/utils/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const pageData = await fetchPageSeo("properties");
  return buildPageMetadata(pageData, {
    title: "Properties || Home Zone Real Estate",
    description:
      "Explore verified residential apartments, villas, plots, and commercial properties for sale and rent on Home Zone.",
    canonical: `${SITE_URL}/properties`,
  });
}

const GridFull3Col = async (props) => {
  const searchParams = (await props.searchParams) || {};
  const rawCategory =
    searchParams.category ||
    searchParams.property_category_id ||
    searchParams.propertyType ||
    searchParams.type ||
    (["commercial", "residential"].includes(String(searchParams.listed_in || "").toLowerCase())
      ? searchParams.listed_in
      : "");

  if (rawCategory && !String(rawCategory).includes(",")) {
    const cleanCat = String(rawCategory)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (cleanCat && cleanCat !== "all") {
      const rest = new URLSearchParams();
      Object.entries(searchParams).forEach(([k, v]) => {
        if (
          ["category", "property_category_id", "propertyType", "type"].includes(k) ||
          (k === "listed_in" && ["commercial", "residential"].includes(String(v).toLowerCase()))
        ) {
          return;
        }
        if (Array.isArray(v)) {
          v.forEach((item) => rest.append(k, String(item)));
        } else if (v !== undefined && v !== null && String(v) !== "") {
          rest.set(k, String(v));
        }
      });
      const qs = rest.toString();
      permanentRedirect(`/properties/${cleanCat}${qs ? `?${qs}` : ""}`);
    }
  }

  const pageData = await fetchPageSeo("properties");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pageData?.hero_title || "All Properties - Home Zone Real Estate",
    description:
      pageData?.meta_description ||
      "Browse verified residential and commercial properties on Home Zone.",
    url: `${SITE_URL}/properties`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Properties", item: `${SITE_URL}/properties` },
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

      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <ProperteyFiltering pageData={pageData} />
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
};

export default GridFull3Col;
