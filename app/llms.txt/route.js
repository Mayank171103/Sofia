import { SITE, SERVICES } from '../../lib/site';
import faq from '../../lib/faq.json';
export const dynamic = 'force-static';
export function GET() {
  const body = [`# ${SITE.name}`, '', '> Business automation, website and app development, and SEO + GEO for service businesses. Each service is available on its own.', '',
    `Serves: ${SITE.areas.join(', ')}`, `Contact: ${SITE.email}, ${SITE.phone}`, '', '## Services', ...SERVICES.map((s) => `- [${s.name}](${SITE.url}/services/${s.slug}): ${s.blurb}`), '', '## FAQ',
    ...faq.flatMap((g) => g.items.map(([q, a]) => `### ${q}\n${a}`))].join('\n');
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
