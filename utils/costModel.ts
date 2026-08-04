import { IdeaKit, CostModel, InfrastructureCostItem } from '../types';

export function isMobileApp(idea: Partial<IdeaKit>): boolean {
  if (!idea) return false;

  const hasMobilePlatform = idea.platforms?.some((p) => {
    const l = p.toLowerCase();
    return (
      l.includes('ios') ||
      l.includes('android') ||
      l.includes('mobile') ||
      l.includes('expo') ||
      l.includes('react native') ||
      l.includes('flutter')
    );
  });

  const categoryIsMobile = idea.category?.toLowerCase().includes('mobile');

  const stackHasMobile = Boolean(
    idea.recommendedStack?.mobile ||
      (idea.recommendedStack?.frontend &&
        (idea.recommendedStack.frontend.toLowerCase().includes('react native') ||
          idea.recommendedStack.frontend.toLowerCase().includes('flutter') ||
          idea.recommendedStack.frontend.toLowerCase().includes('expo') ||
          idea.recommendedStack.frontend.toLowerCase().includes('swift') ||
          idea.recommendedStack.frontend.toLowerCase().includes('kotlin')))
  );

  const textMatchesMobile = Boolean(
    idea.title?.toLowerCase().includes('mobile app') ||
      idea.title?.toLowerCase().includes('ios') ||
      idea.title?.toLowerCase().includes('android') ||
      idea.tagline?.toLowerCase().includes('app store') ||
      idea.overview?.problem?.toLowerCase().includes('mobile app') ||
      idea.overview?.problem?.toLowerCase().includes('app store')
  );

  return Boolean(hasMobilePlatform || categoryIsMobile || stackHasMobile || textMatchesMobile);
}

export function getDefaultCostModel(idea: Partial<IdeaKit>): CostModel {
  const isAi = Boolean(
    idea.category === 'AI Tools' ||
      idea.title?.toLowerCase().includes('ai') ||
      idea.recommendedStack?.aiModels
  );

  const isMobile = isMobileApp(idea);

  const appleStoreFeeItem: InfrastructureCostItem = {
    service: 'Apple Developer Program & App Store Fee',
    category: 'Store & Distribution',
    freeTier: '$99/year Apple Developer Membership Fee + 15% App Store Fee (Small Business Program)',
    paidTier: '30% standard App Store fee for revenue > $1M/yr (+ $25 1-time Google Play fee)',
    isFreeEligible: false,
  };

  const domainCostItem: InfrastructureCostItem = {
    service: 'Custom Brand Domain (.com / .io / .app)',
    category: 'Domain & Branding',
    freeTier: '$10 – $14/year Custom Domain (Namecheap, Cloudflare Registrar, GoDaddy)',
    paidTier: 'Premium TLDs (.io / .ai) ~$35–$65/year',
    isFreeEligible: false,
  };

  const costBreakdown: InfrastructureCostItem[] = [];

  if (isMobile) {
    costBreakdown.push(appleStoreFeeItem);
  }

  costBreakdown.push(
    domainCostItem,
    {
      service: 'Frontend & API Hosting (Vercel / Cloudflare Pages / Netlify - Optional Free Tier)',
      category: 'Hosting',
      freeTier: '100% Free Option (100 GB bandwidth, unlimited SSL, 100k requests/day)',
      paidTier: '$20/mo Pro (Team collaboration & advanced analytics)',
      isFreeEligible: true,
    },
    {
      service: 'Database & Auth (Supabase / Neon Postgres / Firebase)',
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
      service: 'Payments & In-App Purchases (RevenueCat / Stripe)',
      category: 'Auth & Payments',
      freeTier: '$0/mo fixed fees (RevenueCat free up to $2.5k MTR; Stripe 2.9% + 30¢)',
      paidTier: '1% RevenueCat fee above $2.5k MTR / Enterprise volume discounts',
      isFreeEligible: true,
    }
  );

  return {
    canStartFree: false,
    estMvpMonthlyCost: isMobile
      ? '$99/yr Apple Developer Fee + ~$10–$14/yr Custom Domain ($0/mo Free Tier Infra)'
      : '~$10–$14/yr Custom Domain + $0/mo Free Tier Infra',
    costTypeSummary: isMobile
      ? 'App Store Membership + Domain + Free Tier Infra'
      : 'Custom Domain + Free Tier Infra',
    costEfficiencyRatio: isMobile
      ? 'High Efficiency: $99/yr Apple fee + domain supports up to 100k+ downloads (85% Net Margin after 15% Apple Fee)'
      : 'High Efficiency: ~$10–$14/yr domain + free tier hosting can support up to $5,000+ MRR (99.8% Gross Margin)',
    costBreakdown,
    scalingStages: [
      {
        stage: 'Stage 1: Launch MVP',
        userRange: '0 - 100 Active Users',
        estMonthlyCost: isMobile ? '$99/yr Apple Fee + ~$10–$14/yr Domain' : '~$10–$14/yr Custom Domain',
        infrastructure: isMobile
          ? [
              'Custom Domain Name (~$10–$14/yr mandatory brand domain)',
              'Apple Developer Program ($99/yr mandatory Store fee)',
              'Google Play Console Account ($25 one-time fee)',
              'Vercel / Cloudflare Pages (Optional $0/mo Web Landing Page)',
              'Expo / React Native Free Build Service ($0/mo)',
              'Supabase / Firebase Free Postgres ($0/mo)',
              'RevenueCat Free In-App Purchase SDK ($0/mo up to $2.5k MTR)'
            ]
          : [
              'Custom Domain Name (~$10–$14/yr mandatory brand domain)',
              'Vercel / Cloudflare Pages Optional Free Tier ($0/mo)',
              'Supabase Free Postgres ($0/mo)',
              'Gemini 3.6 Flash Free Tier Quota ($0/mo)',
              'Stripe Pay-as-you-go billing ($0 fixed fee)'
            ],
        scalingTrigger: isMobile
          ? '📱 Strategy Tip: Starting with iOS users is advisable; you can add Android later to validate demand faster. Must pay $99/yr Apple Developer Fee and ~$10/yr custom domain.'
          : 'Always includes ~$10-$14/yr custom domain fee. Infrastructure runs 100% free on Vercel/Cloudflare options.'
      },
      {
        stage: 'Stage 2: Growth',
        userRange: '100 - 1,000 Active Users',
        estMonthlyCost: isMobile ? '$25 - $75/mo + $99/yr Apple Fee' : '$25 - $75/mo',
        infrastructure: [
          'Custom Brand Domain Name (~$10–$14/yr)',
          'Supabase Pro Plan ($25/mo for connection pooling & backups)',
          'Gemini API Pay-as-you-go tokens (~$10 - $30/mo usage)',
          'Vercel / Cloudflare Optional Pro Plan ($0 - $20/mo)',
          'Apple Store Fee ($99/yr if mobile)',
          'EAS Expo Pro Build Service ($0 - $29/mo if mobile)'
        ],
        scalingTrigger: 'Stage to scale when database exceeds 500MB or API traffic hits rate limit thresholds. Upgrade DB first.'
      },
      {
        stage: 'Stage 3: High Scale',
        userRange: '1,000 - 10,000+ Active Users',
        estMonthlyCost: '$100 - $350/mo',
        infrastructure: [
          'Custom Brand Domain Name (~$10–$14/yr)',
          'Dedicated Railway / AWS Container Cluster ($50 - $120/mo)',
          'Dedicated Supabase / Postgres Instance ($60 - $150/mo)',
          'Vercel / Cloudflare Enterprise / Pro Tier ($20 - $100/mo)',
          'Apple Store Fee ($99/yr + 15% Small Business Commission if mobile)',
          'RevenueCat Pro Tier (~1% MTR)'
        ],
        scalingTrigger: 'Scale infrastructure automatically with background queue workers (BullMQ/Redis) and response caching.'
      }
    ]
  };
}

export function getEnhancedCostModel(idea: Partial<IdeaKit>): CostModel {
  const isMobile = isMobileApp(idea);
  const baseCostModel = idea.costModel ? { ...idea.costModel } : getDefaultCostModel(idea);

  let updatedBreakdown = [...(baseCostModel.costBreakdown || [])];

  // 1. Ensure Custom Domain cost is present and not $0 / free subdomain
  const domainIndex = updatedBreakdown.findIndex(
    (item) =>
      item.service.toLowerCase().includes('domain') ||
      item.category?.toLowerCase().includes('domain')
  );

  const domainItem: InfrastructureCostItem = {
    service: 'Custom Brand Domain (.com / .io / .app)',
    category: 'Domain & Branding',
    freeTier: '$10 – $14/year Custom Domain (Namecheap, Cloudflare Registrar, GoDaddy)',
    paidTier: 'Premium TLDs (.io / .ai) ~$35–$65/year',
    isFreeEligible: false,
  };

  if (domainIndex >= 0) {
    updatedBreakdown[domainIndex] = domainItem;
  } else {
    const insertIdx = isMobile ? 1 : 0;
    updatedBreakdown.splice(insertIdx, 0, domainItem);
  }

  // 2. Adjust Vercel/Cloudflare hosting items to explicitly clarify Vercel is an optional free hosting choice
  updatedBreakdown = updatedBreakdown.map((item) => {
    if (item.service.toLowerCase().includes('vercel') || item.service.toLowerCase().includes('hosting')) {
      return {
        ...item,
        service: 'Frontend & API Hosting (Vercel / Cloudflare Pages / Netlify - Optional Free Tier)',
        freeTier: '100% Free Option (100 GB bandwidth, unlimited SSL, 100k requests/day)',
      };
    }
    return item;
  });

  // 3. Ensure Apple Store Fee is present if mobile app
  if (isMobile) {
    const hasAppleFee = updatedBreakdown.some(
      (item) =>
        item.service.toLowerCase().includes('apple') ||
        item.service.toLowerCase().includes('app store') ||
        item.freeTier.toLowerCase().includes('apple')
    );

    if (!hasAppleFee) {
      updatedBreakdown.unshift({
        service: 'Apple Developer Program & App Store Fee',
        category: 'Store & Distribution',
        freeTier: '$99/year Apple Developer Membership Fee + 15% App Store Fee (Small Business Program)',
        paidTier: '30% standard App Store fee for revenue > $1M/yr (+ $25 1-time Google Play fee)',
        isFreeEligible: false,
      });
    } else {
      updatedBreakdown = updatedBreakdown.map((item) => {
        if (item.service.toLowerCase().includes('apple') || item.service.toLowerCase().includes('app store')) {
          return {
            ...item,
            freeTier: '$99/year Apple Developer Membership Fee + 15% App Store Fee (Small Business Program)',
          };
        }
        return item;
      });
    }
  }

  // 4. Update estMvpMonthlyCost & costTypeSummary to reflect domain & store fee cleanly without $8.25/mo
  let updatedMvpCost = isMobile
    ? '$99/yr Apple Developer Fee + ~$10–$14/yr Custom Domain ($0/mo Free Tier Infra)'
    : '~$10–$14/yr Custom Domain + $0/mo Free Tier Infra';

  return {
    ...baseCostModel,
    canStartFree: false,
    estMvpMonthlyCost: updatedMvpCost,
    costTypeSummary: isMobile
      ? 'App Store Membership + Domain + Free Tier Infra'
      : 'Custom Domain + Free Tier Infra',
    costBreakdown: updatedBreakdown,
  };
}
