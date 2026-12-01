import Home_V4 from './(home)/home-v4/page';
import Wrapper from './layout-wrapper/wrapper';
import { buildPageMetadata, fetchPageSeo, SITE_URL } from '@/utils/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata() {
  const pageData = await fetchPageSeo('home');
  return buildPageMetadata(pageData, {
    title: 'Home Zone - Verified Residential & Commercial Properties',
    description:
      'Discover your perfect home with Home Zone, your ultimate real estate destination. Explore verified residential flats, luxury villas, and commercial spaces.',
    keywords:
      'Home Zone, Real Estate, Residential Properties, Commercial Properties, Flats, Apartments, Villas',
    canonical: `${SITE_URL}/`,
  });
}

export default async function MainRoot() {
  const pageData = await fetchPageSeo('home');
  return (
    <Wrapper>
      <Home_V4 pageData={pageData} />
    </Wrapper>
  );
}
