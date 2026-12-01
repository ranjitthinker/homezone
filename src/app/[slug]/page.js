import DefaultHeader from '@/components/common/DefaultHeader';
import Footer from '@/components/common/default-footer';
import MobileMenu from '@/components/common/mobile-menu';
import CallToActions from '@/components/common/CallToActions';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { buildPageMetadata, fetchPageSeo, formatCmsContent, SITE_URL } from '@/utils/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata(props) {
  const params = await props.params;
  const slug = decodeURIComponent(String(params?.slug || '')).toLowerCase().trim();
  const pageData = await fetchPageSeo(slug);

  if (!pageData) {
    return {
      title: 'Page Not Found || Home Zone Real Estate',
      robots: 'noindex, nofollow',
    };
  }

  return buildPageMetadata(pageData, {
    title: `${pageData.title} || Home Zone Real Estate`,
    canonical: `${SITE_URL}/${slug}`,
  });
}

export default async function DynamicCmsPage(props) {
  const params = await props.params;
  const slug = decodeURIComponent(String(params?.slug || '')).toLowerCase().trim();
  const pageData = await fetchPageSeo(slug);

  if (!pageData) {
    notFound();
  }

  if (pageData.page_type === 'home') permanentRedirect('/');
  if (pageData.page_type === 'properties') permanentRedirect('/properties');
  if (['residential', 'commercial', 'category'].includes(pageData.page_type)) {
    permanentRedirect(`/properties/${pageData.slug}`);
  }

  return (
    <>
      <DefaultHeader />
      <MobileMenu />

      <section className="pb90 bgc-f7" style={{ paddingTop: '100px' }}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0 fz13">
              <li className="breadcrumb-item">
                <Link href="/" className="text-muted text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item active text-dark fw600" aria-current="page">
                {pageData.title}
              </li>
            </ol>
          </nav>

          <div className="bgc-white bdrs12 default-box-shadow2 p30 mb30">
            {pageData.hero_badge && (
              <span
                className="badge px-3 py-2 fw600 mb-2"
                style={{ backgroundColor: '#fff0ed', color: '#eb6753', borderRadius: '30px', fontSize: '12px' }}
              >
                {pageData.hero_badge}
              </span>
            )}
            <h1 className="title fz30 fw700 mb-2" style={{ color: '#181a20' }}>
              {pageData.hero_title || pageData.title}
            </h1>
            {pageData.hero_subtitle && (
              <p className="text-muted fz15 mb-4">{pageData.hero_subtitle}</p>
            )}
            {pageData.content && (
              <div
                className="cms-page-body"
                style={{ lineHeight: '1.8', color: '#333' }}
                dangerouslySetInnerHTML={{ __html: formatCmsContent(pageData.content) }}
              />
            )}
          </div>
        </div>
      </section>

      <CallToActions />

      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
    </>
  );
}
