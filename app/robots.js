import { SITE } from '../lib/site';
export default function robots() {
  return { rules: [{ userAgent: '*', allow: '/' }, { userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended'], allow: '/' }], sitemap: SITE.url + '/sitemap.xml' };
}
