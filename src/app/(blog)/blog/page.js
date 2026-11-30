import BlogFilterContainer from "@/components/blog/blog-list-v3/BlogFilterContainer";
import DefaultHeader from "@/components/common/DefaultHeader";
import Footer from "@/components/common/default-footer";
import MobileMenu from "@/components/common/mobile-menu";
import { buildPageMetadata, fetchPageSeo, SITE_URL } from "@/utils/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const pageData = await fetchPageSeo("blog");
  return buildPageMetadata(pageData, {
    title: "Blog & Market Insights || Home Zone Real Estate",
    description: "Read expert real estate guides, investment tips, and local housing market updates from Home Zone.",
    canonical: `${SITE_URL}/blog`,
  });
}

const BlogV3 = () => {
  return (
    <>
      <DefaultHeader />
      <MobileMenu />
      <BlogFilterContainer />
      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
    </>
  );
};

export default BlogV3;
