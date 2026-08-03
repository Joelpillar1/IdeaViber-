import { IdeaKit, PricingTierName } from './types';

export const CATEGORIES = [
  'All',
  'Mobile Apps',
  'Micro-SaaS',
  'AI Tools',
  'Chrome Extensions',
  'Developer Tools',
  'B2B SaaS',
  'Consumer Web',
] as const;

export const FEATURED_TAGS = [
  '🔥 $20k+ Killer List',
  '⚡ 100% Built with AI',
  '🚀 Weekend MVP',
  '📱 Mobile First',
  '🤖 AI Powered',
];

export const INITIAL_IDEAS: IdeaKit[] = [
  {
    id: 'b2b-leadforge-ai',
    title: 'LeadForge AI — Autonomous B2B Prospecting & Scraping Engine',
    tagline: 'Scrape niche directories, find verified decision-maker emails, and generate personalized multi-channel cold sequences in 1-click.',
    category: 'B2B SaaS',
    trendingScore: 99,
    estimatedMRR: '$38,000/mo Potential',
    timeToMVP: '3 days',
    buildDifficulty: 'Medium',
    canBuildWithAI: true,
    isKillerIdea: true,
    isValidated: true,
    licenseInfo: {
      type: 'Limited',
      maxBuyers: 5,
      claimed: 2,
    },
    validationData: {
      demandProof: 'Verified 85,000/mo buyer search intent. Clay & Instantly ($30M+ ARR) benchmark market validation.',
      searchVolume: '85,000 monthly searches for B2B lead enrichment & cold email sequence automation',
      starterKitFeatures: [
        'Complete Express + Gemini 3.6 Flash Email Generator',
        'Cursor Rules Spec File (.cursorrules)',
        'Full Supabase DB Schema & SQL Migration',
        'Verified Day 1 Agency Cold Outreach Strategy Script'
      ],
      deploymentTimeMinutes: 20
    },
    platforms: ['Web'],
    isFeatured: true,
    vibeScore: {
      score: 93,
      level: 'High Feasibility',
      buildTime: '3 Days with Express + Puppeteer/Apify + Gemini Flash',
      breakdown: 'Web scraping pipeline combined with email verification API (Hunter/ZeroBounce) and Gemini Flash for hyper-personalized messaging.',
    },
    overview: {
      problem: 'Sales teams and agencies spend 15+ hours weekly manually finding target leads, verifying emails, and drafting unique outreach emails.',
      targetMarket: 'B2B agencies, SDRs, SaaS founders, growth marketers, recruitment firms.',
      whyNow: 'Generalized cold email blasts get marked as spam. Hyper-specific, trigger-based personalized outreach converts 5x better.',
      marketValidation: 'Clay ($1.3B valuation), Instantly ($30M+ ARR), and Apollo prove massive demand for data enrichment and automated sequence building.',
      competitorGap: 'Clay costs $149–$800/mo and has a steep learning curve. LeadForge provides a streamlined 3-step workflow at $49/mo.',
    },
    recommendedStack: {
      frontend: 'Next.js 15 (App Router) + Tailwind CSS + TanStack Table',
      backend: 'Express Node.js / BullMQ Async Queue',
      database: 'Supabase Postgres + Redis Queue',
      aiModels: 'Gemini 3.6 Flash (Fast lead categorization & personalized email generation)',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel + Railway (Scraper Queue)',
    },
    starterPrompt: `Act as a senior full-stack engineer. Build LeadForge B2B lead enrichment engine:
1. Input: User enters a search query (e.g., "Dental clinics in Austin, TX with over 10 employees") or uploads a CSV of company domains.
2. Scraping Service: Fetch company website meta, LinkedIn page, and contact page. Extract founder/CEO names and social links.
3. Enrichment & Email Finder: Call email finder API (or pattern generator first.last@company.com) + DNS MX validation.
4. AI Personalization: Pass extracted company news/tagline to Gemini Flash to generate a 3-paragraph personalized cold email.
5. Table Dashboard: Render exportable data table with filter chips, verified badge, and "Send Sequence" button.`,
    templateBoilerplate: `// LeadForge Personalization Engine
import { GoogleGenAI } from '@google/genai';

export async function generateLeadPersonalization(companyName: string, bioText: string, founderName: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: \`Target: \${founderName} at \${companyName}.
Company Bio: \${bioText}.
Write a non-spammy 3-sentence icebreaker mentioning a specific detail from their bio.\`,
  });

  return response.text;
}`,
    marketingStrategy: {
      first100Users: 'Cold email 50 agency owners on Twitter/LinkedIn offering 500 free enriched lead credits.',
      distributionChannels: ['r/sales and r/SaaS', 'Cold Email Mastermind Slack communities', 'Product Hunt launch'],
      twitterHook: 'Clay costs $300/mo for basic lead enrichment. Here is how I built an AI lead scraper that finds verified emails in 30 seconds 🧵',
      productHuntHook: 'LeadForge AI — Find verified B2B leads & generate personalized sequences in 1-click.',
      positioning: 'Frictionless B2B lead enrichment for growth-focused agencies.',
      monetizationHooks: ['Starter ($49/mo): 1,000 verified leads/mo', 'Pro ($149/mo): 5,000 verified leads/mo + automated email sender'],
    },
    similarSuccessfulApps: [
      { name: 'Clay.com', estMRR: '$2,500,000/mo', description: 'Data enrichment & AI outbound platform.' },
      { name: 'Instantly.ai', estMRR: '$1,800,000/mo', description: 'Cold email automation platform.' },
      { name: 'Findymail', estMRR: '$40,000/mo', description: 'B2B email finder tool.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 49 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 199 },
    },
  },
  {
    id: 'substack-to-video-generator',
    title: 'Shortify — Article to Viral TikTok & Reel Creator',
    tagline: 'Paste any blog post, newsletter, or URL. Automatically generate 60-second captioned video scripts with AI narration and stock clips.',
    category: 'AI Tools',
    trendingScore: 98,
    estimatedMRR: '$32,000/mo Potential',
    timeToMVP: '3 days',
    buildDifficulty: 'Medium',
    canBuildWithAI: true,
    isKillerIdea: true,
    isValidated: true,
    licenseInfo: {
      type: 'Exclusive',
      maxBuyers: 1,
      claimed: 0,
    },
    validationData: {
      demandProof: '120k+ creators active on Substack & Beehiiv. High willingness-to-pay ($29-$89/mo) for auto-video repurposing.',
      searchVolume: '62,000 monthly searches for article-to-video and Substack TikTok generators',
      starterKitFeatures: [
        'Gemini 3.1 TTS Audio Synthesis Integration',
        'Remotion MP4 Video Render Pipeline',
        'Substack/Medium HTML Content Scraper API',
        'Substack Author Twitter Cold Pitch Templates'
      ],
      deploymentTimeMinutes: 25
    },
    platforms: ['Web'],
    isFeatured: true,
    vibeScore: {
      score: 90,
      level: 'High Feasibility',
      buildTime: '3 Days with Remotion / FFmpeg + Gemini TTS',
      breakdown: 'Text extraction with Cheerio. Gemini summarizes into a 5-bullet video script. Gemini TTS or ElevenLabs synthesizes voice audio. Remotion renders vertical MP4 video directly.',
    },
    overview: {
      problem: 'Writers and newsletter creators produce great long-form written content but miss out on millions of views on TikTok, YouTube Shorts, and Reels because video creation takes hours.',
      targetMarket: 'Newsletter operators, Substack writers, tech bloggers, marketing agencies.',
      whyNow: 'Short-form vertical video is the #1 organic traffic engine across all major platforms.',
      marketValidation: 'OpusClip ($1M+ ARR), InVideo, and Storyblocks demonstrate huge willingness to pay for video repurposing.',
      competitorGap: 'Existing tools only slice existing videos. Shortify converts TEXT into a brand-new vertical video with captions, AI voice, and background visual loops.',
    },
    recommendedStack: {
      frontend: 'React + Tailwind CSS + Remotion Player',
      backend: 'Express Node.js / Node FFmpeg / Remotion Lambda',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash (Script summarize) + Gemini TTS (High quality voice)',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel + AWS Lambda (Video Rendering)',
    },
    starterPrompt: `Build Shortify content transformer:
1. URL Input: User inputs a Substack or Blog URL.
2. Content Scraper: Fetch article HTML using cheerio, extract body text.
3. AI Scriptwriting: Call Gemini Flash to condense text into a 60-second punchy video script with 5 scenes: { sceneNumber, voiceoverText, visualPrompt, durationSeconds }.
4. Audio Synthesis: Call Gemini TTS API (gemini-3.1-flash-tts-preview) to generate voiceover MP3.
5. Remotion Render: Display interactive HTML5 vertical video preview with animated karaoke word-by-word captions.`,
    templateBoilerplate: `// Gemini TTS Voiceover Generator
import { GoogleGenAI, Modality } from '@google/genai';

export async function generateVoiceover(scriptText: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-tts-preview',
    contents: [{ parts: [{ text: \`Say energetically: \${scriptText}\` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio;
}`,
    marketingStrategy: {
      first100Users: 'Convert 20 popular Substack articles into TikTok videos for free, tag the authors on X/Twitter, and show them "Here is your latest post turned into 50k views on TikTok."',
      distributionChannels: ['Substack & Beehiiv creator communities', 'X/Twitter writer circles', 'Product Hunt launch'],
      twitterHook: 'Most writers leave 90% of their audience on the table by ignoring TikTok. Here is a 3-day app I built that turns any Substack link into a viral video in 60s 🧵',
      productHuntHook: 'Shortify — Turn any article into vertical viral videos in 1 click.',
      positioning: 'The 1-click video studio for Substack & Medium writers.',
      monetizationHooks: ['Free: 2 videos/mo with watermark', 'Pro ($29/mo): 30 videos/mo, custom brand colors, no watermark'],
    },
    similarSuccessfulApps: [
      { name: 'OpusClip', estMRR: '$450,000/mo', description: 'Video clipping tool for podcasts.' },
      { name: 'Fliki AI', estMRR: '$180,000/mo', description: 'Text-to-video AI generator.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 29 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 89 },
    },
  },
  {
    id: 'whatsapp-crm-saas',
    title: 'ChatRelay — WhatsApp Business CRM & Support Automation',
    tagline: 'Multi-agent shared WhatsApp inbox, broadcast sequences, and AI auto-responders for e-commerce and service SMBs.',
    category: 'B2B SaaS',
    trendingScore: 97,
    estimatedMRR: '$42,000/mo Potential',
    timeToMVP: '5 days',
    buildDifficulty: 'Hard',
    canBuildWithAI: true,
    isKillerIdea: true,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 11,
    },
    platforms: ['Web', 'iOS', 'Android'],
    isFeatured: true,
    vibeScore: {
      score: 88,
      level: 'Moderate Challenge',
      buildTime: '5 Days with Meta Cloud API / Baileys + Next.js',
      breakdown: 'Integrates Meta WhatsApp Cloud API webhooks. Multi-user chat inbox requires realtime websockets (Supabase Realtime) and AI customer support fallback.',
    },
    overview: {
      problem: 'SMBs in LATAM, Europe, and Asia manage customer support entirely on WhatsApp, but native WhatsApp Business lacks multi-agent assignment, automated drip campaigns, and CRM tags.',
      targetMarket: 'E-commerce stores, real estate agencies, dental clinics, local service businesses.',
      whyNow: 'WhatsApp Cloud API now allows direct official integration without paying expensive third-party brokers.',
      marketValidation: 'WATI ($20M+ ARR), Trengo, and ManyChat demonstrate multi-million dollar annual recurring revenue in messaging CRM.',
      competitorGap: 'Existing enterprise suites cost $200+/month. ChatRelay provides a $39/mo lightweight multi-agent inbox for small teams.',
    },
    recommendedStack: {
      frontend: 'React + Tailwind CSS + WebSockets',
      backend: 'Express Node.js / Meta WhatsApp Cloud API',
      database: 'Supabase Postgres + Supabase Realtime',
      aiModels: 'Gemini 3.6 Flash (Autonomous customer query resolution)',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel / Cloud Run',
    },
    starterPrompt: `Build ChatRelay WhatsApp Business CRM:
1. Meta API Webhook: Express server listening to WhatsApp Cloud API incoming messages.
2. Realtime Chat Inbox: Split layout with left conversation list and right active thread with realtime message delivery.
3. Multi-Agent Assignment: Allow team members to claim threads and add private internal notes.
4. AI Auto-Responder: Toggle button "AI Support Agent" -> When active, passes customer message to Gemini API with store FAQ context and generates instant replies.`,
    templateBoilerplate: `// Meta WhatsApp Cloud API Webhook Route
export async function handleWhatsAppWebhook(req: any, res: any) {
  const body = req.body;
  if (body.object === 'whatsapp_business_account') {
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0]?.value;
    const message = changes?.messages?.[0];
    
    if (message) {
      const from = message.from; // Phone number
      const text = message.text?.body;
      console.log(\`Incoming WhatsApp from \${from}: \${text}\`);
      // Store in Supabase and trigger AI auto-response
    }
    return res.sendStatus(200);
  }
  res.sendStatus(404);
}`,
    marketingStrategy: {
      first100Users: 'Direct outreach to 50 Shopify store owners in Spain & LATAM offering a 14-day free trial.',
      distributionChannels: ['Shopify App Store', 'Real estate Facebook groups in LATAM/EU', 'Product Hunt launch'],
      twitterHook: 'WhatsApp has a 98% open rate compared to 20% for email. Here is the micro-CRM tech stack for WhatsApp business 🧵',
      productHuntHook: 'ChatRelay — Shared WhatsApp inbox & AI support for growing SMBs.',
      positioning: 'The affordable WhatsApp CRM for non-enterprise businesses.',
      monetizationHooks: ['Starter ($39/mo): 2 agents + 1,000 automated messages', 'Pro ($99/mo): 5 agents + AI auto-responder'],
    },
    similarSuccessfulApps: [
      { name: 'WATI.io', estMRR: '$1,500,000/mo', description: 'WhatsApp customer engagement software.' },
      { name: 'ManyChat', estMRR: '$3,200,000/mo', description: 'Chatbot platform for Instagram & WhatsApp.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 39 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 149 },
    },
  },
  {
    id: 'b2b-exit-survey-widget',
    title: 'ChurnShield — AI Offboarding & Revenue Recovery Widget',
    tagline: 'Embeddable cancellation flow that offers personalized AI discounts, down-sells, and pause options to rescue 25%+ of churning SaaS customers.',
    category: 'B2B SaaS',
    trendingScore: 96,
    estimatedMRR: '$28,000/mo Potential',
    timeToMVP: '3 days',
    buildDifficulty: 'Medium',
    canBuildWithAI: true,
    isKillerIdea: true,
    isValidated: true,
    licenseInfo: {
      type: 'Exclusive',
      maxBuyers: 1,
      claimed: 0,
    },
    validationData: {
      demandProof: 'Churnkey & ProfitWell benchmark $100k+ MRR. Every $1 saved in churn equals $10 in LTV.',
      searchVolume: '41,000 monthly searches for Stripe churn reduction & cancellation flow widgets',
      starterKitFeatures: [
        'Standalone <15kb Embed JS Cancellation Modal',
        'Stripe Billing API Coupon & Pause Webhook Server',
        'Gemini 3.6 Flash Rescue Offer Engine',
        'Bootstrapped SaaS Founder Email Templates'
      ],
      deploymentTimeMinutes: 15
    },
    platforms: ['Web'],
    isFeatured: true,
    vibeScore: {
      score: 93,
      level: 'High Feasibility',
      buildTime: '3 Days with React Embed Script + Stripe Webhooks',
      breakdown: 'A lightweight JS widget (<15kb) injected into SaaS cancellation pages. Integrates with Stripe Billing API to automatically trigger pauses, discounts, or plan changes.',
    },
    overview: {
      problem: 'SaaS companies lose 5–10% of monthly revenue to customer churn without understanding why or offering automated retention incentives.',
      targetMarket: 'B2B and B2C subscription SaaS founders using Stripe or Paddle.',
      whyNow: 'Tightening software budgets mean retaining existing subscribers is 5x cheaper than acquiring new customers.',
      marketValidation: 'Churnkey and ProfitWell Retain generate millions in ARR charging $250–$1,000/mo.',
      competitorGap: 'Enterprise tools cost $300+/month and require sales calls. ChurnShield is a $29/mo self-serve widget with 5-minute setup.',
    },
    recommendedStack: {
      frontend: 'React Widget Embed / Tailwind CSS',
      backend: 'Express Node.js / Serverless API',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash (Analyzes churn feedback and suggests custom rescue offer)',
      auth: 'Supabase Auth / Clerk',
      payments: 'Stripe API (Coupon creation, plan pause, subscription cancellation)',
      hosting: 'Vercel / Cloud Run',
    },
    starterPrompt: `Create ChurnShield embeddable cancellation modal:
1. Embed Script: A script tag that opens a clean modal when user clicks "Cancel Subscription".
2. Survey Flow: Step 1: Reason selection (Too expensive, Missing features, Bugs, No longer needed).
3. Dynamic Rescue Offer: If "Too expensive" selected -> Show 30% off for 3 months button. If "Missing features" -> AI generates "Upcoming roadmap match" + 1-month free pause.
4. Stripe Execution: When offer accepted, invoke Stripe API to apply coupon or pause subscription.
5. Analytics Dashboard: Show rescued MRR, retention rate %, and churn reason breakdown charts using Recharts.`,
    templateBoilerplate: `// ChurnShield Stripe Rescue Webhook Snippet
import Stripe from 'stripe';

export async function applyRetentionDiscount(subscriptionId: string, couponId: string) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  
  const updatedSub = await stripe.subscriptions.update(subscriptionId, {
    coupon: couponId,
  });

  return { status: 'rescued', newAmount: updatedSub.items.data[0].price.unit_amount };
}`,
    marketingStrategy: {
      first100Users: 'Cold email 100 bootstrapped SaaS founders on Twitter/LinkedIn offering to install the widget for free and take 0% cut of rescued MRR.',
      distributionChannels: ['Stripe App Marketplace', 'r/SaaS and MicroConf communities', 'IndieHackers articles'],
      twitterHook: '80% of users who cancel your SaaS would stay if you offered them a 1-month pause or 30% discount at the exact right moment. Here is the retention widget stack 🧵',
      productHuntHook: 'ChurnShield — Rescue 25%+ churning SaaS customers automatically.',
      positioning: 'Self-serve Stripe retention widget for bootstrapped founders.',
      monetizationHooks: ['Starter ($29/mo): Up to $1,000 rescued MRR/mo', 'Growth ($79/mo): Unlimited rescued MRR + custom AI offers'],
    },
    similarSuccessfulApps: [
      { name: 'Churnkey', estMRR: '$120,000/mo', description: 'Enterprise cancellation flow & retention platform.' },
      { name: 'ProsperStack', estMRR: '$45,000/mo', description: 'Stripe cancellation flow widget.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 29 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 99 },
    },
  },
  {
    id: 'vibe-code-prompt-studio',
    title: 'PromptCraft — Full-Stack AI Spec & Cursor Rules Generator',
    tagline: 'Transform raw product thoughts into production-ready .cursorrules, system prompts, and DB schemas in 30 seconds.',
    category: 'Developer Tools',
    trendingScore: 99,
    estimatedMRR: '$21,000/mo Potential',
    timeToMVP: '24 hours',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: true,
    isValidated: true,
    licenseInfo: {
      type: 'Exclusive',
      maxBuyers: 1,
      claimed: 0,
    },
    validationData: {
      demandProof: '#vibecoding explosion on X/Twitter and Reddit. Cursor.directory attracts 300k+ monthly visits.',
      searchVolume: '95,000 monthly searches for cursor rules generator & prompt engineering tools',
      starterKitFeatures: [
        'Complete React + Monaco Code Editor + Gemini Spec Generator',
        'Pre-built .cursorrules Export Engine',
        'Supabase Postgres Schema Generator Template',
        'Twitter #vibecoding Growth Thread Templates'
      ],
      deploymentTimeMinutes: 10
    },
    platforms: ['Web'],
    isFeatured: true,
    vibeScore: {
      score: 99,
      level: 'Ultra Vibeable (48h)',
      buildTime: '1 Day with React + Tailwind + Gemini API',
      breakdown: 'A rich single-page editor that takes user inputs and executes structured LLM prompt generation with syntax highlighted copy blocks.',
    },
    overview: {
      problem: 'Developers and vibe-coders building with Cursor, Windsurf, or v0 waste hours crafting detailed prompt specifications, database schemas, and rule files.',
      targetMarket: 'Vibe coders, solo SaaS founders, agency developers, AI enthusiasts.',
      whyNow: 'The explosion of vibe-coding (building entire apps using AI IDEs like Cursor) has created an immense need for structured, high-context spec files.',
      marketValidation: 'Cursor.directory, PromptBase, and v0.dev are receiving millions of monthly visitors.',
      competitorGap: 'Basic prompt generators only output short text paragraphs. PromptCraft outputs complete directory structures, database schema migrations, and custom .cursorrules files.',
    },
    recommendedStack: {
      frontend: 'React + Tailwind CSS + Lucide Icons + Monaco Code Editor',
      backend: 'Express Node.js / Serverless API',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash / Claude 3.5 Sonnet API',
      auth: 'Supabase Auth / GitHub OAuth',
      payments: 'Stripe / LemonSqueezy',
      hosting: 'Vercel / Cloud Run',
    },
    starterPrompt: `Act as a senior software architect. Create PromptCraft app generator:
1. Input Form: App Name, Product Type (Mobile, Web, Extension), Stack Selection (Next.js, Supabase, Tailwind, Express), and Core Features text area.
2. Generator Engine: Call Gemini API with structured output schema containing: cursorRules, dbSchema, folderStructure, systemPrompt.
3. UI Layout: Split editor view with copyable tabs, code blocks, syntax highlighting, and download .zip button.`,
    templateBoilerplate: `// PromptCraft Spec Generator
export const CURSOR_RULE_TEMPLATE = (appName: string, stack: string) => \`
# Guidelines for \${appName}
You are an expert engineer building \${appName} using \${stack}.
\`;`,
    marketingStrategy: {
      first100Users: 'Share 10 free open-source .cursorrules files on X/Twitter and Reddit r/cursor and r/NextJS.',
      distributionChannels: ['X/Twitter #vibecoding community', 'Cursor.directory submission', 'YouTube tutorials'],
      twitterHook: 'Vibe coding without a proper .cursorrules file is like driving blindfolded. Here is the exact prompt generator I built 🧵',
      productHuntHook: 'PromptCraft — Turn raw app ideas into battle-tested Cursor rules & DB schemas.',
      positioning: 'The ultimate prep studio for Cursor & Windsurf vibe-coders.',
      monetizationHooks: ['Free: 5 prompt generations/month', 'Pro ($15/mo): Unlimited prompt specs'],
    },
    similarSuccessfulApps: [
      { name: 'Cursor Directory', estMRR: '$12,000/mo', description: 'Directory of community .cursorrules configs.' },
      { name: 'PromptBase', estMRR: '$45,000/mo', description: 'Marketplace for engineering prompts.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 15 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 59 },
    },
  },
  {
    id: 'voice-journal-ai',
    title: 'AuraVoice — AI Micro-Journaling & Mindset Coach',
    tagline: 'Speak for 60 seconds. Get structured mood insights, habit tracking, and actionable daily summaries.',
    category: 'Mobile Apps',
    trendingScore: 98,
    estimatedMRR: '$14,500/mo Potential',
    timeToMVP: '48 hours',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 14,
    },
    platforms: ['iOS', 'Android'],
    isFeatured: true,
    vibeScore: {
      score: 96,
      level: 'Ultra Vibeable (48h)',
      buildTime: '2 Days with React Native Expo + Claude/Gemini API',
      breakdown: 'Audio recording with Expo-AV is trivial. Webhook/API sends audio to Whisper or Gemini Flash for instant transcription and emotion extraction.',
    },
    overview: {
      problem: 'Busy professionals want daily mindfulness and emotional tracking but hate typing long text journals. Voice notes are effortless but disorganized.',
      targetMarket: 'Millennial founders, students, mental health enthusiasts, ADHD individuals who prefer talking over typing.',
      whyNow: 'Speech-to-text models have dropped latency below 500ms and cost fractions of a cent per minute.',
      marketValidation: 'AudioPen reached $22k MRR within months. Rosebud AI journal raised seed.',
      competitorGap: 'Existing voice note apps lack gamified habit streaks and personalized weekly audio podcasts of your own life.',
    },
    recommendedStack: {
      frontend: 'React Native (Expo) + NativeWind Tailwind',
      backend: 'Supabase Edge Functions / Node.js Express',
      database: 'Supabase Postgres + Vector DB',
      aiModels: 'Gemini 3.6 Flash (Structured JSON analysis & TTS)',
      auth: 'Supabase Auth',
      payments: 'RevenueCat / Stripe Subscription',
      hosting: 'Vercel / Supabase',
      mobile: 'Expo iOS TestFlight + Google Play Beta',
    },
    starterPrompt: `Build AuraVoice audio journaling mobile app:
1. Screen 1: Pulse button "Hold or Tap to Record Audio".
2. Record up to 2 minutes using expo-av. Convert audio to base64.
3. Backend: Send audio to /api/analyze-journal. Use Gemini API to transcribe and parse JSON output: { transcript, mood, key_takeaways, action_item }.
4. Screen 2: Timeline of daily journal cards with audio playback waveform and mood badge.`,
    templateBoilerplate: `// Expo Audio Recorder Hook
import { useState } from 'react';
import { Audio } from 'expo-av';

export function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  return { isRecording };
}`,
    marketingStrategy: {
      first100Users: 'Post 15-second screen recordings on TikTok/Instagram Reels showing raw voice input transformed into a beautiful aesthetic dashboard card in 3 seconds.',
      distributionChannels: ['r/ADHD and r/Journaling', 'Product Hunt launch', 'X/Twitter build-in-public'],
      twitterHook: 'I built an AI app that turns my chaotic 2 AM rambling voice notes into structured daily action items 🧵',
      productHuntHook: 'AuraVoice — Speak for 60s, transform daily chaos into clear mental insights.',
      positioning: 'The 1-minute voice journal for people who hate typing.',
      monetizationHooks: ['Free: 3 recordings/week', 'Pro ($7.99/mo): Unlimited recordings'],
    },
    similarSuccessfulApps: [
      { name: 'AudioPen', estMRR: '$22,000/mo', description: 'Web-based voice note summarizer.' },
      { name: 'Rosebud Journal', estMRR: '$35,000/mo', description: 'Interactive AI journaling app.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 29 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 79 },
    },
  },
  {
    id: 'linkedin-cold-extension',
    title: 'GhostWriter — AI Outreach & Lead Engagement Chrome Extension',
    tagline: 'Hyper-personalized X and LinkedIn comment & cold DM writer grounded in target prospect posts.',
    category: 'Chrome Extensions',
    trendingScore: 95,
    estimatedMRR: '$9,200/mo Potential',
    timeToMVP: '24 hours',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 9,
    },
    platforms: ['Chrome Extension', 'Web'],
    isFeatured: true,
    vibeScore: {
      score: 98,
      level: 'Ultra Vibeable (48h)',
      buildTime: '1 Day with Plasmo / Chrome Extension Manifest V3',
      breakdown: 'DOM scraping on LinkedIn/X takes <50 lines of JS. Context is parsed and sent to serverless API route.',
    },
    overview: {
      problem: 'B2B sales reps and agency owners waste 3+ hours daily crafting non-cringe cold outreach and insightful social comments.',
      targetMarket: 'B2B agencies, SDRs, SaaS founders, freelance consultants.',
      whyNow: 'Cold email open rates are dropping, making thoughtful social commentary and direct warm outreach high ROI.',
      marketValidation: 'Taplio ($100k+ MRR) and EngageAi ($15k MRR) proved demand.',
      competitorGap: 'GhostWriter matches the user exact writing tone and extracts specific quotes from the prospect profile.',
    },
    recommendedStack: {
      frontend: 'Plasmo Framework / React + Tailwind CSS',
      backend: 'Next.js API Routes / Express Node.js',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash',
      auth: 'Supabase Auth',
      payments: 'Stripe Checkout',
      hosting: 'Vercel',
    },
    starterPrompt: `Create a Chrome Extension Manifest V3 using React & Plasmo framework:
1. Content Script: Detects LinkedIn post cards. Inject floating button "GhostReply".
2. On click, extract post text and call POST /api/generate-reply with selectedTone.
3. Call Gemini API to generate non-cringe 2-sentence response.`,
    templateBoilerplate: `// Plasmo Content Script
export function injectGhostButton() {
  console.log("GhostWriter active");
}`,
    marketingStrategy: {
      first100Users: 'Record 30-second screen teardowns showing how to generate 5 thoughtful LinkedIn comments in 30 seconds.',
      distributionChannels: ['LinkedIn posts', 'Product Hunt & Chrome Web Store', 'AppSumo LTD'],
      twitterHook: 'I built a Chrome extension that sounds 100% human on LinkedIn 🧵',
      productHuntHook: 'GhostWriter — Generate warm, non-cringe LinkedIn outreach in 1-click.',
      positioning: 'The anti-cringe AI outreach assistant.',
      monetizationHooks: ['Free: 15 replies/day', 'Pro ($19/mo): Unlimited replies'],
    },
    similarSuccessfulApps: [
      { name: 'EngageAI', estMRR: '$18,000/mo', description: 'LinkedIn comment generator extension.' },
      { name: 'Taplio', estMRR: '$110,000/mo', description: 'LinkedIn content platform.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 19 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 49 },
    },
  },
  {
    id: 'saas-backlink-monitor',
    title: 'RankPulse — Automated Competitor Backlink & SEO Gap Alert',
    tagline: 'Track when your SaaS competitors gain new high-authority backlinks and automatically suggest outreach targets.',
    category: 'Micro-SaaS',
    trendingScore: 92,
    estimatedMRR: '$18,000/mo Potential',
    timeToMVP: '3 days',
    buildDifficulty: 'Medium',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 12,
    },
    platforms: ['Web'],
    isFeatured: true,
    vibeScore: {
      score: 91,
      level: 'High Feasibility',
      buildTime: '3 Days with Node.js Cron Jobs + DataForSEO API',
      breakdown: 'A simple scheduled cron job fetches domain backlink changes via cheap APIs. Email digests are dispatched using Resend.',
    },
    overview: {
      problem: 'SaaS founders want to rank higher on Google but Semrush and Ahrefs cost $120–$500+/month and are overly complex for indie projects.',
      targetMarket: 'Indie SaaS founders, newsletter operators, niche blog owners.',
      whyNow: 'High-authority niche mentions are crucial, yet traditional SEO suites are priced out for small tools.',
      marketValidation: 'Niche trackers like Keyword.com and BacklinkSentry prove demand.',
      competitorGap: 'RankPulse filters noise and provides an actionable "Copy Outreach Email" for every backlink your competitor receives.',
    },
    recommendedStack: {
      frontend: 'Next.js 15 + Tailwind CSS',
      backend: 'Express / Next.js Server Actions',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel',
    },
    starterPrompt: `Build RankPulse backlink alert dashboard:
1. Input user domain and competitor domains.
2. Fetch domain metrics via DataForSEO API.
3. Display backlink alerts table with DR score and pitch generator button.`,
    templateBoilerplate: `// RankPulse Email Pitch Generator
export function generatePitch() {
  return "Hey editor, saw your blog post...";
}`,
    marketingStrategy: {
      first100Users: 'Perform free competitor backlink audits for 20 indie hackers on X/Twitter.',
      distributionChannels: ['IndieHackers', 'r/SEO and r/SaaS', 'Free Lead Capture Page'],
      twitterHook: 'Ahrefs costs $129/mo just to check 3 competitor links. Here is the micro-tool I built 🧵',
      productHuntHook: 'RankPulse — Minimalist competitor backlink monitoring.',
      positioning: 'Semrush alternative built exclusively for micro-SaaS.',
      monetizationHooks: ['Starter ($19/mo): 2 domains', 'Pro ($49/mo): 10 domains'],
    },
    similarSuccessfulApps: [
      { name: 'Brand24', estMRR: '$250,000/mo', description: 'Web mention tracking software.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 29 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 99 },
    },
  },
  {
    id: 'pantry-smart-groceries',
    title: 'ByteChef — AI Pantry Tracker & Inflation Grocery Saver',
    tagline: 'Snap a picture of your fridge or receipt. Get instant meal recipes, pantry expiration alerts, and dynamic shopping lists.',
    category: 'Consumer Web',
    trendingScore: 94,
    estimatedMRR: '$11,800/mo Potential',
    timeToMVP: '48 hours',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 6,
    },
    platforms: ['Web', 'iOS', 'Android'],
    isFeatured: false,
    vibeScore: {
      score: 95,
      level: 'Ultra Vibeable (48h)',
      buildTime: '2 Days with React Native / Web + Gemini Vision API',
      breakdown: 'Gemini 3.6 Flash multimodal image recognition identifies ingredients from a single photo in 1 second.',
    },
    overview: {
      problem: 'Average households waste $1,500+ annually on spoiled groceries while inflation raises meal costs.',
      targetMarket: 'Busy parents, college students, health-conscious meal preppers.',
      whyNow: 'Multimodal AI models can now instantly identify 20+ distinct grocery items from a single messy photo.',
      marketValidation: 'SuperCook, Mealime, and Paprika have millions of active users.',
      competitorGap: 'ByteChef uses photo-first scanning and tracks estimated money saved.',
    },
    recommendedStack: {
      frontend: 'React / Next.js / React Native Expo',
      backend: 'Express Node.js',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel',
    },
    starterPrompt: `Build ByteChef pantry assistant:
1. Camera upload UI for fridge photo.
2. Send image to Gemini Vision API to detect groceries and expiration days.
3. Pantry dashboard with color-coded expiry badges.`,
    templateBoilerplate: `// ByteChef Photo Scanner
export async function scanFridge() {
  return [{ item: 'Milk', daysLeft: 2 }];
}`,
    marketingStrategy: {
      first100Users: 'Post "I let AI scan my messy fridge for 7 days" videos on TikTok.',
      distributionChannels: ['r/MealPrepSunday', 'r/Frugal', 'TikTok'],
      twitterHook: 'The average family throws away $1,500 of food every year. Here is my 48h solution 🧵',
      productHuntHook: 'ByteChef — Snap your fridge, eliminate food waste.',
      positioning: 'The zero-waste AI meal prep assistant.',
      monetizationHooks: ['Free: 10 photo scans/mo', 'Pro ($5.99/mo): Unlimited scans'],
    },
    similarSuccessfulApps: [
      { name: 'SuperCook', estMRR: '$30,000/mo', description: 'Recipe search engine.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 19 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 49 },
    },
  },
  {
    id: 'freelancer-milestone-portal',
    title: 'MilestonePay — Micro-Escrow & Client Approval Portal',
    tagline: 'Simple client sign-off pages with automatic milestone payments to end scope creep and late invoice payments.',
    category: 'Micro-SaaS',
    trendingScore: 91,
    estimatedMRR: '$16,200/mo Potential',
    timeToMVP: '2 days',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 10,
    },
    platforms: ['Web'],
    isFeatured: false,
    vibeScore: {
      score: 95,
      level: 'Ultra Vibeable (48h)',
      buildTime: '2 Days with Next.js + Stripe Connect',
      breakdown: 'Create shared project links with step-by-step deliverable cards and automated Stripe payment collection.',
    },
    overview: {
      problem: 'Freelancers and web agencies lose thousands of dollars waiting weeks for clients to approve deliverables and pay final invoices.',
      targetMarket: 'Freelance designers, web developers, copywriters, video editors.',
      whyNow: 'The booming gig economy requires simple, non-clunky escrow-like payment links.',
      marketValidation: 'Bonsai and Honeybook generate $10M+ ARR offering agency management.',
      competitorGap: 'MilestonePay is a 1-page link where a client ticks "Approve Stage 1" and funds release automatically.',
    },
    recommendedStack: {
      frontend: 'React + Tailwind CSS',
      backend: 'Express Node.js',
      database: 'Supabase Postgres',
      auth: 'Supabase Auth',
      payments: 'Stripe Connect',
      hosting: 'Vercel',
    },
    starterPrompt: `Build MilestonePay freelancer portal:
1. Project builder with milestone items and dollar amounts.
2. Shared client link where client reviews deliverables and clicks "Approve & Pay".
3. Stripe payment trigger.`,
    templateBoilerplate: `// Stripe Milestone Checkout
export async function createCheckoutSession() {
  return { url: 'https://checkout.stripe.com/...' };
}`,
    marketingStrategy: {
      first100Users: 'Post in r/freelance and Twitter asking how long clients take to pay invoices.',
      distributionChannels: ['Design Twitter', 'r/freelance', 'Indie agency Slack channels'],
      twitterHook: 'I was tired of clients taking 45 days to pay invoices. So I built a 1-page milestone portal 🧵',
      productHuntHook: 'MilestonePay — Get paid instantly when clients approve project milestones.',
      positioning: 'Frictionless milestone payments for freelancers.',
      monetizationHooks: ['Free: 1 active project', 'Pro ($19/mo): Unlimited projects'],
    },
    similarSuccessfulApps: [
      { name: 'Bonsai', estMRR: '$800,000/mo', description: 'Freelance contract and invoice suite.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 19 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 49 },
    },
  },
  {
    id: 'pod-clip-translator',
    title: 'PodGlobe AI — Auto-Translate & Dub Podcast Clips',
    tagline: 'Upload any MP3 or YouTube podcast link. Automatically generate multi-language voice-dubbed clips in Spanish, German, French, and Japanese.',
    category: 'AI Tools',
    trendingScore: 96,
    estimatedMRR: '$24,000/mo Potential',
    timeToMVP: '3 days',
    buildDifficulty: 'Medium',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 7,
    },
    platforms: ['Web'],
    isFeatured: false,
    vibeScore: {
      score: 92,
      level: 'High Feasibility',
      buildTime: '3 Days with Gemini TTS / ElevenLabs + Whisper API',
      breakdown: 'Transcribes podcast audio, translates transcript via Gemini Flash, and generates natural voice dubbing in 10+ target languages.',
    },
    overview: {
      problem: 'Podcast creators miss out on international listeners who consume content exclusively in localized native languages.',
      targetMarket: 'Podcasters, YouTube creators, media networks, newsletter publishers.',
      whyNow: 'Neural voice dubbing models have achieved human voice expressiveness and natural cadence.',
      marketValidation: 'HeyGen, ElevenLabs, and Rask.ai have reached millions in ARR in AI voice translation.',
      competitorGap: 'PodGlobe focuses exclusively on short 60-second social clips with instant video subtitle overlays at $29/mo.',
    },
    recommendedStack: {
      frontend: 'React + Tailwind CSS + Waveform Visualizer',
      backend: 'Express Node.js / FFmpeg Queue',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash + Gemini 3.1 Flash TTS',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel + Cloud Run',
    },
    starterPrompt: `Build PodGlobe podcast dubbing studio:
1. Input: MP3 upload or YouTube link.
2. Whisper API transcript extraction + Gemini Flash translation to target language.
3. Gemini TTS voice audio synthesis.
4. Render side-by-side audio player with multi-language toggle.`,
    templateBoilerplate: `// PodGlobe Multi-language Generator
export async function dubPodcastClip(transcript: string, targetLang: string) {
  return { audioUrl: 'https://...', targetLang };
}`,
    marketingStrategy: {
      first100Users: 'Dub 20 popular podcast clips into Spanish and tag the hosts on Twitter.',
      distributionChannels: ['Podcast Creator Slack groups', 'r/podcasting', 'Product Hunt'],
      twitterHook: 'Most podcasters ignore 80% of global internet traffic. I built a 1-click audio dubbing tool 🧵',
      productHuntHook: 'PodGlobe AI — Dub your podcast clips into 10+ languages in 1-click.',
      positioning: '1-click international dubbing for podcast creators.',
      monetizationHooks: ['Free: 1 clip/mo', 'Pro ($29/mo): 20 dubbed clips/mo'],
    },
    similarSuccessfulApps: [
      { name: 'Rask.ai', estMRR: '$350,000/mo', description: 'AI video & audio dubbing software.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 29 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 89 },
    },
  },
  {
    id: 'notion-invoice-generator',
    title: 'NotionInvoicer — Client Invoicing & Payment Tracker for Notion',
    tagline: 'Turn any Notion database into automated PDF invoices with integrated Stripe payment links.',
    category: 'Developer Tools',
    trendingScore: 93,
    estimatedMRR: '$12,500/mo Potential',
    timeToMVP: '48 hours',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 15,
    },
    platforms: ['Web'],
    isFeatured: false,
    vibeScore: {
      score: 97,
      level: 'Ultra Vibeable (48h)',
      buildTime: '2 Days with Notion API + Stripe Checkout',
      breakdown: 'Fetches Notion database rows via official Notion API, generates clean React PDF invoices, and attaches a Stripe payment link.',
    },
    overview: {
      problem: 'Freelancers and consultants manage clients in Notion but have to manually copy data into Quickbooks or Wave for invoicing.',
      targetMarket: 'Freelancers, agency founders, Notion power users, consultants.',
      whyNow: 'Over 30 million professionals use Notion as their default business workspace.',
      marketValidation: 'NotionForms, Feather.so, and HelpKit prove massive micro-SaaS demand around the Notion ecosystem.',
      competitorGap: 'NotionInvoicer is zero-friction: just add a tag "Send Invoice" in Notion, and client receives a paid link.',
    },
    recommendedStack: {
      frontend: 'Next.js 15 + Tailwind CSS + @react-pdf/renderer',
      backend: 'Express Node.js / Notion Official API SDK',
      database: 'Supabase Postgres',
      auth: 'Supabase Auth / Notion OAuth',
      payments: 'Stripe API',
      hosting: 'Vercel',
    },
    starterPrompt: `Build NotionInvoicer Notion integration:
1. Connect Notion Workspace via Notion OAuth.
2. Select database with columns: Client, Amount, Status, Due Date.
3. Automatically watch for status "Send Invoice" -> generate PDF invoice and email Stripe payment link to client.`,
    templateBoilerplate: `// Notion API Database Fetcher
import { Client } from '@notionhq/client';

export async function fetchInvoices(databaseId: string) {
  const notion = new Client({ auth: process.env.NOTION_KEY });
  return await notion.databases.query({ database_id: databaseId });
}`,
    marketingStrategy: {
      first100Users: 'Share free Notion invoice templates on Gumroad and Twitter.',
      distributionChannels: ['Notion Reddit r/Notion', 'Notion Twitter community', 'Product Hunt'],
      twitterHook: 'Why copy-paste invoice details from Notion when AI can email Stripe payment links automatically? 🧵',
      productHuntHook: 'NotionInvoicer — Automated PDF invoices directly from your Notion databases.',
      positioning: 'The native invoicing engine for Notion power users.',
      monetizationHooks: ['Free: 5 invoices/mo', 'Pro ($15/mo): Unlimited invoices + custom branding'],
    },
    similarSuccessfulApps: [
      { name: 'NotionForms', estMRR: '$40,000/mo', description: 'Form builder for Notion.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 15 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 49 },
    },
  },
  {
    id: 'seo-schema-generator',
    title: 'SchemaFly — Automated Structured JSON-LD Data Generator',
    tagline: 'Scan any web page. Instantly detect missing Google Schema markup (Rich Snippets) and insert verified JSON-LD code in 1-click.',
    category: 'Micro-SaaS',
    trendingScore: 90,
    estimatedMRR: '$14,000/mo Potential',
    timeToMVP: '2 days',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 8,
    },
    platforms: ['Web'],
    isFeatured: false,
    vibeScore: {
      score: 96,
      level: 'Ultra Vibeable (48h)',
      buildTime: '2 Days with Node Cheerio + Gemini API',
      breakdown: 'Fetches HTML structure, passes to Gemini API to extract entities (Product, FAQ, Recipe, Organization), and formats JSON-LD schema.',
    },
    overview: {
      problem: 'E-commerce and SaaS sites miss out on Google rich snippets (star ratings, price, FAQs) because schema markup is tedious to write manually.',
      targetMarket: 'SEO agencies, e-commerce store owners, WordPress developers.',
      whyNow: 'Google SERPs increasingly prioritize structured data and AI Overviews.',
      marketValidation: 'Schema App and RankMath generate high recurring revenue.',
      competitorGap: 'SchemaFly automatically crawls entire domain sitemaps and generates valid Google Rich Snippets in seconds.',
    },
    recommendedStack: {
      frontend: 'React + Tailwind CSS + Monaco Code Editor',
      backend: 'Express Node.js / Cheerio Scraper',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel',
    },
    starterPrompt: `Build SchemaFly schema generator:
1. Input URL.
2. Fetch page HTML, send body text to Gemini Flash to construct valid schema.org JSON-LD code.
3. Display copyable code snippet and Google Rich Results Test button.`,
    templateBoilerplate: `// Schema JSON-LD Generator
export function generateSchema(product: any) {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title,
  };
}`,
    marketingStrategy: {
      first100Users: 'Run free schema audits for 30 e-commerce sites and message founders on LinkedIn.',
      distributionChannels: ['r/SEO', 'SEO Slack groups', 'Product Hunt'],
      twitterHook: 'Google Rich Snippets increase CTR by 30%. Here is a tool that writes valid Schema JSON-LD in 5s 🧵',
      productHuntHook: 'SchemaFly — Automated Google Rich Snippet JSON-LD generator.',
      positioning: '1-click Schema markup generator for SEO success.',
      monetizationHooks: ['Free: 3 pages/mo', 'Pro ($19/mo): Unlimited domain scans'],
    },
    similarSuccessfulApps: [
      { name: 'Schema App', estMRR: '$80,000/mo', description: 'Enterprise structured data platform.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 19 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 59 },
    },
  },
  {
    id: 'habit-streak-widget',
    title: 'FocusChain — Minimalist Desktop & iOS Habit Streak Widget',
    tagline: 'A sleek, aesthetic daily habit tracker that sits right on your home screen or menu bar with cloud sync.',
    category: 'Consumer Web',
    trendingScore: 89,
    estimatedMRR: '$8,500/mo Potential',
    timeToMVP: '24 hours',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 5,
    },
    platforms: ['Web', 'iOS', 'Android'],
    isFeatured: false,
    vibeScore: {
      score: 99,
      level: 'Ultra Vibeable (48h)',
      buildTime: '1 Day with React Native Expo / Web',
      breakdown: 'A simple, gorgeous grid calendar streak component with local storage and Supabase sync.',
    },
    overview: {
      problem: 'People struggle to stay consistent with daily habits because existing apps are cluttered with complex analytics and pushy notifications.',
      targetMarket: 'Students, solo founders, fitness enthusiasts, minimalist product lovers.',
      whyNow: 'Minimalist, widget-first iOS and desktop widgets are extremely viral on TikTok and X.',
      marketValidation: 'Streaks app ($10M+ lifetime downloads) and Every Day App show strong demand.',
      competitorGap: 'FocusChain focuses purely on a beautiful, distraction-free grid visualizer.',
    },
    recommendedStack: {
      frontend: 'React Native Expo / Web + Tailwind CSS',
      backend: 'Supabase Edge Functions',
      database: 'Supabase Postgres',
      auth: 'Supabase Auth',
      payments: 'RevenueCat / Stripe',
      hosting: 'Vercel / Expo',
    },
    starterPrompt: `Build FocusChain habit streak tracker:
1. Habit list with checkbox and current streak counter.
2. Heatmap grid view showing past 30 days of completed habits.
3. Dark/Light aesthetic toggle and celebratory particle effect on habit check.`,
    templateBoilerplate: `// Streak Heatmap Renderer
export function StreakHeatmap({ streakCount }: { streakCount: number }) {
  return <div className="flex gap-1">{/* Render boxes */}</div>;
}`,
    marketingStrategy: {
      first100Users: 'Post aesthetic desk setup videos featuring the widget on TikTok and Pinterest.',
      distributionChannels: ['TikTok #studytok & #productivity', 'Product Hunt', 'App Store'],
      twitterHook: 'Visualizing momentum is the key to building 100-day habit streaks. Built this aesthetic grid tracker 🧵',
      productHuntHook: 'FocusChain — Distraction-free habit streak visualizer for iOS & Web.',
      positioning: 'The aesthetic habit visualizer for focused builders.',
      monetizationHooks: ['Free: 3 habits', 'Pro ($3.99/mo): Unlimited habits + custom themes'],
    },
    similarSuccessfulApps: [
      { name: 'Streaks', estMRR: '$50,000/mo', description: 'Apple Design Award winning habit app.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 19 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 39 },
    },
  },
  {
    id: 'nihongo-bridge-ai',
    title: 'NihongoBridge AI — Context-Aware Japanese ⇄ English Translator',
    tagline: 'Translates nuanced conversational Japanese, slang, business keigo, and anime idioms to natural English with furigana, romaji, and pitch accent guides.',
    category: 'AI Tools',
    trendingScore: 95,
    estimatedMRR: '$18,500/mo Potential',
    timeToMVP: '2 days',
    buildDifficulty: 'Easy',
    canBuildWithAI: true,
    isKillerIdea: false,
    licenseInfo: {
      type: 'Core',
      maxBuyers: 20,
      claimed: 4,
    },
    platforms: ['Web', 'iOS', 'Android', 'Chrome Extension'],
    isFeatured: false,
    vibeScore: {
      score: 97,
      level: 'Ultra Vibeable (48h)',
      buildTime: '2 Days with Gemini 3.6 Flash + Kuromoji / Mecab',
      breakdown: 'Combines Gemini Flash for context-aware translation with grammatical breakdown, formality level toggles (Keigo/Casual), and furigana annotations.',
    },
    overview: {
      problem: 'Google Translate and DeepL frequently fail on Japanese context, nuance, subject drops, honorifics (Keigo vs Casual), and colloquial slang.',
      targetMarket: 'Japanese language learners, expats in Japan, anime/manga fans, international business teams, and localization agencies.',
      whyNow: 'Tourism and remote work in Japan are at record highs, while LLMs like Gemini 3.6 Flash excel at cross-lingual nuance and cultural context explaining.',
      marketValidation: 'ImmersionKit, Shirabe Jisho, and Wanikani demonstrate a massive, highly monetizable audience for Japanese learning tools.',
      competitorGap: 'Generic translation engines only give literal outputs. NihongoBridge explains why a translation was chosen and offers formality toggles.',
    },
    recommendedStack: {
      frontend: 'React + Tailwind CSS + Framer Motion',
      backend: 'Express Node.js / Kuromoji Parser',
      database: 'Supabase Postgres',
      aiModels: 'Gemini 3.6 Flash (Contextual breakdown & formality translation)',
      auth: 'Supabase Auth',
      payments: 'Stripe Subscription',
      hosting: 'Vercel',
    },
    starterPrompt: `Build NihongoBridge Japanese-English translator:
1. Input field for English or Japanese text (detects automatically).
2. Mode switch: Casual, Business (Keigo), Manga/Slang, or Literal.
3. Call Gemini Flash to translate and output: Translation, Formality Level, Kanji Furigana breakdowns, and Cultural Context notes.
4. Audio speech playback toggle using Web Speech API or Gemini TTS.`,
    templateBoilerplate: `// Japanese-English Context Translator
import { GoogleGenAI } from '@google/genai';

export async function translateJapanese(text: string, formality: 'casual' | 'keigo' | 'slang') {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: \`Translate between Japanese and English (\${formality} style): "\${text}". Include furigana and context notes.\`,
  });
  return response.text;
}`,
    marketingStrategy: {
      first100Users: 'Share context breakdown side-by-side comparisons on r/LearnJapanese, Twitter/X, and Japanese learner Discord servers.',
      distributionChannels: ['r/LearnJapanese', 'Japanese Language Twitter / X', 'Product Hunt', 'TikTok #learnjapanese'],
      twitterHook: 'DeepL keeps mistranslating conversational Japanese because it ignores implied subjects. Built a tool powered by Gemini Flash that breaks down Keigo vs Casual in seconds 🧵',
      productHuntHook: 'NihongoBridge AI — Nuanced Japanese ⇄ English AI translator with furigana & context guides.',
      positioning: 'The context-aware Japanese translation & learning engine.',
      monetizationHooks: ['Free: 15 translations/day', 'Pro ($12/mo): Unlimited translations + Chrome Extension + Audio TTS'],
    },
    similarSuccessfulApps: [
      { name: 'DeepL', estMRR: '$10,000,000/mo', description: 'AI translation service.' },
      { name: 'Wanikani', estMRR: '$250,000/mo', description: 'Kanji learning platform.' },
    ],
    pricingTiers: {
      [PricingTierName.FREE_TEASER]: { price: 0 },
      [PricingTierName.PRO_BUILDER]: { price: 12 },
      [PricingTierName.FOUNDER_LIFETIME]: { price: 49 },
    },
  },
];
