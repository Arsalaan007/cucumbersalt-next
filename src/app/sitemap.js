import { site } from '@/config';
export const dynamic = 'force-static';
export default function sitemap() {
  return ['', 'print/', 'videos/', 'connect/'].map((p) => ({ url: `${site.url}/${p}`, changeFrequency: 'monthly' }));
}
