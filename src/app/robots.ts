import type { MetadataRoute } from 'next';
import { SITE, abs } from '@/lib/site';

// AI crawlers are explicitly welcome: being readable by them is what makes the business
// quotable in ChatGPT / Perplexity / Claude / Gemini answers (GEO).
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider', 'cohere-ai', 'Amazonbot',
];

export default function robots(): MetadataRoute.Robots {
  const disallow = ['/admin', '/api/'];
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow })),
    ],
    sitemap: abs('/sitemap.xml'),
    host: SITE.url,
  };
}
