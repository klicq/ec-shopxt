import type { Metadata } from 'next';
import { routes, pageMeta } from '@/lib/routes';
import { PageView } from '@/components/page-view';
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.map((path) => ({ path: path.split('/') }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>;
}): Promise<Metadata> {
  const { path } = await params;
  const meta = pageMeta(path.join('/'));
  return { ...meta, openGraph: { ...meta, images: ['/images/hero.webp'] } };
}
export default async function Route({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  return <PageView path={path.join('/')} />;
}
