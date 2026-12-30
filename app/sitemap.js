import { SITE, SERVICES } from '../lib/site';
export default function sitemap() {
  return ['', '/services', ...SERVICES.map((s) => `/services/${s.slug}`), '/about', '/faq', '/contact'].map((p) => ({ url: SITE.url + p, priority: p ? 0.8 : 1 }));
}
