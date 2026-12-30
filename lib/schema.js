import { SITE, SERVICES } from './site';
export const orgSchema = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': SITE.url + '/#org',
  name: SITE.name, url: SITE.url, email: SITE.email, telephone: SITE.tel, logo: SITE.url + '/logo-sofia-ai.png',
  areaServed: SITE.areas,
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services', itemListElement: SERVICES.map((s) => ({
    '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.blurb, url: `${SITE.url}/services/${s.slug}` } })) },
};
export const faqSchema = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
export const meta = (title, description, path) => ({ title, description, alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: SITE.name, type: 'website', images: ['/opengraph-image'] } });
