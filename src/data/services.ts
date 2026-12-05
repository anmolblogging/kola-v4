import {
  BarChart3,
  Code2,
  Cpu,
  FileText,
  Hammer,
  Map,
  Palette,
  PhoneCall,
  Search,
  Share2,
  Smartphone,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Single source of data for the nine services.

   Used by the Services overview (/services), every dedicated
   service page (/services/<slug>) and the footer links.
   `legacyId` is the old anchor on the overview page, kept so links
   such as /services#seo-aeo still land on the right row.
   ───────────────────────────────────────────────────────────── */

export const SITE_URL = "https://kolacommunications.com";

export type Service = {
  /** URL segment: /services/<slug> */
  slug: string;
  /** Old anchor id on the overview page: /services#<legacyId> */
  legacyId: string;
  num: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  /** One line, shown on the overview row and as the approach heading */
  tagline: string;
  /** Plain-language intro, shown in the page hero */
  summary: string;
  /** Longer description of the approach */
  description: string;
  deliverables: string[];
  /** Tools and platforms used for this service */
  tools: string[];
  seoTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "website-development",
    legacyId: "web-dev",
    num: "01",
    title: "Website Development",
    shortTitle: "Websites",
    icon: Code2,
    tagline: "High-speed, SEO-engineered digital platforms.",
    summary:
      "Custom-coded, WordPress and Shopify websites built to load fast, rank on Google and turn visitors into enquiries. Every site is mobile-first, SEO-ready and designed around your business goals, not a template.",
    description:
      "We engineer lightning-fast, conversion-focused websites that position your brand as a market leader. Whether you require a custom WordPress theme, an optimized Shopify store, or a bespoke React / Next.js web application, our builds prioritize performance, clean code, and zero technical debt.",
    deliverables: [
      "Custom WordPress & WooCommerce Development",
      "Shopify & Shopify Plus Store Architecture",
      "Headless CMS & Full-Stack React / Next.js",
      "Mobile-First & 90+ Core Web Vitals Optimization",
      "Seamless API, CRM & Payment Gateway Integrations",
    ],
    tools: ["WordPress", "Shopify", "React", "Next.js", "TypeScript", "Tailwind"],
    seoTitle: "Website Development Services | Kola Communications",
    metaDescription:
      "Custom-coded, WordPress and Shopify websites built to load fast, rank on Google and turn visitors into enquiries. Kola Communications, Mumbai.",
  },
  {
    slug: "seo-aeo-geo",
    legacyId: "seo-aeo",
    num: "02",
    title: "SEO, AEO & GEO",
    shortTitle: "SEO, AEO & GEO",
    icon: Search,
    tagline: "Own search rankings across Google and AI search engines.",
    summary:
      "Get found on Google and recommended by AI tools like ChatGPT, Gemini and Perplexity. We combine technical SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO) to keep your visibility growing.",
    description:
      "Search is evolving rapidly. We optimize your digital presence not only for traditional search engines like Google and Bing, but also for generative AI answer engines (ChatGPT, Perplexity, Google Gemini). We build enduring organic authority that turns searchers into qualified buyers.",
    deliverables: [
      "Technical SEO Audits & Core Web Vitals Remediation",
      "Answer & Generative Engine Optimization (AEO & GEO) for LLMs & AI Search",
      "High-Intent Keyword Strategy & Content Topic Clusters",
      "Structured Schema Markup & Rich Snippet Engineering",
      "High-Quality White-Hat Editorial Link Acquisition",
    ],
    tools: ["Google Search Console", "Ahrefs", "Semrush", "Schema.org", "Analytics"],
    seoTitle: "SEO, AEO & GEO Services | Kola Communications",
    metaDescription:
      "Technical SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO) to get found on Google and recommended by AI tools like ChatGPT, Gemini and Perplexity.",
  },
  {
    slug: "ai-automation",
    legacyId: "ai-automation",
    num: "03",
    title: "AI Automation",
    shortTitle: "AI Automation",
    icon: Cpu,
    tagline: "Put repetitive work on autopilot with AI agents and workflows.",
    summary:
      "Put repetitive work on autopilot. We build AI agents, chatbots and automated workflows that connect your CRM, email, WhatsApp and internal tools, saving hours every week and replying to leads in seconds.",
    description:
      "We design and build AI automation that saves your team hours every week. From AI chatbots that answer customers and qualify leads around the clock to back-office workflows that connect your CRM, email, WhatsApp and spreadsheets, every automation is secure, measurable and built around how your business actually runs.",
    deliverables: [
      "AI Chatbots & WhatsApp Assistants for Sales and Support",
      "AI Agents for Lead Qualification, Follow-Ups & Routing",
      "Workflow Automation across CRM, Email, Sheets & WhatsApp",
      "Custom GPT & LLM Integrations with Your Business Data",
      "Document Processing, Reporting & Data Entry Automation",
    ],
    tools: ["OpenAI", "Python", "Node.js", "Zapier", "Supabase"],
    seoTitle: "AI Automation Services | Kola Communications",
    metaDescription:
      "AI agents, chatbots and automated workflows that connect your CRM, email, WhatsApp and internal tools. Built by Kola Communications, Mumbai.",
  },
  {
    slug: "mobile-app-development",
    legacyId: "mobile-app-development",
    num: "04",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    icon: Smartphone,
    tagline: "iOS and Android apps built to launch fast and scale.",
    summary:
      "iOS and Android apps built for real users, from MVP to full launch. We design, develop and publish fast, intuitive apps, with the backend, analytics and App Store support you need to grow after go-live.",
    description:
      "We design and develop mobile apps that people keep coming back to. From MVP to full launch, we build iOS and Android apps with fast performance, intuitive UX and a secure backend, then handle App Store and Google Play submission, analytics and ongoing updates so your app keeps improving after go-live.",
    deliverables: [
      "Cross-Platform iOS & Android App Development",
      "MVP Scoping, UX Wireframes & Clickable Prototypes",
      "Secure Backend, APIs, Login & Push Notifications",
      "App Store & Google Play Submission and Optimisation",
      "Analytics, Crash Monitoring & Ongoing Maintenance",
    ],
    tools: ["React Native", "Expo", "Firebase", "Supabase", "Node.js"],
    seoTitle: "Mobile App Development Services | Kola Communications",
    metaDescription:
      "iOS and Android apps designed, developed and published, from MVP to full launch, with the backend, analytics and App Store support to grow after go-live.",
  },
  {
    slug: "performance-marketing",
    legacyId: "performance-marketing",
    num: "05",
    title: "Performance Marketing",
    shortTitle: "Performance Marketing",
    icon: BarChart3,
    tagline: "ROI-driven acquisition campaigns tuned for maximum ROAS.",
    summary:
      "ROI-focused Google Ads, Meta Ads and LinkedIn campaigns built around measurable results. We handle targeting, creative and conversion tracking, then optimise budgets every week so your cost per lead keeps falling.",
    description:
      "Stop burning ad budget on vanity impressions. We structure, manage, and scale data-backed paid advertising campaigns across Meta Ads, Google Ads, and LinkedIn with relentless focus on customer acquisition cost (CAC) and verified ROAS.",
    deliverables: [
      "Full-Funnel Meta Ads (Facebook & Instagram) Management",
      "Google Search, Performance Max & Shopping Campaigns",
      "Retargeting & Dynamic Audience Segmentation",
      "Creative Ad Copywriting & High-Converting Ad Formats",
      "Transparent Real-Time ROAS & CPA Dashboard Reporting",
    ],
    tools: ["Meta Ads Manager", "Google Ads", "GA4", "Looker Studio"],
    seoTitle: "Performance Marketing Services | Kola Communications",
    metaDescription:
      "ROI-focused Google Ads, Meta Ads and LinkedIn campaigns with targeting, creative and conversion tracking handled for you. Kola Communications, Mumbai.",
  },
  {
    slug: "lead-generation",
    legacyId: "lead-gen",
    num: "06",
    title: "Lead Generation & Conversion",
    shortTitle: "Lead Generation",
    icon: Target,
    tagline: "Systematized pipelines that turn traffic into revenue.",
    summary:
      "Turn traffic into qualified leads. We build high-converting landing pages, forms and follow-up funnels, then test every step so more visitors become enquiries and more enquiries become paying customers.",
    description:
      "Traffic is meaningless without conversion. We construct multi-step lead generation funnels, high-converting landing pages, and automated nurture sequences that capture high-intent prospects and deliver sales-ready leads straight into your CRM.",
    deliverables: [
      "High-Converting Landing Page Design & Copywriting",
      "Multi-Step Lead Qualification Funnels",
      "Conversion Rate Optimization (CRO) & A/B Split Testing",
      "Automated Email Nurture & Lead Scoring Workflows",
      "Real-Time CRM & Webhook Integrations (HubSpot, Zapier)",
    ],
    tools: ["Figma", "Next.js", "HubSpot", "Zapier", "Analytics"],
    seoTitle: "Lead Generation & Conversion Services | Kola Communications",
    metaDescription:
      "High-converting landing pages, forms and follow-up funnels that turn traffic into qualified leads, with every step tested. Kola Communications, Mumbai.",
  },
  {
    slug: "social-media-marketing",
    legacyId: "social-media",
    num: "07",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    icon: Share2,
    tagline: "Build a loyal, engaged community around your brand.",
    summary:
      "Instagram, LinkedIn and Facebook managed as a growth channel. Strategy, content calendars, reels and community management work together to build an audience that knows, trusts and buys from your brand.",
    description:
      "We turn social channels into brand growth engines. Our content strategy, video reel concepts, and community engagement tactics ensure your brand stays top-of-mind and builds compounding social proof.",
    deliverables: [
      "Cross-Platform Social Media Strategy & Positioning",
      "Monthly Content Calendars (Reels, Carousels, Stories)",
      "Creative Copywriting & Graphic Design Production",
      "Community Engagement & Direct Message Lead Capture",
      "Monthly Performance Analytics & Trend Adaptation",
    ],
    tools: ["Instagram", "LinkedIn", "Meta Suite", "Canva", "Figma"],
    seoTitle: "Social Media Marketing Services | Kola Communications",
    metaDescription:
      "Instagram, LinkedIn and Facebook managed as a growth channel: strategy, content calendars, reels and community management. Kola Communications, Mumbai.",
  },
  {
    slug: "content-strategy",
    legacyId: "content-strategy",
    num: "08",
    title: "Content Creation & Strategy",
    shortTitle: "Content",
    icon: FileText,
    tagline: "Authority-building editorial that ranks and converts.",
    summary:
      "SEO blog posts, website copy and campaign content planned around what your customers actually search for. Every piece is written to rank, answer real questions and move readers closer to contacting you.",
    description:
      "Content is the bedrock of modern digital authority. We write compelling, deeply researched editorial pieces, case studies, and website copy that educates your prospective buyers and solidifies your market dominance.",
    deliverables: [
      "SEO-Optimized Pillar Articles & Thought Leadership",
      "Website Copywriting & Conversion Sales Pages",
      "Case Studies & Customer Success Story Production",
      "Email Marketing Newsletters & Campaign Sequences",
      "Content Distribution & Multi-Channel Repurposing",
    ],
    tools: ["SEO Copy", "Markdown", "WordPress CMS", "Grammarly"],
    seoTitle: "Content Creation & Strategy Services | Kola Communications",
    metaDescription:
      "SEO blog posts, website copy and campaign content planned around what your customers actually search for. Kola Communications, Mumbai.",
  },
  {
    slug: "brand-identity",
    legacyId: "brand-identity",
    num: "09",
    title: "Brand Identity & Design",
    shortTitle: "Branding",
    icon: Palette,
    tagline: "Memorable design systems that command authority and trust.",
    summary:
      "Logos, colour systems, typography and brand guidelines that make your business instantly recognisable. We create visual identities that look credible and consistent across your website, social media and print.",
    description:
      "We define brand aesthetics that captivate modern audiences. From cohesive design systems and visual identity to comprehensive UI/UX guidelines and marketing collateral, we ensure every touchpoint conveys premium quality and credibility.",
    deliverables: [
      "Complete Visual Brand Identity & Logo Systems",
      "Design Systems & Component Libraries in Figma",
      "UI/UX Architecture for Web and Mobile Interfaces",
      "Brand Guidelines (Typography, Color Palettes, Imagery)",
      "Digital Marketing Assets & Pitch Deck Presentations",
    ],
    tools: ["Figma", "Canva", "Adobe Suite", "Design Tokens"],
    seoTitle: "Brand Identity & Design Services | Kola Communications",
    metaDescription:
      "Logos, colour systems, typography and brand guidelines that keep your business recognisable across your website, social media and print.",
  },
];

export const getServiceBySlug = (slug?: string) => services.find((s) => s.slug === slug);

export const servicePath = (s: Pick<Service, "slug">) => `/services/${s.slug}`;

/* The site's four-step process (same wording as the homepage). */
export const processSteps: { title: string; desc: string; icon: LucideIcon }[] = [
  { title: "Consult", icon: PhoneCall, desc: "A free discovery call about your business, your customers and your goals." },
  { title: "Plan", icon: Map, desc: "Scope, timeline and the numbers we'll be measured on, agreed up front." },
  { title: "Build", icon: Hammer, desc: "Design, development and content, shared with you at every milestone." },
  { title: "Grow", icon: TrendingUp, desc: "Launch, then monthly reporting and steady improvement of what works." },
];

/* Countries served, as listed in the homepage structured data. */
export const areaServed = ["India", "Australia", "United Kingdom", "United Arab Emirates", "United States"].map(
  (name) => ({ "@type": "Country", name }),
);
