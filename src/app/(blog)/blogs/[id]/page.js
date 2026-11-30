import { permanentRedirect } from 'next/navigation';

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function LegacyBlogRedirect(props) {
  const params = await props.params;
  const slug = params?.id ? encodeURIComponent(decodeURIComponent(params.id.toString())) : '';
  permanentRedirect(slug ? `/blog/${slug}` : '/blog');
}
