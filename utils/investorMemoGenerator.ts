import { IdeaKit } from '../types';
import { getDetailedStarterPrompt } from './promptGenerator';
import { getEnhancedCostModel } from './costModel';

export function generateInvestorMemoMarkdown(idea: IdeaKit): string {
  if (!idea) return '';

  const costModel = getEnhancedCostModel(idea);
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Calculate pricing numbers
  const initialPrice = idea.pricingTiers && idea.pricingTiers.PRO_BUILDER
    ? (typeof idea.pricingTiers.PRO_BUILDER.price === 'number'
        ? idea.pricingTiers.PRO_BUILDER.price
        : parseInt(String(idea.pricingTiers.PRO_BUILDER.price).replace(/[^0-9]/g, '')) || 29)
    : 29;

  const baseSubs = 250;
  const grossMRR = baseSubs * initialPrice;
  const grossARR = grossMRR * 12;

  // 12-Month Projections Table
  const monthlyGrowthRate = 0.12;
  const churnRate = 0.05;
  const projectionRows: string[] = [];
  
  for (let m = 1; m <= 12; m++) {
    const projectedSubs = Math.round(baseSubs * Math.pow(1 + monthlyGrowthRate - churnRate, m - 1));
    const projectedMRR = projectedSubs * initialPrice;
    const projectedARR = projectedMRR * 12;
    projectionRows.push(
      `| Month ${m} | ${projectedSubs.toLocaleString()} subs | $${projectedMRR.toLocaleString()}/mo | $${projectedARR.toLocaleString()} |`
    );
  }

  const benchmarkList = idea.similarSuccessfulApps && idea.similarSuccessfulApps.length > 0
    ? idea.similarSuccessfulApps.map(b => `- **${b.name}** (${b.estMRR}): ${b.description}`).join('\n')
    : '- Industry Benchmarks: Standard high-margin B2B/Consumer SaaS verticals with strong organic adoption.';

  const channelsList = idea.marketingStrategy?.distributionChannels && idea.marketingStrategy.distributionChannels.length > 0
    ? idea.marketingStrategy.distributionChannels.map(c => `- ${c}`).join('\n')
    : '- Twitter / X Organic Building\n- Product Hunt Launch\n- Niche Reddit & Discord Communities\n- Direct SEO Keyword Content';

  const starterKitFeatures = idea.validationData?.starterKitFeatures && idea.validationData.starterKitFeatures.length > 0
    ? idea.validationData.starterKitFeatures.map(f => `- ${f}`).join('\n')
    : '- Full-Stack Architecture & AI System Specs\n- Pre-configured Database Schemas & API Proxies\n- Stripe & Auth Integration Ready';

  return `================================================================================
INVESTMENT MEMO & EXECUTIVE TECHNICAL DOSSIER
CONFIDENTIAL - PREPARED FOR INVESTOR & FOUNDER REVIEW
================================================================================

PROJECT NAME:         ${idea.title.toUpperCase()}
CATEGORY:             ${idea.category}
PLATFORMS:            ${idea.platforms?.join(', ') || 'Web / Mobile'}
DATE OF DOSSIER:      ${dateStr}
BLUEPRINT SCORE:      ${idea.vibeScore?.score || 95}% (${idea.vibeScore?.level || 'Ultra Vibeable'})
TARGET MVP MRR:       ${idea.estimatedMRR.replace(/EST|Potential/gi, '').trim()}
BUILD TIME TO MVP:    ${idea.timeToMVP} (${idea.validationData?.deploymentTimeMinutes || 15} mins setup)

--------------------------------------------------------------------------------
1. EXECUTIVE SUMMARY & INVESTMENT THESIS
--------------------------------------------------------------------------------

### Tagline & Core Proposition
> "${idea.tagline}"

### Executive Thesis
${idea.title} represents a high-leverage, fast-to-market opportunity in the ${idea.category} domain. Designed for immediate turn-key deployment, the product targets operational friction points with AI-automated workflows and modern client UX.

- **Problem:** ${idea.overview.problem}
- **Target Market:** ${idea.overview.targetMarket}
- **Why Now:** ${idea.overview.whyNow}
- **Unfair Advantage & Competitor Gap:** ${idea.overview.competitorGap}

--------------------------------------------------------------------------------
2. MARKET VALIDATION & BENCHMARKS
--------------------------------------------------------------------------------

### Demand Proof & Search Volume
- **Market Demand Proof:** ${idea.validationData?.demandProof || idea.overview.marketValidation || 'Verified high organic search intent and strong user willingness to pay.'}
- **Monthly Search Volume:** ${idea.validationData?.searchVolume || '45,000+ monthly targeted keyword queries'}
- **Turnkey Starter Kit Deployment:** ${idea.validationData?.deploymentTimeMinutes || 15} minutes setup time

### Comparable Successful Market Benchmarks
${benchmarkList}

--------------------------------------------------------------------------------
3. FINANCIAL MODEL & UNIT ECONOMICS
--------------------------------------------------------------------------------

### Base Unit Economics (Pro Model)
- **Target ARPU (Average Revenue Per User):** $${initialPrice}/month
- **Base Customer Milestone:** ${baseSubs} subscribers
- **Projected Base MRR:** $${grossMRR.toLocaleString()}/month
- **Projected Base ARR:** $${grossARR.toLocaleString()}/year
- **Estimated Gross Margin:** ~88% (Software-standard gross margin)
- **Estimated MVP Infra Cost:** ${costModel.estMvpMonthlyCost}

### 12-Month Projections (12% MoM Net Growth, 5% Monthly Churn)
| Timeline | Active Subscribers | Projected Monthly MRR | Projected Annual Run Rate |
|:---------|:-------------------|:----------------------|:--------------------------|
${projectionRows.join('\n')}

--------------------------------------------------------------------------------
4. GO-TO-MARKET (GTM) & DISTRIBUTION PLAYBOOK
--------------------------------------------------------------------------------

### Positioning Statement
> "${idea.marketingStrategy?.positioning || idea.tagline}"

### First 100 Users Strategy
${idea.marketingStrategy?.first100Users || 'Direct founder outreach on niche communities, building in public on Twitter, and launching an early-access waitlist.'}

### Primary Distribution Channels
${channelsList}

### Viral Hooks & Copy Frameworks
- **Twitter / X Viral Launch Hook:**
  "${idea.marketingStrategy?.twitterHook || `We built ${idea.title} in ${idea.timeToMVP} to solve ${idea.overview.problem.slice(0, 80)}... here is how it works 👇`}"
- **Product Hunt Launch Tagline:**
  "${idea.marketingStrategy?.productHuntHook || `${idea.title} - ${idea.tagline}`}"

--------------------------------------------------------------------------------
5. RECOMMENDED TECH STACK & SYSTEM ARCHITECTURE
--------------------------------------------------------------------------------

- **Frontend:** ${idea.recommendedStack.frontend}
- **Backend:** ${idea.recommendedStack.backend}
- **Database:** ${idea.recommendedStack.database}
- **AI Engine / Processing:** ${idea.recommendedStack.aiModels || 'Gemini 3.6 Flash / OpenAI GPT-4o'}
- **Authentication:** ${idea.recommendedStack.auth}
- **Payments & Billing:** ${idea.recommendedStack.payments}
- **Hosting / CDN:** ${idea.recommendedStack.hosting}
${idea.recommendedStack.mobile ? `- **Mobile Framework:** ${idea.recommendedStack.mobile}` : ''}

### Build Difficulty & AI Feasibility
- **Build Difficulty:** ${idea.buildDifficulty}
- **AI Codeability:** ${idea.canBuildWithAI ? '100% Codeable using AI Agents (Cursor, Claude, Windsurf)' : 'Requires minimal custom glue logic'}
- **Vibe Score Breakdown:** ${idea.vibeScore?.breakdown || 'Optimized component architecture with minimal external service dependencies.'}

--------------------------------------------------------------------------------
6. INFRASTRUCTURE & SCALING COST MODEL
--------------------------------------------------------------------------------

- **Launch Strategy:** ${costModel.costTypeSummary}
- **Can Start Free:** ${costModel.canStartFree ? 'YES (Eligible for zero-cost free tiers)' : 'NO (Pay-as-you-go APIs required)'}
- **Cost Efficiency Ratio:** ${costModel.costEfficiencyRatio}

### Infrastructure Scaling Stages
${costModel.scalingStages.map(s => `
#### ${s.stage} (${s.userRange})
- **Est. Monthly Cost:** ${s.estMonthlyCost}
- **Infrastructure:** ${s.infrastructure.join(', ')}
- **Scaling Trigger:** ${s.scalingTrigger}
`).join('\n')}

--------------------------------------------------------------------------------
7. RISK ANALYSIS & MITIGATION
--------------------------------------------------------------------------------

| Execution Risk | Severity | Mitigation Strategy |
|:---------------|:---------|:--------------------|
| **Customer Churn** | Medium | Implement onboarding checklists, automated re-engagement triggers, and weekly usage summaries. |
| **API Costs & Rate Limits** | Low/Medium | Utilize response caching, token usage throttling per user, and fallback model providers. |
| **Market Competition** | Medium | Maintain rapid shipping velocity, focus on tight niche positioning, and offer superior UX. |
| **Platform Lock-in** | Low | Modularize database adapters and route handlers using standard REST/Express interfaces. |

--------------------------------------------------------------------------------
8. AI CURSOR / SYSTEM BLUEPRINT PROMPT
--------------------------------------------------------------------------------

\`\`\`markdown
${getDetailedStarterPrompt(idea)}
\`\`\`

================================================================================
END OF INVESTMENT MEMO - GENERATED BY AI BLUEPRINT VAULT
================================================================================
`;
}
