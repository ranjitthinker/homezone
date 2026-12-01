import MobileMenu from '@/components/common/mobile-menu';
import CallToActions from '@/components/home/home-v4/CallToActions';
// import DefaultHeader from '@/components/common/DefaultHeader';
import PropertiesByCities from '@/components/home/home-v1/PropertiesByCities';
import Hero from '@/components/home/home-v1/hero';
import Features from '@/components/home/home-v4/Features';
import Link from 'next/link';
import Funfact from '@/components/home/home-v4/Funfact';
import About from '@/components/home/home-v4/about';
import Testimonial from '@/components/home/home-v4/Testimonial';
// import FilterProperties from "@/components/home/home-v4/FilterProperties";
import Footer from '@/components/common/default-footer';
import FeaturedListings from '@/components/home/home-v6/FeatuerdListings';
import ApartmentType from '@/components/home/home-v1/ApartmentType';
import Explore from '@/components/common/Explore';
import Blog from '@/components/common/Blog';
import Header from '@/components/home/home-v1/Header';
import FeaturedHomes from '@/components/home/home-v7/FeaturedHomes';
import InqueryForm from '@/components/home/home-v7/InqueryForm';
import Image from 'next/image';
import 'swiper/swiper-bundle.css';
import { formatCmsContent } from '@/utils/seo';

export const metadata = {
  title: 'Home Zone - Find Your Dream Home with Home Zone - Your Ultimate Real Estate Destination',
  description:
    'Discover your perfect home with Home Zone, your ultimate real estate destination. Explore a wide range of properties, from cozy apartments to luxurious villas, all tailored to your needs and lifestyle. Start your journey to finding your dream home today!',
  keywords: 'Home Zone, Real Estate, Property, Search, Buy, Sell, Rent, Home, Apartment, Villa, Home Zone Real Estate',
  robots: 'noindex, follow',
  alternates: {
    canonical: 'https://homzzone.com/',
  },
};

const Home_V4 = async ({ pageData = null } = {}) => {
  return (
    <>
      {/* Main Header Nav */}
      {/* <DefaultHeader /> */}
      <Header />
      {/* End Main Header Nav */}

      {/* Mobile Nav  */}
      <MobileMenu />
      {/* End Mobile Nav  */}

      {/* Hero Slide */}

      {/* Home Banner Style V1 */}

      <Hero pageData={pageData} />

      {/* Explore property-city */}
      <section className="pb40-md pb90">
        <div className="container">
          <div className="row align-items-center" data-aos="fade-up" data-aos-delay="100">
            <div className="col-lg-9">
              <div className="main-title2">
                <h2 className="title">Properties by City</h2>
                <p className="paragraph">
                  Explore top residential and commercial real estate listings across Patiala, Chandigarh, Mohali, and Kharar.
                </p>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="text-start text-lg-end mb-3">
                <Link className="ud-btn2" href="/properties">
                  See All Cities
                  <i className="fal fa-arrow-right-long" />
                </Link>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12" data-aos="fade-up" data-aos-delay="300">
              <div className="property-city-slider position-relative">
                <PropertiesByCities />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Explore property-city */}

      {/* Featured Listings */}
      <section className="pb40 pb30-md">
        <div className="container">
          <div className="row  justify-content-between align-items-center">
            <div className="col-auto">
              <div className="main-title" data-aos="fade-up" data-aos-delay="100">
                <h2 className="title">Discover Our Featured Listings in Patiala</h2>
                <p className="paragraph">
                  Browse verified luxury apartments, residential homes, and prime commercial spaces in Patiala—tailored to your lifestyle and investment goals.
                </p>
              </div>
            </div>
            {/* End header */}

            <div className="col-auto mb30">
              <div className="row align-items-center justify-content-center">
                <div className="col-auto">
                  <button className="featured-prev__active swiper_button">
                    <i className="far fa-arrow-left-long" />
                  </button>
                </div>
                {/* End prev */}

                <div className="col-auto">
                  <div className="pagination swiper--pagination featured-pagination__active" />
                </div>
                {/* End pagination */}

                <div className="col-auto">
                  <button className="featured-next__active swiper_button">
                    <i className="far fa-arrow-right-long" />
                  </button>
                </div>
                {/* End Next */}
              </div>
              {/* End .col for navigation and pagination */}
            </div>
            {/* End .col for navigation and pagination */}
          </div>
          {/* End .row */}

          <div className="row">
            <div className="col-lg-12" data-aos="fade-up" data-aos-delay="200">
              <div className="feature-listing-slider">
                <FeaturedListings />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Featured Listings */}

      {/* Featured Homes */}
      <section className="pt-0 pb90 pb30-md bgc-white">
        <div className="container">
          <div className="row  justify-content-between align-items-center">
            <div className="col-auto">
              <div className="main-title" data-aos="fade-up" data-aos-delay="100">
                <h2 className="title">Property Showcase & Visual Gallery</h2>
                <p className="paragraph">View real site photos and architectural highlights of our RERA-approved residential apartments, luxury homes, and commercial spaces in Patiala.</p>
              </div>
            </div>
            {/* End header */}

            <div className="col-auto mb30">
              <div className="row align-items-center justify-content-center">
                <div className="col-auto">
                  <button className="properties_homes-prev__active swiper_button">
                    <i className="far fa-arrow-left-long" />
                  </button>
                </div>
                {/* End prev */}

                <div className="col-auto">
                  <div className="pagination swiper--pagination properties_homes_pagination__active" />
                </div>
                {/* End pagination */}

                <div className="col-auto">
                  <button className="properties_homes-next__active swiper_button">
                    <i className="far fa-arrow-right-long" />
                  </button>
                </div>
                {/* End Next */}
              </div>
            </div>
            {/* End .col for navigation and pagination */}
          </div>
          {/* End .row */}

          <div className="row">
            <div className="col-lg-12" data-aos="fade-up" data-aos-delay="300">
              <div className="explore-apartment-5col-slider">
                <FeaturedHomes />
              </div>
            </div>
          </div>
          {/* End .row */}
        </div>
      </section>
      {/* End Featured Homes */}

      {/* Popular Property */}
      {/* <section className="pt-0 pb60">
        <div className="container">
          <FilterProperties />
        </div>
      </section> */}

      {/* Abut intro */}
      <section className="pt30 pb-0">
        <div className="cta-banner3 bgc-thm-light mx-auto maxw1600 pt100 pt60-lg pb90 pb60-lg bdrs24 position-relative overflow-hidden mx20-lg">
          <div className="container">
            <div className="row">
              <div className="col-md-6 col-lg-5 pl30-md pl15-xs" data-aos="fade-left" data-aos-delay="300">
                <div className="main-title mb40">
                  <h2 className="title">Real Estate Inquiry Form</h2>
                  <p className="paragraph fz15">As the complexity of buildings to increase</p>
                </div>
                <div className="inquiry-form mb30-md">
                  <InqueryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Abut intro */}

      {/* Funfact */}

      {/* End Funfact */}

      {/* Our Testimonials */}
      <section className="pt110 pb40-md">
        <div className="container">
          <div className="row  justify-content-between align-items-center">
            <div className="col-auto">
              <div className="main-title" data-aos="fade-up" data-aos-delay="300">
                <h2 className="title">People Love Living with Home Zone</h2>
                <p className="paragraph">Trusted by thousands of happy homeowners and renters worldwide.</p>
              </div>
            </div>
            {/* End header */}

            <div className="col-auto mb30">
              <div className="row align-items-center justify-content-center">
                <div className="col-auto">
                  <button className="testimonila_prev__active swiper_button">
                    <i className="far fa-arrow-left-long" />
                  </button>
                </div>
                {/* End prev */}

                <div className="col-auto">
                  <div className="pagination swiper--pagination testimonila_pagination__active" />
                </div>
                {/* End pagination */}

                <div className="col-auto">
                  <button className="testimonila_next__active swiper_button">
                    <i className="far fa-arrow-right-long" />
                  </button>
                </div>
                {/* End Next */}
              </div>
            </div>
            {/* End .col for navigation and pagination */}
          </div>
          {/* End .row */}

          <div className="row">
            <div className="col-lg-12">
              <div className="testimonial-slider" data-aos="fade-up" data-aos-delay="300">
                <Testimonial />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Our Testimonials */}

      {/* Explore Blog */}
      <section className="mb75 mb0-md pb30-md">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 m-auto" data-aos="fade-up">
              <div className="main-title text-start text-md-center">
                <h2 className="title">From Our Blog</h2>
                <p className="paragraph">Stay updated with the latest trends, guides, and real estate news</p>
              </div>
            </div>
          </div>

          <div className="row" data-aos="fade-up" data-aos-delay="300">
            <Blog />
          </div>
        </div>
      </section>

      {/* Our CTA removed */}

      {/* CMS SEO Content (if set in Admin -> Pages -> Home) */}
      {pageData?.content && (
        <section className="py-5 bg-white border-top">
          <div className="container">
            <div
              className="cms-seo-content"
              style={{ lineHeight: '1.8', color: '#333' }}
              dangerouslySetInnerHTML={{ __html: formatCmsContent(pageData.content) }}
            />
          </div>
        </section>
      )}

      {/* Start Our Footer */}
      <section className="footer-style1 pt60 pb-0">
        <Footer />
      </section>
      {/* End Our Footer */}
    </>
  );
};

export default Home_V4;
