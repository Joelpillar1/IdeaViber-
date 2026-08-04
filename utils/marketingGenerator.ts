import { IdeaKit } from '../types';

export interface MobileGrowthHack {
  phase1Warmup: {
    title: string;
    timeline: string;
    objective: string;
    tactics: string[];
  };
  phase2ContentMarketFit: {
    title: string;
    timeline: string;
    objective: string;
    tactics: string[];
  };
  phase3TrendHijack: {
    title: string;
    timeline: string;
    objective: string;
    tactics: string[];
  };
  phase4ViewToInstall: {
    title: string;
    timeline: string;
    objective: string;
    tactics: string[];
  };
}

export interface MarketingBattleplan {
  mobileGrowthHack: MobileGrowthHack;
  copyPasteAssets: {
    coldDmScript: string;
    redditPostTemplate: string;
    tiktokVideoScript: string;
    productHuntMakerComment: string;
  };
}

export function getDetailedMarketingBattleplan(idea: Partial<IdeaKit>): MarketingBattleplan {
  const title = idea.title || 'App';
  const targetMarket = idea.overview?.targetMarket || 'target users';
  const problem = idea.overview?.problem || 'their core pain point';
  const positioning = idea.marketingStrategy?.positioning || idea.tagline || 'The fastest way to solve your daily bottleneck';

  return {
    mobileGrowthHack: {
      phase1Warmup: {
        title: 'Phase 1: Algorithmic Seed & Account Warmup Protocol',
        timeline: 'Days 1 – 5 (Goal: Escape 0-View Jail & Train Algorithm)',
        objective: 'Establish authentic human signal on TikTok, Instagram Reels & YouTube Shorts before uploading a single video.',
        tactics: [
          `Create dedicated brand handles on TikTok & Instagram with a 1-second value bio: "The 3-second ${title} app for ${targetMarket}."`,
          `STRICT RULE: Do NOT post any content for the first 5 days. Run a 15-minute daily "human warming session" (search, like, save, comment on niche posts).`,
          `Train platform AI vector embeddings by following top 20 creators in your exact domain (${targetMarket}).`,
          `Set up a bio deep-link (Branch.io or direct App Store Smart Banner) with attribution tracking enabled.`,
        ],
      },
      phase2ContentMarketFit: {
        title: 'Phase 2: Content-Market Fit (CMF) Hook Testing Matrix',
        timeline: 'Days 6 – 15 (Goal: Find 1 Winning >50k Impression Format)',
        objective: 'Test 3 core short-form video hook archetypes to discover what native content pattern triggers organic distribution.',
        tactics: [
          `Archetype A (Pain Agitation): "If you're still doing [Tedious Task] manually in 2026, stop right now."`,
          `Archetype B (Split-Screen Demo): Top screen shows tedious legacy process vs bottom screen showing 3-second ${title} speed.`,
          `Archetype C (POV / Unfiltered Native): Raw iPhone screen recording walking through the 1-click magic moment with text-to-speech voiceover.`,
          `Publish 1 video daily per account. Track metrics: Double down on formats achieving >40% 3-second retention and >12% completion rate.`,
        ],
      },
      phase3TrendHijack: {
        title: 'Phase 3: Viral Trend & Audio Momentum Hijack',
        timeline: 'Days 16 – 22 (Goal: Scale 100k+ Organic Views)',
        objective: 'Leverage trending short-form soundscapes & visual templates while maintaining direct relevance to your app utility.',
        tactics: [
          `Scan TikTok Commercial Audio Library and Instagram Reels Trending Audio weekly for rising tracks (<5,000 uses).`,
          `Seamlessly layer trending audio behind high-speed app walkthroughs—keep audio at 15% volume under text-to-speech voiceover.`,
          `Hijack viral visual meme formats (CapCut templates) by mapping relatable niche frustration directly to ${title}'s core benefit.`,
          `Engage in comment sections of viral industry videos with witty, value-first commentary (never spam download links).`,
        ],
      },
      phase4ViewToInstall: {
        title: 'Phase 4: Views-to-Installs Conversion Optimization',
        timeline: 'Days 23 – 30+ (Goal: High-Converting Download Flywheel)',
        objective: 'Turn viral impressions into direct App Store downloads & active daily users with zero friction.',
        tactics: [
          `Pin top 3 highest-converting video clips to profile header: 1) App Demo, 2) Core Problem Solved, 3) Social Proof / User Review.`,
          `Integrate subtle 1.5-second end-screen prompts: "Search '${title}' on App Store or tap link in bio."`,
          `Add pinned top comments on all videos pointing viewers to the bio link with a clear micro-incentive ("Free tier available now").`,
          `Monitor App Store Connect / Analytics conversion rates and adjust bio copy to mirror your highest-performing video hooks.`,
        ],
      },
    },
    copyPasteAssets: {
      coldDmScript: `Hey [Name]! Saw your recent post about struggling with ${problem}.

I felt the exact same pain, so I built a clean mobile app called ${title} (${positioning}). It solves this in 1 tap.

I'd love to send over a TestFlight / early VIP download link if you'd be open to giving it a quick spin! Let me know if you're interested.`,

      redditPostTemplate: `[Title] How I built an iOS / Web app to solve ${problem} after wasting 50+ hours on workarounds

Hey r/[Community],

Over the past few months, I noticed so many people in this sub running into the exact same issue: ${problem}.

Existing options were bloated, expensive, or desktop-only.

So I built ${title} to fix this on mobile. Here is how it works:
1. [Core Feature 1]
2. [Core Feature 3]
3. [Core Feature 3]

It's currently live on the App Store with a free tier. I'd genuinely love to hear your feedback or feature requests from the community!

Link in bio / comments if anyone wants to test it out.`,

      tiktokVideoScript: `[0-3s Hook]: "If you are a [Target Audience] still dealing with ${problem}, you need to see this."
[3-7s Problem Agitation]: "I used to waste hours doing [tedious step]. It drove me crazy until I built this."
[7-12s App Demo]: "Look at ${title}. You just tap here, and in 2 seconds it automatically [magical result]."
[12-15s CTA]: "Search '${title}' on the App Store or link in bio!"`,

      productHuntMakerComment: `Hey Product Hunt community! 👋

I'm [Your Name], founder of ${title}.

We built ${title} because existing solutions for ${targetMarket} were either too slow, desktop-clunky, or failed to solve ${problem} natively on mobile.

Key highlights of ${title}:
• ${positioning}
• Native speed & 1-tap mobile experience
• Generous free tier with offline support

Special Launch Deal: Use code 'PHVIP' for 50% off early lifetime access!

I'll be here all day answering your questions and taking feature requests. Let me know what you think!`,
    },
  };
}
