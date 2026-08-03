import { IdeaKit, CostModel } from '../types';

export function getDefaultCostModel(idea: Partial<IdeaKit>): CostModel {
  const isAi = Boolean(
    idea.category === 'AI Tools' || 
    idea.title?.toLowerCase().includes('ai') || 
    idea.recommendedStack?.aiModels
  );

  const isMobile = Boolean(
    idea.platforms?.includes('iOS') || 
    idea.platforms?.includes('Android')
  );

  return {
    canStartFree: true,
    estMvpMonthlyCost: '$0/mo (Free Tiers) or ~$12/mo domain',
    costTypeSummary: isAi ? 'API Pay-As-You-Go' : 'Freely / Zero-Cost Launch',
    costEfficiencyRatio: 'High Efficiency: ~$15/mo infrastructure can support up to $5,000+ MRR (99.7% Gross Margin)',
    costBreakdown: [
      {
        service: 'Frontend & API Hosting (Vercel / Cloudflare Pages)',
        category: 'Hosting',
        freeTier: '100% Free (100 GB bandwidth, unlimited SSL, 100k requests/day)',
        paidTier: '$20/mo Pro (Custom domain teams & analytics)',
        isFreeEligible: true,
      },
      {
        service: 'Database & Auth (Supabase / Neon Postgres)',
        category: 'Database',
        freeTier: '100% Free (500 MB Postgres storage, 50k active auth users)',
        paidTier: '$25/mo Pro (8GB storage, daily backups, connection pooling)',
        isFreeEligible: true,
      },
      {
        service: isAi ? 'AI Inference Engine (Gemini 3.6 Flash)' : 'Third-Party Data APIs',
        category: 'AI / APIs',
        freeTier: isAi 
          ? '100% Free (Gemini Free Quota: 15 RPM / 1M TPM)' 
          : 'Free tier limits on developer API portals',
        paidTier: isAi 
          ? 'Pay-as-you-go (~$0.075 / 1M input tokens, ~$0.30 / 1M output tokens)' 
          : 'Pay-per-request subscriptions ($10 - $30/mo)',
        isFreeEligible: true,
      },
      {
        service: 'Payments & Billing (Stripe / Lemon Squeezy)',
        category: 'Auth & Payments',
        freeTier: '$0/mo fixed fees (Pay only 2.9% + 30¢ per successful transaction)',
        paidTier: 'Custom Enterprise volume discounts at $50k+ processing',
        isFreeEligible: true,
      },
      {
        service: isMobile ? 'Apple Developer & Google Play Accounts' : 'Custom Domain (.com / .io)',
        category: 'Domain & Misc',
        freeTier: isMobile ? 'Android $25 1-time fee / Apple $99/yr' : 'Free .vercel.app / .pages.dev subdomains',
        paidTier: 'Custom Brand Domain (~$10–$14/yr on Namecheap/Cloudflare)',
        isFreeEligible: !isMobile,
      }
    ],
    scalingStages: [
      {
        stage: 'Stage 1: Launch MVP',
        userRange: '0 - 100 Active Users',
        estMonthlyCost: '$0 - $12/mo',
        infrastructure: [
          'Vercel / Cloudflare Hobby Tier ($0/mo)',
          'Supabase Free Postgres ($0/mo)',
          'Gemini 3.6 Flash Free Tier Quota ($0/mo)',
          'Stripe Pay-as-you-go billing ($0 fixed fee)'
        ],
        scalingTrigger: 'Run completely FREE on free tiers. Only pay $10-$12/yr for a custom domain.'
      },
      {
        stage: 'Stage 2: Growth',
        userRange: '100 - 1,000 Active Users',
        estMonthlyCost: '$25 - $75/mo',
        infrastructure: [
          'Supabase Pro Plan ($25/mo for connection pooling & backups)',
          'Gemini API Pay-as-you-go tokens (~$10 - $30/mo usage)',
          'Upstash Redis Caching ($0 - $10/mo for fast API response caching)',
          'Vercel Hobby or Pro ($0 - $20/mo)'
        ],
        scalingTrigger: 'Stage to scale when database exceeds 500MB or API traffic hits rate limit thresholds. Upgrade DB first.'
      },
      {
        stage: 'Stage 3: High Scale',
        userRange: '1,000 - 10,000+ Active Users',
        estMonthlyCost: '$100 - $350/mo',
        infrastructure: [
          'Dedicated Railway / AWS Container Cluster ($50 - $120/mo)',
          'Dedicated Supabase / Postgres Instance ($60 - $150/mo)',
          'Gemini / AI Model Token Usage ($50 - $200/mo depending on traffic)',
          'Cloudflare Enterprise CDN & Anti-DDoS ($0 - $20/mo)'
        ],
        scalingTrigger: 'Scale infrastructure automatically with background queue workers (BullMQ/Redis) and response caching.'
      }
    ]
  };
}
