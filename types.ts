export enum UserRole {
  VISITOR = 'VISITOR',
  SUBSCRIBER = 'SUBSCRIBER',
  BUYER = 'BUYER',
  CREATOR = 'CREATOR',
  ADMIN = 'ADMIN',
}

export enum PricingTierName {
  FREE_TEASER = 'FREE_TEASER',
  PRO_BUILDER = 'PRO_BUILDER',
  FOUNDER_LIFETIME = 'FOUNDER_LIFETIME',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  savedIdeaIds: string[];
  purchasedIdeas: { ideaId: string; tier: PricingTierName }[];
  customBlueprints: IdeaKit[];
}

export type IdeaCategory =
  | 'All'
  | 'Mobile Apps'
  | 'Micro-SaaS'
  | 'AI Tools'
  | 'Chrome Extensions'
  | 'Developer Tools'
  | 'B2B SaaS'
  | 'Consumer Web';

export type BuildDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface VibeScore {
  score: number; // 0-100
  level: 'Ultra Vibeable (48h)' | 'High Feasibility' | 'Moderate Challenge' | 'Complex Architecture';
  buildTime: string;
  breakdown: string;
}

export interface OverviewSection {
  problem: string;
  targetMarket: string;
  whyNow: string;
  marketValidation: string;
  competitorGap: string;
}

export interface TechStackSpec {
  frontend: string;
  backend: string;
  database: string;
  aiModels?: string;
  auth: string;
  payments: string;
  hosting: string;
  mobile?: string;
}

export interface MarketingBattleplan {
  first100Users: string;
  distributionChannels: string[];
  twitterHook: string;
  productHuntHook: string;
  positioning: string;
  monetizationHooks: string[];
}

export interface BenchmarkApp {
  name: string;
  estMRR: string;
  description: string;
}

export interface ValidationData {
  demandProof: string; // e.g. "Verified 45k/mo search intent, $38k MRR benchmark"
  searchVolume: string; // e.g. "45,000 monthly searches"
  starterKitFeatures: string[]; // e.g. ["Complete Node/Express + Gemini API", "Cursor Rules File", "Verified Marketing Playbook"]
  deploymentTimeMinutes: number; // e.g. 15
}

export interface InfrastructureCostItem {
  service: string;
  category: 'Hosting' | 'Database' | 'AI / APIs' | 'Auth & Payments' | 'Domain & Misc';
  freeTier: string;
  paidTier: string;
  isFreeEligible: boolean;
}

export interface ScalingStage {
  stage: 'Stage 1: Launch MVP' | 'Stage 2: Growth' | 'Stage 3: High Scale';
  userRange: string;
  estMonthlyCost: string;
  infrastructure: string[];
  scalingTrigger: string;
}

export interface CostModel {
  canStartFree: boolean;
  estMvpMonthlyCost: string;
  costTypeSummary: 'Freely / Zero-Cost Launch' | 'Freemium / Low-Cost SaaS' | 'API Pay-As-You-Go';
  costBreakdown: InfrastructureCostItem[];
  scalingStages: ScalingStage[];
  costEfficiencyRatio: string;
}

export type LicenseType = 'Core' | 'Limited' | 'Exclusive';

export interface LicenseInfo {
  type: LicenseType;
  maxBuyers: number;
  claimed: number;
}

export interface IdeaKit {
  id: string;
  title: string;
  tagline: string;
  category: IdeaCategory;
  trendingScore: number; // e.g. 98/100
  estimatedMRR: string; // e.g. "$12,000/mo"
  timeToMVP: string; // e.g. "48 hours", "1 week"
  buildDifficulty: BuildDifficulty; // 'Easy' | 'Medium' | 'Hard'
  canBuildWithAI: boolean; // Can be built with AI (Cursor / Claude)
  isKillerIdea?: boolean; // $20k+ MRR Killer Idea status
  isValidated?: boolean; // Validated idea with turnkey starter kit & boilerplate
  validationData?: ValidationData;
  licenseInfo?: LicenseInfo;
  platforms: ('iOS' | 'Android' | 'Web' | 'Chrome Extension' | 'Desktop')[];
  vibeScore: VibeScore;
  overview: OverviewSection;
  recommendedStack: TechStackSpec;
  starterPrompt: string;
  templateBoilerplate: string;
  marketingStrategy: MarketingBattleplan;
  similarSuccessfulApps: BenchmarkApp[];
  pricingTiers: Record<PricingTierName, { price: number }>;
  costModel?: CostModel;
  isFeatured?: boolean;
  createdAt?: string;
}
