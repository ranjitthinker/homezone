import DefaultHeader from '@/components/common/DefaultHeader';
import Footer from '@/components/common/default-footer';
import MobileMenu from '@/components/common/mobile-menu';
import FloorPlans from '@/components/property/property-single-style/common/FloorPlans';
import NearbySimilarProperty from '@/components/property/property-single-style/common/NearbySimilarProperty';
import OverView from '@/components/property/property-single-style/common/OverView';
import PropertyAddress from '@/components/property/property-single-style/common/PropertyAddress';
import PropertyDetails from '@/components/property/property-single-style/common/PropertyDetails';
import PropertyFeaturesAminites from '@/components/property/property-single-style/common/PropertyFeaturesAminites';
import PropertyHeader from '@/components/property/property-single-style/single-v4/PropertyHeader';
import PropertyNearby from '@/components/property/property-single-style/common/PropertyNearby';
import PropertyVideo from '@/components/property/property-single-style/common/PropertyVideo';
import ProperytyDescriptions from '@/components/property/property-single-style/common/ProperytyDescriptions';
import ReviewBoxForm from '@/components/property/property-single-style/common/ReviewBoxForm';
import AllReviews from '@/components/property/property-single-style/common/reviews';
import ContactWithAgent from '@/components/property/property-single-style/sidebar/ContactWithAgent';
import PropertyGallery from '@/components/property/property-single-style/single-v1/PropertyGallery';
import { getPropertyById } from '@/utils/services/propertyService';
import MobileBottomBar from '@/components/property/property-single-style/common/MobileBottomBar';
import PropertyNavBar from '@/components/property/property-single-style/common/PropertyNavBar';
import Form from '@/components/pages/contact/Form';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  getPropertyCategoryLabel,
  getPropertyCategorySlug,
  getPropertyUrl,
  SITE_URL,
} from '@/utils/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function stripHtml(html = '') {
  return String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateMetadata(props) {
  const params = await props.params;
  const slug = decodeURIComponent(String(params?.slug || '')).trim();
  const property = await getPropertyById(slug);

  if (!property) {
    return {
      title: 'Property Not Found || Home Zone Real Estate',
      robots: 'noindex, nofollow',
    };
  }

  const canonicalCategory = getPropertyCategorySlug(property);
  const canonicalUrl = `${SITE_URL}/properties/${canonicalCategory}/${property.slug}`;
  const title = property.meta_title || `${property.title} || Home Zone Real Estate`;
  const rawDesc = stripHtml(property.description);
  const description =
    property.meta_description ||
    (rawDesc ? rawDesc.slice(0, 160) : `Explore ${property.title} on Home Zone Real Estate.`);
  const featuredImg = property.media?.featured_image?.file_path;

  return {
    title,
    description,
    ...(property.meta_keywords ? { keywords: property.meta_keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Home Zone Real Estate',
      locale: 'en_IN',
      type: 'website',
      ...(featuredImg ? { images: [{ url: featuredImg }] } : {}),
    },
  };
}

const PropertyDetailPage = async (props) => {
  const params = await props.params;
  const slug = decodeURIComponent(String(params?.slug || '')).trim();
  const routeCategory = decodeURIComponent(String(params?.category || '')).toLowerCase().trim();

  const property = await getPropertyById(slug);

  if (!property) {
    notFound();
  }

  const canonicalCategory = getPropertyCategorySlug(property);
  if (routeCategory !== canonicalCategory) {
    permanentRedirect(getPropertyUrl(property));
  }

  const categoryLabel = getPropertyCategoryLabel(canonicalCategory);
  const canonicalUrl = `${SITE_URL}/properties/${canonicalCategory}/${property.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: stripHtml(property.description).slice(0, 300),
    url: canonicalUrl,
    ...(property.media?.featured_image?.file_path
      ? { image: property.media.featured_image.file_path }
      : {}),
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Properties', item: `${SITE_URL}/properties` },
        {
          '@type': 'ListItem',
          position: 3,
          name: categoryLabel,
          item: `${SITE_URL}/properties/${canonicalCategory}`,
        },
        { '@type': 'ListItem', position: 4, name: property.title, item: canonicalUrl },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Header Nav */}
      <DefaultHeader />
      {/* End Main Header Nav */}

      {/* Mobile Nav  */}
      <MobileMenu />
      {/* End Mobile Nav  */}

      {/* Property All Single V4 */}
      <style>{`
        .property-single-section {
          padding-top: 30px;
        }
        @media (max-width: 991.98px) {
          .property-single-section {
            padding-top: 25px;
          }
        }
      `}</style>
      <section className="property-single-section pb90 bgc-white">
        <div className="container">
          {/* SEO Breadcrumb Trail */}
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0 fz13">
              <li className="breadcrumb-item">
                <Link href="/" className="text-muted text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/properties" className="text-muted text-decoration-none">Properties</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href={`/properties/${canonicalCategory}`} className="text-muted text-decoration-none">
                  {categoryLabel}
                </Link>
              </li>
              <li className="breadcrumb-item active text-dark fw600" aria-current="page">
                {property.title}
              </li>
            </ol>
          </nav>

          <div className="row">
            <PropertyHeader property={property} />
          </div>

          <div className="row mb30 mt30">
            <PropertyGallery property={property} />
          </div>

          <PropertyNavBar />

          <div className="row wrap">
            <div className="col-lg-8">
              <div
                id="overview"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <h4 className="title fz17 mb30">Overview</h4>
                <div className="row">
                  <OverView data={property} />
                </div>
              </div>

              <div
                id="description"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <h4 className="title fz17 mb30">Property Description</h4>
                <ProperytyDescriptions data={property} />

                <h4 className="title fz17 mb30 mt50">Property Details</h4>
                <div id="details" className="row">
                  <PropertyDetails data={property} />
                </div>
              </div>

              <div
                id="address"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <h4 className="title fz17 mb30 mt30">Address</h4>
                <div className="row">
                  <PropertyAddress property={property} />
                </div>
              </div>

              <div
                id="amenities"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <h4 className="title fz17 mb30">Features &amp; Amenities</h4>
                <div className="row">
                  <PropertyFeaturesAminites amenities={property.amenities} />
                </div>
              </div>

              <div
                id="floor-plans"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <h4 className="title fz17 mb30">Floor Plans</h4>
                <div className="row">
                  <div className="col-md-12">
                    <div className="accordion-style1 style2">
                      <FloorPlans floorPlans={property.floor_plans} />
                    </div>
                  </div>
                </div>
              </div>

              {property?.video_url && (
                <div id="video" className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30">
                  <h4 className="title fz17 mb30">Property Video Walkthrough</h4>
                  <div className="row">
                    <PropertyVideo url={property.video_url} />
                  </div>
                </div>
              )}

              <div
                id="nearby"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <h4 className="title fz17 mb30">What&apos;s Nearby?</h4>
                <div className="row">
                  <PropertyNearby nearbyPlaces={property.nearby_places} />
                </div>
              </div>

              <div
                id="reviews"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <div className="row">
                  <AllReviews />
                </div>
              </div>

              <div
                id="leave-a-review"
                className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative"
              >
                <h4 className="title fz17 mb30">Leave A Review</h4>
                <div className="row">
                  <ReviewBoxForm />
                </div>
              </div>
            </div>

            <div id="schedule-tour" className="col-lg-4">
              <div className="column">
                <div className="ps-widget bgc-white bdrs12 default-box-shadow2 p30 mb30 overflow-hidden position-relative">
                  <h4 className="form-title mb5">Contact Developer</h4>
                  <Form />
                </div>

                <div className="agen-personal-info position-relative bgc-white default-box-shadow1 bdrs12 p30 mt30">
                  <div className="widget-wrapper mb-0">
                    <h6 className="title fz17 mb30">Get More Information</h6>
                    <ContactWithAgent property={property} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt30 align-items-center justify-content-between">
            <div className="col-auto">
              <div className="main-title">
                <h2 className="title">Discover Our Featured Listings</h2>
                <p className="paragraph">Explore a curated selection of premium properties tailored to your needs.</p>
              </div>
            </div>

            <div className="col-auto mb30">
              <div className="row align-items-center justify-content-center">
                <div className="col-auto">
                  <button className="featured-prev__active swiper_button">
                    <i className="far fa-arrow-left-long" />
                  </button>
                </div>

                <div className="col-auto">
                  <div className="pagination swiper--pagination featured-pagination__active" />
                </div>

                <div className="col-auto">
                  <button className="featured-next__active swiper_button">
                    <i className="far fa-arrow-right-long" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div id="nearby-similar-property" className="row">
            <div className="col-lg-12">
              <div className="property-city-slider">
                <NearbySimilarProperty propertyId={property.slug || slug} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
      <MobileBottomBar property={property} />
    </>
  );
};

export default PropertyDetailPage;
