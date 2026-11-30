import Details from '@/components/blog/blog-single/Details';
import Blog from '@/components/common/Blog';
import DefaultHeader from '@/components/common/DefaultHeader';
import Footer from '@/components/common/default-footer';
import MobileMenu from '@/components/common/mobile-menu';
import { getApiBaseUrl, SITE_URL } from '@/utils/seo';

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(props) {
  const params = await props.params;
  const slug = params?.id ? decodeURIComponent(params.id.toString()) : '';

  try {
    const cleaned = getApiBaseUrl();
    const res = await fetch(`${cleaned}/blogs/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.blog) {
        const canonicalSlug = data.blog.slug || slug;
        const canonical = `${SITE_URL}/blog/${canonicalSlug}`;
        const title = `${data.blog.meta_title || data.blog.title} || Home Zone Real Estate`;
        const description =
          data.blog.meta_description ||
          data.blog.excerpt ||
          'Read the latest real estate news and property guides on Home Zone.';
        return {
          title,
          description,
          alternates: { canonical },
          openGraph: {
            title,
            description,
            url: canonical,
            siteName: 'Home Zone Real Estate',
            locale: 'en_IN',
            type: 'article',
            ...(data.blog.featured_image ? { images: [{ url: data.blog.featured_image }] } : {}),
          },
        };
      }
    }
  } catch (e) {
    // Fallback
  }

  return {
    title: 'Real Estate Article || Home Zone Real Estate',
    description: 'Read the latest real estate news, investment guides, and property insights on Home Zone.',
    alternates: { canonical: `${SITE_URL}/blog/${slug}` },
  };
}

const BlogSingle = async (props) => {
  const params = await props.params;

  return (
    <>
      <DefaultHeader />
      <MobileMenu />

      <section className="our-blog pt60 pb60">
        <Details id={params.id} />
      </section>

      <section className="pb90 pb40-md pt60 bgc-f7">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 m-auto" data-aos="fade-up" data-aos-delay="0">
              <div className="main-title text-center mb40">
                <h2 className="title">Related Articles</h2>
                <p className="paragraph">Explore more real estate trends and market updates</p>
              </div>
            </div>
          </div>

          <div className="row" data-aos="fade-up" data-aos-delay="200">
            <Blog excludeId={params.id} />
          </div>
        </div>
      </section>

      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
    </>
  );
};

export default BlogSingle;
