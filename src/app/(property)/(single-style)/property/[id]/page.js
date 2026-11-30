import { notFound, permanentRedirect } from 'next/navigation';
import { getPropertyById } from '@/utils/services/propertyService';
import { getPropertyUrl } from '@/utils/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function LegacyPropertyRedirect(props) {
  const params = await props.params;
  const slug = decodeURIComponent(String(params?.id || '')).trim();
  const property = await getPropertyById(slug);

  if (!property) {
    notFound();
  }

  permanentRedirect(getPropertyUrl(property));
}
