import { IdeaKit } from '../types';

/**
 * Returns a detailed, highly targeted concept explanation for a given idea blueprint.
 * Ensures no generic or repetitive boilerplate is shown.
 */
export function getIdeaConceptDetail(idea: IdeaKit): {
  summaryParagraph: string;
  detailedMechanics: string;
  coreWorkflow: { stepNumber: string; title: string; description: string }[];
} {
  // If the idea explicitly has a custom concept description in overview, use it
  if ((idea.overview as any)?.conceptDescription) {
    return {
      summaryParagraph: (idea.overview as any).conceptDescription,
      detailedMechanics: `${idea.title} solves ${idea.overview.problem.toLowerCase()} by delivering an end-to-end ${idea.category.toLowerCase()} experience. It addresses the needs of ${idea.overview.targetMarket.toLowerCase()} with precision.`,
      coreWorkflow: [
        { stepNumber: '01', title: 'Data & Input Ingestion', description: 'User connects data sources, pastes links, or uploads raw assets.' },
        { stepNumber: '02', title: 'AI Processing & Engine', description: 'Intelligent AI models parse, structure, and enhance the input.' },
        { stepNumber: '03', title: 'Instant Output & Export', description: 'User reviews, exports, or automates the final deliverable seamlessly.' },
      ],
    };
  }

  // Id-specific detailed concepts
  switch (idea.id) {
    case 'recraft-text-humanizer':
      return {
        summaryParagraph:
          'ReCraft is an intelligent text humanizer and detector bypass studio engineered to transform robotic outputs from ChatGPT, Claude, DeepSeek, Gemini, and Grok into authentic, highly engaging human-sounding prose. Built for SEO marketers, students, freelance writers, and content creators, ReCraft eliminates distinct AI stylistic signatures—such as overused buzzwords ("delve", "tapestry", "testament"), repetitive sentence lengths, and mechanical transition words.',
        detailedMechanics:
          'Unlike basic paraphrasing tools that swap words with unnatural dictionary synonyms, ReCraft adjusts perplexity and sentence length variation (burstiness) while retaining original nuance and intent. Users can select specialized tone presets (Academic & Essay, Casual Conversational, High-Converting Marketing Copy, or Executive Email), strip out forbidden AI transition phrases, and audit their writing in real-time against simulated detection engines like Turnitin, Originality.ai, CopyLeaks, and GPTZero.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Paste Raw AI Text', description: 'Paste generated draft text from ChatGPT, Claude, DeepSeek, Gemini, or Grok into the dual-pane studio.' },
          { stepNumber: '02', title: 'Select Tone & Humanize', description: 'Choose writing tone (Academic, Casual, SEO, Executive) and apply automatic vocabulary naturalization.' },
          { stepNumber: '03', title: 'Audit Detector Score & Export', description: 'Verify 0% AI detection probability across Turnitin & Originality.ai, then copy or export clean text.' },
        ],
      };

    case 'tiktok-slideshow-generator':
      return {
        summaryParagraph:
          'SlideCraft AI is a premium 9:16 vertical photo carousel and slideshow studio engineered specifically for creators on TikTok, Instagram Reels, Lemon8, and Pinterest. It empowers creators to build high-converting, viral multi-slide photo stories without Photoshop or complex video editing software. Creators can upload photos, apply viral storytelling hook frameworks (Storytimes, Mindset Shifts, Product Recommendations, Glow-Up Comparisons), customize aesthetic Gen-Z typography, and export high-resolution 1080x1920 image bundles or auto-synced MP4 slideshows.',
        detailedMechanics:
          'Because TikTok algorithmically favors multi-slide photo carousels over standard video clips due to increased swipe retention rates, SlideCraft AI includes an AI Hook Assistant powered by Gemini 3.6 Flash that automatically crafts punchy 5-slide narrative text overlays. The studio includes precise 9:16 canvas alignment tools, film grain filters, text background highlight boxes, and 1-click ZIP export for immediate mobile publishing.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Upload Photos & Select Preset', description: 'Drag and drop vertical photos into a 9:16 multi-slide timeline (Storytime, Glow-Up, Advice, Photo Dump).' },
          { stepNumber: '02', title: 'AI Viral Hook & Text Styling', description: 'Generate engaging slide narrative hooks with Gemini and apply aesthetic font pairings and color themes.' },
          { stepNumber: '03', title: '1-Click Export & Publish', description: 'Download high-res 1080x1920 image ZIP archives for direct TikTok photo upload or export as timed MP4 video.' },
        ],
      };

    case 'saas-link-hub':
      return {
        summaryParagraph:
          'SaaSLink is a multi-product portfolio hub and bio link manager built specifically for serial founders, indie hackers, and micro-SaaS creators. Instead of sending Twitter/X or LinkedIn followers to a generic consumer link tree, SaaSLink provides an executive, high-converting bio page designed around SaaS products—complete with live uptime status badges, Stripe MRR badges, user counts, embeddable Loom video demos, and custom domain mapping.',
        detailedMechanics:
          'SaaSLink eliminates the friction of managing multiple links across social profiles. When a user pastes a product URL, Gemini 3.6 Flash automatically scrapes title, tagline, logo, pricing model, and feature highlights to generate a structured product card in seconds. Built-in Open Startup integrations allow founders to display verified metrics, Product Hunt launch badges, and live changelog feeds.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Connect Founder Profile', description: 'Enter bio details, social handles, and point custom domain (e.g., links.yourbrand.com).' },
          { stepNumber: '02', title: 'Add & Scrape SaaS Products', description: 'Paste product URLs to auto-extract logotypes, pricing badges, taglines, and video demo clips.' },
          { stepNumber: '03', title: 'Publish & Track Conversions', description: 'Share bio link across Twitter/X and LinkedIn while tracking real-time click-through rates and referrals.' },
        ],
      };

    case 'couple-poses-ai':
      return {
        summaryParagraph:
          'Couple Poses is a mobile camera assistant and photography pose guide designed specifically for couples at any function—including weddings, formal galas, beach vacations, proms, anniversaries, and engagement shoots. It overlay dual 2-person translucent silhouettes directly onto the smartphone camera viewfinder, allowing partners to instantly align their posture, shoulder angles, and hand placements for natural, magazine-worthy portraits without awkwardness.',
        detailedMechanics:
          'Designed to eliminate photo anxiety and stiff posing, Couple Poses includes a smart height-difference adapter engine that dynamically adjusts pose suggestions for tall/short partner ratios. Built-in Gemini 3.6 Flash vision analysis provides live feedback on lighting angles, head tilts, and hand positioning before the shutter snaps.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Select Event & Function', description: 'Filter poses by occasion (Wedding, Formal Gala, Beach Vacation, Prom, Casual Date, Engagement).' },
          { stepNumber: '02', title: 'Live Dual Camera Overlay', description: 'Align couple posture with translucent 2-person silhouette outlines (Dip Kiss, Forehead Touch, Sunset Walk).' },
          { stepNumber: '03', title: 'Height Ratio & AI Lighting', description: 'Adjust pose elevation for height differences and receive real-time photogenic lighting feedback.' },
        ],
      };

    case 'girl-selfie-pose-ideas':
      return {
        summaryParagraph:
          'Girl Selfie Pose Ideas is an aesthetic selfie pose discovery catalog and live camera guide designed to help girls explore, learn, and try dozens of flattering selfie poses. Instead of feeling camera-shy or repeating the same rigid face pose, girls can browse organized pose collections—such as Cute Hand Poses, Hair Framing & Tucks, Mirror & Outfit Selfies, Camera-Shy Low-Key Poses, and Car Golden Hour angles. Each pose comes with visual step-by-step angle instructions and live translucent camera silhouette overlays.',
        detailedMechanics:
          'The app centers around a 3-Rule Flattering System (Rule 1: Cover a tiny bit with hand or sweater cuff to hide nerves, Rule 2: 30° phone tilt with relaxed shoulders, Rule 3: Hair placement for natural facial framing). Girls can preview poses in the catalog, switch on the camera viewfinder to align their hands and jawline with transparent pose guides, compare before vs. after glow-up shots, and even generate viral TikTok/Reels demo scripts.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Browse Selfie Pose Library', description: 'Explore categorized pose collections (Cute Hand Poses, Hair Framing, Mirror Selfies, Camera-Shy, Car & Outdoor).' },
          { stepNumber: '02', title: 'Live Camera Silhouette Overlay', description: 'Select any pose and open the camera viewfinder with translucent hand and jawline alignment guides.' },
          { stepNumber: '03', title: 'Apply 3-Rule Angle Tips', description: 'Follow real-time 30° phone elevation cues, hair tucking tips, and side-by-side before/after glow-up previews.' },
        ],
      };

    case 'omnistudy-ai-suite':
    case 'coconote-ai-study-suite':
      return {
        summaryParagraph:
          'OmniStudy AI is a native mobile and web study suite that transforms raw lecture notes (.pdf, .docx, or camera scans) into a full pedagogical study pack in under 5 seconds. By passing uploaded lecture materials through Gemini 3.6 Flash structured JSON schemas, OmniStudy extracts core concepts and compiles an executive summary, a 3D flipping flashcard deck with Anki-style spaced repetition rating, 10 predicted exam questions with self-grading answer keys, a key term glossary, and a 2-minute AI audio podcast summary.',
        detailedMechanics:
          'Designed specifically for college, medical, and professional students, OmniStudy eliminates hours of tedious manual card creation. Instead of passively reading 60-page PDF slides, students engage in active recall with auto-generated flashcards and interactive practice exams tailored to their exact professor\'s syllabus.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Upload Lecture Notes', description: 'Drag and drop PDF/Word files or snap photos of handwritten lecture slides via mobile camera.' },
          { stepNumber: '02', title: 'Gemini Multimodal Analysis', description: 'Gemini 3.6 Flash parses text, formulas, and diagrams into structured study JSON artifacts.' },
          { stepNumber: '03', title: 'Active Study & Recalls', description: 'Practice with 3D flip flashcards, self-grading exam questions, and audio podcast digests.' },
        ],
      };

    case 'allrounder-media-downloader':
      return {
        summaryParagraph:
          'Allrounder is a universal, ad-free media download platform and Chrome extension that extracts HD video files (up to 4K) and high-bitrate MP3 audio from any pasted social media link (YouTube, TikTok, X/Twitter, Instagram, Vimeo). Powered by a lightweight Express stream proxy backend and yt-dlp/Cobalt extraction pipelines, Allrounder strips away watermark overlays and redirects, streaming media directly to the user\'s device with zero malware ads or popups.',
        detailedMechanics:
          'In addition to high-speed media extraction, Allrounder features built-in Gemini 3.6 Flash AI transcription. When a user downloads a video or audio track, the platform can automatically transcribe the audio and generate bulleted key takeaways, video chapter timestamps, and searchable text logs.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Paste Any Media Link', description: 'Paste a video or audio link from YouTube, TikTok, Reels, X, or Vimeo into the universal search bar.' },
          { stepNumber: '02', title: 'Quality & Format Selector', description: 'Choose desired video quality (1080p, 4K, 720p) or audio extraction (320kbps MP3) with watermark removal.' },
          { stepNumber: '03', title: 'Stream Download & AI Summary', description: 'Download directly to local storage and view auto-generated Gemini transcript summaries.' },
        ],
      };

    case 'b2b-leadforge-ai':
      return {
        summaryParagraph:
          'LeadForge AI is an autonomous B2B prospecting engine that combines targeted domain scraping, LinkedIn decision-maker extraction, and AI-driven email enrichment. It identifies verified ICP leads, crafts hyper-personalized cold email hooks based on recent prospect activity, and syncs high-intent prospect profiles directly into your sales pipeline.',
        detailedMechanics:
          'Unlike generic database scrapers with stale contacts, LeadForge runs real-time web verification to ensure 98%+ email deliverability. Its AI engine analyzes company news, funding rounds, and executive posts to craft tailored opening lines that dramatically boost cold reply rates.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Define ICP & Target Filters', description: 'Set industry, company headcount, tech stack, and decision-maker job titles.' },
          { stepNumber: '02', title: 'Real-Time Scrape & Enrich', description: 'Extract verified emails, LinkedIn URLs, and company growth signals.' },
          { stepNumber: '03', title: 'AI Personalized Outreach', description: 'Generate individualized pitch hooks and export ready-to-send sequences to Smartlead or Instantly.' },
        ],
      };

    case 'substack-to-video-generator':
      return {
        summaryParagraph:
          'Shortify is an automated content repurposing engine that converts written articles, Substack newsletters, and blog posts into viral 9:16 vertical videos for TikTok, YouTube Shorts, and Instagram Reels. It parses long-form text, extracts high-hook sentences, synthesizes realistic AI voiceovers, overlays dynamic captions, and pairs them with royalty-free B-roll imagery.',
        detailedMechanics:
          'Writers and creators can turn a single 1,500-word newsletter into 5 engaging video clips in under 2 minutes. The built-in video editor allows creators to customize font styles, caption animations, voice tones, and background soundtracks before publishing.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Paste Article URL', description: 'Input any Substack issue, Medium post, or blog link to extract text.' },
          { stepNumber: '02', title: 'AI Scripting & B-Roll Pairing', description: 'Gemini breaks text into punchy viral hooks, pairs them with voiceover audio and visual assets.' },
          { stepNumber: '03', title: 'Export & Auto-Schedule', description: 'Render HD 1080x1920 MP4 videos and publish directly to TikTok and Reels.' },
        ],
      };

    case 'whatsapp-crm-saas':
      return {
        summaryParagraph:
          'ChatRelay is a multi-agent WhatsApp Business CRM and automated customer support hub built on the official Meta WhatsApp Cloud API. It enables growing e-commerce brands and SMBs to manage customer conversations in a shared team inbox, deploy automated Gemini FAQ bots, and send targeted broadcast marketing campaigns.',
        detailedMechanics:
          'ChatRelay integrates directly with Shopify and Stripe, allowing support agents to view customer order history, track shipments, process refunds, and send automated order status updates directly inside WhatsApp chats.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Meta Cloud API Connect', description: 'Connect official WhatsApp Business Phone Number in under 5 minutes.' },
          { stepNumber: '02', title: 'Configure AI FAQ Bot', description: 'Train Gemini on your product docs and store policies for automated 24/7 support.' },
          { stepNumber: '03', title: 'Shared Team Inbox', description: 'Assign incoming customer chats to support agents with full Shopify order context.' },
        ],
      };

    case 'b2b-exit-survey-widget':
      return {
        summaryParagraph:
          'ChurnShield is an embeddable, AI-powered offboarding widget designed to prevent customer churn for B2B SaaS platforms. When a user clicks "Cancel Subscription", ChurnShield triggers an adaptive exit flow that dynamically offers tailored retention incentives—such as instant discounts, plan pauses, or feature workarounds—based on the user\'s feedback.',
        detailedMechanics:
          'By analyzing customer usage metrics and cancellation reasons in real time, ChurnShield recovers lost ARR automatically without requiring human customer success intervention. It provides detailed analytics on churn triggers to help product teams fix friction points.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Embed Script Tag', description: 'Add 1 line of JS snippet to your app\'s billing cancellation button.' },
          { stepNumber: '02', title: 'Dynamic Exit Survey', description: 'Detect cancellation reason and present personalized discount or pause offers.' },
          { stepNumber: '03', title: 'ARR Recovery Analytics', description: 'Track saved subscriptions, accepted offers, and churn root causes in real time.' },
        ],
      };

    case 'vibe-code-prompt-studio':
      return {
        summaryParagraph:
          'PromptCraft is a developer workspace that converts raw product ideas into comprehensive System Specs, Cursor Rules (`.cursorrules`), and technical architecture guidelines optimized for AI coding tools like Cursor, Claude, and Gemini. It ensures AI models generate clean, non-buggy code aligned with modern full-stack standards.',
        detailedMechanics:
          'PromptCraft translates vague feature requests into structured technical specifications, defining database schemas, API contracts, folder hierarchies, and edge-case validations before writing code.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Describe App Idea', description: 'Enter a high-level product concept or target user story.' },
          { stepNumber: '02', title: 'Generate Tech Spec', description: 'Synthesize full database schemas, API routes, and Cursor rules.' },
          { stepNumber: '03', title: '1-Click Export to Editor', description: 'Copy .cursorrules or inject directly into your IDE project root.' },
        ],
      };

    case 'voice-journal-ai':
      return {
        summaryParagraph:
          'AuraVoice is an AI micro-journaling app that converts unformatted daily voice rants and rambling thoughts into organized journal entries, actionable task lists, emotional mood tracking, and personalized mindset coaching.',
        detailedMechanics:
          'Users simply open the app and speak freely for 60 seconds. Gemini Flash transcribes the audio, extracts underlying emotional sentiment, highlights key accomplishments, and identifies open to-do items to help users stay mindful and productive.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Tap & Speak', description: 'Record daily thoughts freely with background audio noise suppression.' },
          { stepNumber: '02', title: 'AI Sentiment & Extraction', description: 'Extract mood scores, key reflections, and actionable items.' },
          { stepNumber: '03', title: 'Timeline & Insights', description: 'Review weekly emotional trends and mental health progress dashboards.' },
        ],
      };

    case 'linkedin-cold-extension':
      return {
        summaryParagraph:
          'GhostWriter is a Chrome Extension that overlays directly onto LinkedIn web feeds and messaging. It leverages Gemini Flash to generate high-converting, non-cringey comment replies, thoughtful post reactions, and personalized outbound connection requests tuned to your professional tone.',
        detailedMechanics:
          'Designed for sales reps, founders, and creators, GhostWriter reads the prospect\'s post content and profile summary to draft tailored engagement comments that spark authentic conversations and build pipeline.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Install Chrome Extension', description: 'Activate GhostWriter widget on LinkedIn.com feed and inbox.' },
          { stepNumber: '02', title: '1-Click Post Analysis', description: 'Analyze prospect post context and select response tone (Insightful, Agreeable, Direct).' },
          { stepNumber: '03', title: 'Auto-Insert & Connect', description: 'Insert personalized comment or connection message with 1 click.' },
        ],
      };

    case 'saas-backlink-monitor':
      return {
        summaryParagraph:
          'RankPulse is an automated competitor backlink and SEO gap tracking service. It continuously monitors competitor domain backlink acquisitions, flags newly earned high-authority links, and alerts SaaS founders with tailored outreach templates to acquire similar backlinks.',
        detailedMechanics:
          'Instead of paying $100+/mo for bloatware SEO suites, RankPulse provides a lightweight, focused alert system that identifies actionable link opportunities where competitors are getting featured.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Input Competitor Domains', description: 'Enter up to 5 main competitor SaaS URLs to track.' },
          { stepNumber: '02', title: 'Daily Backlink Crawler', description: 'Scan new referring domains, backlink anchor text, and DR scores.' },
          { stepNumber: '03', title: 'Outreach Pitch Alert', description: 'Receive email digests with AI-generated outreach pitch templates for high-DR sites.' },
        ],
      };

    case 'pantry-smart-groceries':
      return {
        summaryParagraph:
          'ByteChef is a mobile smart pantry tracker that uses multimodal computer vision to scan grocery receipts or fridge photos, maintain real-time ingredient inventories, predict expiration dates, and suggest delicious recipes based on what you already have.',
        detailedMechanics:
          'ByteChef helps households reduce food waste and cut grocery bills by alerting users before food spoils and providing instant 15-minute meal recipes utilizing expiring items.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Snap Receipt or Pantry', description: 'Upload a picture of your paper grocery receipt or open fridge.' },
          { stepNumber: '02', title: 'Auto-Inventory & Expiry', description: 'Parse purchased items, add to digital pantry, and estimate shelf life.' },
          { stepNumber: '03', title: 'Smart Recipe Engine', description: 'Get recipe recommendations filtered by current pantry ingredients.' },
        ],
      };

    case 'freelancer-milestone-portal':
      return {
        summaryParagraph:
          'MilestonePay is a micro-escrow and milestone approval portal for freelancers, agencies, and clients. It secures project payments upfront in escrow per milestone, providing clients with a dedicated link to review deliverables, request revisions, and release funds with 1 click.',
        detailedMechanics:
          'MilestonePay protects freelancers against non-payment while giving clients peace of mind that funds are only transferred upon milestone approval.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Create Project Escrow', description: 'Set up project milestones, deposit amounts, and client sign-off terms.' },
          { stepNumber: '02', title: 'Client Fund Deposit', description: 'Client deposits milestone funds securely via Stripe Connect.' },
          { stepNumber: '03', title: 'Deliverable Sign-Off', description: 'Client approves deliverable on shareable portal, triggering instant payout.' },
        ],
      };

    case 'pod-clip-translator':
      return {
        summaryParagraph:
          'PodGlobe AI is an audio-video translation and dubbing tool that converts podcasts, YouTube clips, and webinars into 30+ foreign languages while matching the original speaker\'s natural vocal tone and timing.',
        detailedMechanics:
          'PodGlobe extracts audio transcripts using Whisper, translates text contextually with Gemini 3.6 Flash, synthesizes translated audio with natural TTS voice clone models, and outputs localized video clips with burnt-in captions.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Upload Audio/Video', description: 'Paste YouTube link or upload MP4/MP3 media file.' },
          { stepNumber: '02', title: 'Select Target Languages', description: 'Choose target languages (Spanish, Japanese, German, Portuguese, etc.).' },
          { stepNumber: '03', title: 'Download Dubbed Video', description: 'Export synced dubbed video clips with multi-language subtitle tracks.' },
        ],
      };

    case 'notion-invoice-generator':
      return {
        summaryParagraph:
          'NotionInvoicer connects directly to Notion databases to turn client project tables and billable hour logs into professional, downloadable PDF invoices with integrated Stripe payment links.',
        detailedMechanics:
          'Designed for freelancers and agencies who manage projects in Notion, NotionInvoicer removes manual data entry by pulling line items straight from Notion and tracking paid/unpaid status in real time.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Connect Notion Workspace', description: 'Select Notion database storing project line items and rates.' },
          { stepNumber: '02', title: 'Generate PDF Invoice', description: 'Format branded PDF invoice with tax, discounts, and logo.' },
          { stepNumber: '03', title: 'Stripe Payment Link', description: 'Send direct invoice link with instant card & Apple Pay checkout.' },
        ],
      };

    case 'seo-schema-generator':
      return {
        summaryParagraph:
          'SchemaFly scans any webpage URL, automatically identifies structured content (Products, FAQs, Articles, How-Tos, Local Business), and generates valid Google Rich Snippet JSON-LD schema markup ready to paste into website headers.',
        detailedMechanics:
          'SchemaFly boosts organic search click-through rates by enabling websites to display star ratings, price tags, FAQ accordions, and event dates directly on Google search results pages.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Enter Page URL', description: 'Input target webpage or blog post URL.' },
          { stepNumber: '02', title: 'AI Schema Synthesizer', description: 'Parse HTML elements and construct valid JSON-LD schema objects.' },
          { stepNumber: '03', title: 'Validate & Copy Code', description: 'Verify against Google Rich Results test and copy header code.' },
        ],
      };

    case 'habit-streak-widget':
      return {
        summaryParagraph:
          'FocusChain is a minimalist desktop and mobile habit streak widget that visualizes daily consistency with clean GitHub-style contribution heatmaps, particle celebration effects, and cross-device syncing.',
        detailedMechanics:
          'By placing habit progress directly on the user\'s home screen or desktop background, FocusChain leverages visual friction reduction to keep users motivated and locked into long-term streaks.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Set Core Habits', description: 'Define daily targets (Reading, Workout, Coding, Meditation).' },
          { stepNumber: '02', title: 'Widget Placement', description: 'Add widget to iOS home screen, Android lock screen, or Mac desktop.' },
          { stepNumber: '03', title: '1-Tap Streak Check-In', description: 'Log completed habits and trigger rewarding particle animations.' },
        ],
      };

    case 'nihongo-bridge-ai':
      return {
        summaryParagraph:
          'NihongoBridge AI is a context-aware Japanese to English translation engine that decomposes complex Japanese sentences into morphological parts, providing furigana annotations, grammar formality breakdowns (Keigo), and pitch accent guides.',
        detailedMechanics:
          'Unlike standard translators that output literal, robotic text, NihongoBridge explains *why* a phrase was phrased in a certain formality level, making it an indispensable tool for language learners and business professionals.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Input Japanese Text', description: 'Paste Japanese article text, email draft, or manga dialogue.' },
          { stepNumber: '02', title: 'Morphological Analysis', description: 'Kuromoji parser adds Furigana, Romaji, and parts-of-speech tags.' },
          { stepNumber: '03', title: 'Context & Formality Guide', description: 'Gemini Flash provides contextual explanations and alternative Keigo polite phrasing.' },
        ],
      };

    case 'mathsnap-ai':
      return {
        summaryParagraph:
          'MathSnap AI is a photo-based math problem solver. Students snap a photo of any handwritten or textbook math equation, and MathSnap generates instant step-by-step visual solutions, graph plots, and interactive practice problems.',
        detailedMechanics:
          'MathSnap covers arithmetic, algebra, calculus, geometry, and word problems, explaining the core underlying mathematical rules so students actually learn how to solve problems on their own.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Snap Math Equation', description: 'Take a photo of math problem on paper or screen.' },
          { stepNumber: '02', title: 'OCR & Vision Parse', description: 'Multimodal vision engine recognizes math symbols and formulas.' },
          { stepNumber: '03', title: 'Step-by-Step Breakdown', description: 'View step-by-step solution steps, interactive graphs, and practice quizzes.' },
        ],
      };

    case 'hyrox-pulse-ai':
      return {
        summaryParagraph:
          'HyroxPulse AI is an athletic conditioning and race pace coaching app for Hyrox and functional fitness competitors. It calculates optimal station target times, transition pacing, and heart rate zones based on individual runner benchmarks.',
        detailedMechanics:
          'Hyrox combines 8km of running with 8 functional workout stations. HyroxPulse analyzes an athlete\'s run split times and wall-ball/sled-push strength to construct a tailored race day execution plan.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Input Benchmark Stats', description: 'Enter 5km run time, sled push PR, and station history.' },
          { stepNumber: '02', title: 'Generate Target Splits', description: 'Receive station-by-station split times and target heart rate zones.' },
          { stepNumber: '03', title: 'Live Race Pacing Coach', description: 'Use audio pacing alerts during simulation training sessions.' },
        ],
      };

    case 'scripture-scribe-ai':
      return {
        summaryParagraph:
          'ScriptureScribe AI is a live sermon recorder and transcribing tool for churches and ministries. As a pastor speaks, ScriptureScribe listens in real time, automatically detects cited Bible verses, populates full scripture passages, and generates small-group discussion guides.',
        detailedMechanics:
          'ScriptureScribe transforms 45-minute spoken sermons into published blog summaries, social media quotes, and devotional study guides in seconds after the service finishes.',
        coreWorkflow: [
          { stepNumber: '01', title: 'Start Live Recording', description: 'Capture audio stream directly from pulpit mic or live stream.' },
          { stepNumber: '02', title: 'Real-Time Verse Detection', description: 'Detect Bible book references and display full passages on screen.' },
          { stepNumber: '03', title: 'Auto-Generate Study Guide', description: 'Export sermon transcript, key quotes, and small-group questions.' },
        ],
      };

    default:
      // Tailored fallback for any newly generated custom user blueprint
      return {
        summaryParagraph: `${idea.title} is a specialized ${idea.category.toLowerCase()} application designed to address ${idea.overview.problem.toLowerCase()}. It delivers a streamlined, high-value workflow crafted specifically for ${idea.overview.targetMarket.toLowerCase()}.`,
        detailedMechanics: `By combining modern web and mobile architecture (${idea.recommendedStack.frontend} + ${idea.recommendedStack.backend}) with ${idea.recommendedStack.aiModels || 'intelligent AI automation'}, ${idea.title} automates core tasks, eliminates friction, and provides a clear competitive advantage over legacy tools (${idea.overview.competitorGap}).`,
        coreWorkflow: [
          { stepNumber: '01', title: 'Seamless Input & Setup', description: 'Users connect, upload, or configure their initial workspace in under 30 seconds.' },
          { stepNumber: '02', title: 'Intelligent Processing Engine', description: 'The platform processes inputs through optimized data streams and AI logic.' },
          { stepNumber: '03', title: 'Value Delivery & Export', description: 'Delivers instant results, actionable insights, and automated deliverables.' },
        ],
      };
  }
}
