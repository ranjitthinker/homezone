import CallToActions from "@/components/common/CallToActions";
import DefaultHeader from "@/components/common/DefaultHeader";
import Footer from "@/components/common/default-footer";
import MobileMenu from "@/components/common/mobile-menu";
import AboutCompany from "@/components/pages/about/AboutCompany";
import { buildPageMetadata, fetchPageSeo, formatCmsContent, SITE_URL } from "@/utils/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const pageData = await fetchPageSeo("about");
  return buildPageMetadata(pageData, {
    title: "About Us || Home Zone Real Estate",
    description: "Learn about Home Zone Real Estate — verified properties, transparent pricing, and legal documentation.",
    canonical: `${SITE_URL}/about`,
  });
}

const About = async () => {
  const pageData = await fetchPageSeo("about");

  return (
    <>
      {/* Main Header Nav */}
      <DefaultHeader />
      {/* End Main Header Nav */}

      {/* Mobile Nav  */}
      <MobileMenu />
      {/* End Mobile Nav  */}

      {/* About Section: Left Side Image & Right Side Content about Company */}
      <AboutCompany />

      {pageData?.content && (
        <section className="py-5 bg-white border-top">
          <div className="container">
            <div
              className="cms-seo-content"
              style={{ lineHeight: "1.8", color: "#333" }}
              dangerouslySetInnerHTML={{ __html: formatCmsContent(pageData.content) }}
            />
          </div>
        </section>
      )}

      {/* Our CTA */}
      <CallToActions />
      {/* Our CTA */}

      {/* Start Our Footer */}
      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
      {/* End Our Footer */}
    </>
  );
};

export default About;
