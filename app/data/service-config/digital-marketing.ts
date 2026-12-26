import {
  BarChart3,
  FileText,
  Gauge,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Target,
  Users,
  UsersRound,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceConfig, ServiceFaq, ServiceFeature } from "./types";

type MarketingServiceInput = {
  slug: string;
  name: string;
  seoDescription: string;
  intro: string;
  overview: string;
  solutions: ServiceFeature[];
  benefits: string[];
  technologies: string[];
  industries: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  icon: LucideIcon;
  brandAsset?: string;
  portfolioSlugs?: string[];
};

const marketingProcess: ServiceFeature[] = [
  { title: "Discover", description: "Clarify audience, offer, channel context, and business goals." },
  { title: "Plan", description: "Agree priorities, creative direction, channel structure, and measures." },
  { title: "Execute", description: "Create, launch, and coordinate the agreed marketing work." },
  { title: "Learn", description: "Review agreed signals and improve the next useful iteration." },
];

function createMarketingService(input: MarketingServiceInput): ServiceConfig {
  return {
    ...input,
    category: "digital-marketing",
    seoTitle: `${input.name} Services | CoefficientSoft`,
    h1: input.name,
    heroImage:
      `/images/services/digital-marketing/${input.slug}.jpg`,
    heroImageAlt:
      `${input.name} digital marketing service`,
    heroLayout: "full",
    process: marketingProcess,
    portfolioSlugs: input.portfolioSlugs ?? ["digital-campaign-concept"],
  };
}

export const digitalMarketingServices: ServiceConfig[] = [
  createMarketingService({
    slug: "seo",
    name: "SEO",
    seoDescription:
      "Improve search visibility with technical SEO, useful content structure, on-page optimization, and a practical organic search roadmap.",
    intro:
      "A search strategy built around useful pages, clear intent, and the technical foundations that help them be discovered.",
    overview:
      "We review technical foundations, page structure, content relevance, and link signals to identify practical opportunities for organic search visibility over time.",
    solutions: [
      { title: "Technical review", description: "Assess crawlability, indexation, structure, speed, and common technical blockers." },
      { title: "On-page clarity", description: "Improve page purpose, headings, internal links, and search-intent alignment." },
      { title: "Content opportunity", description: "Prioritize useful topics and pages based on audience needs and search context." },
    ],
    benefits: ["A clearer search-focused page structure", "Better alignment with audience intent", "A prioritized organic roadmap", "A stronger technical foundation"],
    technologies: ["Search Console", "Analytics", "Screaming Frog", "Content Tools"],
    industries: ["Professional services", "E-commerce", "B2B"],
    faqs: [
      { question: "How long does SEO take?", answer: "SEO is an ongoing process. Timing depends on the website, competition, current foundations, and the scope of work." },
      { question: "Can you guarantee rankings?", answer: "No ethical SEO provider can guarantee rankings. We can set a practical plan and review agreed signals over time." },
      { question: "Do you provide technical SEO?", answer: "Yes. Technical review can cover crawlability, indexation, structure, performance, and other common website issues." },
    ],
    relatedSlugs: ["local-seo", "content-marketing", "analytics-reporting"],
    icon: Search,
  }),
  createMarketingService({
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    seoDescription:
      "Plan useful social media content, publishing rhythms, community touchpoints, and channel measures around your audience and capacity.",
    intro:
      "A consistent social presence shaped around useful content, a realistic publishing rhythm, and a clear audience.",
    overview:
      "We organize channel priorities, content themes, formats, and community touchpoints into a manageable plan that reflects the brand and the team's available capacity.",
    solutions: [
      { title: "Channel plan", description: "Choose relevant platforms and define the role each channel should play." },
      { title: "Content system", description: "Create themes, formats, and publishing rhythms that can be maintained." },
      { title: "Community workflow", description: "Plan response, moderation, and useful audience touchpoints." },
    ],
    benefits: ["A clearer social channel strategy", "A consistent publishing rhythm", "Content aligned with audience needs", "A manageable team workflow"],
    technologies: ["Meta Business Suite", "LinkedIn", "Scheduling Tools", "Analytics"],
    industries: ["Retail", "Professional services", "Consumer brands"],
    faqs: [
      { question: "Which social platforms should we use?", answer: "Platform choice depends on audience behavior, content capacity, and the role the channel should play in the wider marketing plan." },
      { question: "Do you create social content?", answer: "We can plan and create content concepts, copy, and visual direction based on the agreed scope." },
      { question: "How do you measure social marketing?", answer: "Measures should reflect the objective, such as useful reach, engagement, traffic, or enquiries, rather than a single vanity metric." },
    ],
    relatedSlugs: ["content-marketing", "graphic-design", "video-marketing"],
    icon: Share2,
  }),
  createMarketingService({
    slug: "google-ads",
    name: "Google Ads",
    seoDescription:
      "Plan and manage Google Ads campaigns with clear intent groups, landing-page alignment, agreed budgets, and useful reporting.",
    intro:
      "Search and display campaign structures designed around intent, offer clarity, and a responsible budget.",
    overview:
      "We organize campaign structure, keywords, ads, and landing-page alignment around the audience and action you want to support, with reporting based on agreed measures.",
    solutions: [
      { title: "Campaign structure", description: "Organize account, ad group, intent, and budget decisions around the offer." },
      { title: "Ad and landing alignment", description: "Connect the message in the ad to a useful, relevant destination." },
      { title: "Measurement plan", description: "Track agreed conversion actions and campaign signals without unsupported claims." },
    ],
    benefits: ["A clearer campaign structure", "Better alignment between ads and pages", "A more controlled budget focus", "Useful reporting against agreed goals"],
    technologies: ["Google Ads", "Google Analytics", "Tag Manager", "Search Console"],
    industries: ["Professional services", "E-commerce", "Local businesses"],
    faqs: [
      { question: "Can you manage existing Google Ads accounts?", answer: "Yes. We can review the current structure, conversion setup, keywords, ads, and landing pages before recommending changes." },
      { question: "What budget should we use?", answer: "Budget depends on the market, intent, offer, and campaign goals. We can discuss a suitable testing and learning plan." },
      { question: "Do you guarantee leads or sales?", answer: "No. Advertising outcomes depend on many factors, including offer, landing experience, competition, and budget." },
    ],
    relatedSlugs: ["conversion-rate-optimization", "lead-generation", "analytics-reporting"],
    icon: Target,
    brandAsset: "/icons/brands/googleads.svg",
  }),
  createMarketingService({
    slug: "local-seo",
    name: "Local SEO",
    seoDescription:
      "Improve local search visibility through location relevance, business profile support, local page structure, and consistent business information.",
    intro:
      "A local search plan focused on the places, services, and questions that matter to nearby customers.",
    overview:
      "We review location relevance, business profiles, local page structure, and consistency so the website and online presence support a clearer local search experience.",
    solutions: [
      { title: "Local page structure", description: "Organize location and service content around genuine audience needs." },
      { title: "Business profile review", description: "Assess profile completeness, categories, information, and content opportunities." },
      { title: "Consistency review", description: "Check business details and local signals across relevant online references." },
    ],
    benefits: ["A clearer local search presence", "More useful location pages", "Improved information consistency", "A practical local content roadmap"],
    technologies: ["Google Business Profile", "Search Console", "Analytics", "Local Citations"],
    industries: ["Local services", "Healthcare", "Professional services"],
    faqs: [
      { question: "Do I need a separate page for every location?", answer: "Not automatically. Location pages should only be created where there is useful, distinct content and a genuine local reason." },
      { question: "Can you manage a Google Business Profile?", answer: "We can review profile structure and content opportunities, with account access and responsibilities agreed in advance." },
      { question: "How is local SEO measured?", answer: "Relevant measures can include search visibility, profile activity, website engagement, and enquiry actions where tracking is available." },
    ],
    relatedSlugs: ["seo", "google-ads", "content-marketing"],
    icon: MapPin,
  }),
  createMarketingService({
    slug: "content-marketing",
    name: "Content Marketing",
    seoDescription:
      "Plan and create useful website, campaign, and thought-leadership content around audience questions, search intent, and business goals.",
    intro:
      "A useful content system that helps the right people understand your offer and move through the next step.",
    overview:
      "We organize topics, formats, and publishing priorities around audience questions and business goals, then create content that can be maintained and reused across channels.",
    solutions: [
      { title: "Content strategy", description: "Define audience, topics, formats, and the role of each piece." },
      { title: "Editorial production", description: "Create clear articles, pages, and campaign copy with a consistent voice." },
      { title: "Reuse and distribution", description: "Adapt useful ideas for search, email, and social channels." },
    ],
    benefits: ["A clearer content roadmap", "Useful topics based on audience needs", "A more consistent brand voice", "Content that can support several channels"],
    technologies: ["Content Calendars", "CMS Platforms", "Search Tools", "Analytics"],
    industries: ["B2B", "Professional services", "Education"],
    faqs: [
      { question: "What types of content can you create?", answer: "We can plan and create website copy, articles, campaign copy, guides, and other formats based on the agreed content strategy." },
      { question: "How do you choose topics?", answer: "Topics are selected from audience questions, search context, business priorities, and the resources available to maintain the content." },
      { question: "Can content support SEO?", answer: "Useful content can support organic search, but it should be planned around audience needs and technical foundations rather than keyword volume alone." },
    ],
    relatedSlugs: ["seo", "social-media-marketing", "email-marketing"],
    icon: FileText,
  }),
  createMarketingService({
    slug: "graphic-design",
    name: "Graphic Design",
    seoDescription:
      "Create clear campaign graphics, brand assets, and digital layouts that maintain visual consistency across relevant marketing channels.",
    intro:
      "Professional visual assets that communicate clearly and stay consistent across your digital touchpoints.",
    overview:
      "We turn the brand, message, and channel requirements into clear graphic assets that can be used across campaigns, social posts, presentations, and web experiences.",
    solutions: [
      { title: "Campaign graphics", description: "Create visual directions and formats for paid and organic campaigns." },
      { title: "Digital brand assets", description: "Develop reusable templates and layouts for common marketing needs." },
      { title: "Visual refinement", description: "Improve existing assets for clarity, consistency, and channel fit." },
    ],
    benefits: ["More consistent visual communication", "Clearer campaign assets", "Reusable design foundations", "A better fit for each channel"],
    technologies: ["Figma", "Adobe Creative Cloud", "Canva", "Presentation Tools"],
    industries: ["Consumer brands", "Events", "Professional services"],
    faqs: [
      { question: "Can you work with an existing brand?", answer: "Yes. We can use the existing brand system and identify practical improvements or extensions for the required assets." },
      { question: "Do you create templates?", answer: "Reusable templates can be included where the team needs consistent layouts for recurring campaigns or publications." },
      { question: "What file formats are provided?", answer: "Formats are agreed by the project scope and channel requirements, such as editable source files and web-ready exports." },
    ],
    relatedSlugs: ["branding-strategy", "social-media-marketing", "video-marketing"],
    icon: Palette,
  }),
  createMarketingService({
    slug: "video-marketing",
    name: "Video Marketing",
    seoDescription:
      "Plan and produce short-form and campaign video content for useful digital storytelling, product communication, and social channels.",
    intro:
      "Video concepts and production shaped around the message, channel, audience, and realistic production scope.",
    overview:
      "We plan the idea, script, format, and production needs before creating video content that can be reused and adapted across relevant digital channels.",
    solutions: [
      { title: "Concept and script", description: "Define a clear message, format, and story for the intended channel." },
      { title: "Production planning", description: "Agree shots, locations, talent, equipment, and editing requirements." },
      { title: "Edit and adaptation", description: "Produce the master and useful channel-specific versions." },
    ],
    benefits: ["A clearer video message", "A practical production scope", "Content adapted to channel formats", "Reusable creative assets"],
    technologies: ["Premiere Pro", "After Effects", "CapCut", "Camera and Audio Tools"],
    industries: ["Consumer brands", "Education", "Professional services"],
    faqs: [
      { question: "What type of video can you produce?", answer: "We can discuss short-form social video, explainers, campaign cuts, and other formats based on the agreed scope." },
      { question: "Do you provide scripting?", answer: "Scripting can be included as part of the concept and production plan." },
      { question: "Can one video be adapted for several channels?", answer: "Yes. A master idea can often be edited into different lengths and formats, subject to the original footage and channel requirements." },
    ],
    relatedSlugs: ["social-media-marketing", "graphic-design", "content-marketing"],
    icon: Video,
  }),
  createMarketingService({
    slug: "email-marketing",
    name: "Email Marketing",
    seoDescription:
      "Plan email campaigns and lifecycle communication with clear audience segments, useful content, responsive templates, and agreed measures.",
    intro:
      "Email communication designed around a useful message, the right audience, and a practical follow-up rhythm.",
    overview:
      "We organize audience segments, campaign content, templates, and lifecycle touchpoints into a measurable email plan that supports a clear next step.",
    solutions: [
      { title: "Campaign planning", description: "Define audience, message, timing, and the desired next action." },
      { title: "Template and copy", description: "Create responsive, consistent email layouts and useful copy." },
      { title: "Lifecycle workflow", description: "Plan relevant welcome, nurture, follow-up, or update sequences." },
    ],
    benefits: ["A clearer email purpose", "More relevant audience segments", "Consistent responsive templates", "Useful campaign and lifecycle measures"],
    technologies: ["Mailchimp", "Klaviyo", "HubSpot", "Email Analytics"],
    industries: ["E-commerce", "Professional services", "B2B"],
    faqs: [
      { question: "Can you improve an existing email program?", answer: "Yes. We can review audience, templates, sending patterns, tracking, and content before recommending improvements." },
      { question: "Do you provide automation?", answer: "Selected lifecycle and trigger-based workflows can be planned as part of marketing automation." },
      { question: "How do you handle consent?", answer: "The plan should respect the applicable consent and communication requirements for the audience and region." },
    ],
    relatedSlugs: ["marketing-automation", "lead-generation", "content-marketing"],
    icon: Mail,
  }),
  createMarketingService({
    slug: "whatsapp-marketing",
    name: "WhatsApp Marketing",
    seoDescription:
      "Plan WhatsApp marketing communication with consent-aware audience segments, useful templates, and practical follow-up workflows.",
    intro:
      "Direct, useful WhatsApp communication planned around consent, relevance, and a clear customer next step.",
    overview:
      "We define audience segments, message purpose, template content, and workflow boundaries for WhatsApp communication that is useful rather than excessive.",
    solutions: [
      { title: "Communication plan", description: "Define audience, message intent, timing, and next actions." },
      { title: "Template content", description: "Create clear, concise messages suitable for the selected workflow." },
      { title: "Follow-up workflow", description: "Plan response, routing, and consent-aware handoffs." },
    ],
    benefits: ["A focused direct communication channel", "Clearer message purpose", "A practical response workflow", "Consent-aware audience handling"],
    technologies: ["WhatsApp Business", "WhatsApp API", "CRM Tools", "Automation Platforms"],
    industries: ["Retail", "Local services", "Customer support"],
    faqs: [
      { question: "Is WhatsApp suitable for every business?", answer: "It depends on audience preferences, the type of communication, consent, and the support capacity available." },
      { question: "Can WhatsApp messages be automated?", answer: "Selected workflows can be automated, but the process should preserve consent, relevance, and an appropriate human handoff." },
      { question: "Do you provide WhatsApp API setup?", answer: "We can discuss API and platform setup based on the selected provider, account requirements, and approved use case." },
    ],
    relatedSlugs: ["email-marketing", "lead-generation", "marketing-automation"],
    icon: MessageCircle,
    brandAsset: "/icons/brands/whatsapp.svg",
  }),
  createMarketingService({
    slug: "lead-generation",
    name: "Lead Generation",
    seoDescription:
      "Improve lead generation with clearer audience journeys, campaign alignment, useful landing pages, and practical enquiry follow-up.",
    intro:
      "A clearer route from audience interest to a qualified enquiry, with every step connected to a practical next action.",
    overview:
      "We review the offer, audience journey, landing pages, campaign paths, and follow-up process to identify practical ways to support useful enquiries.",
    solutions: [
      { title: "Journey review", description: "Find friction across the path from discovery to enquiry." },
      { title: "Offer and landing alignment", description: "Clarify the value proposition and requested action." },
      { title: "Follow-up plan", description: "Define response, routing, and useful lead-handling steps." },
    ],
    benefits: ["A clearer enquiry journey", "Better alignment between offer and landing page", "A more practical follow-up process", "A focus on useful enquiry quality"],
    technologies: ["Landing Pages", "CRM Tools", "Forms", "Analytics"],
    industries: ["Professional services", "B2B", "Education"],
    faqs: [
      { question: "Do you guarantee leads?", answer: "No. Lead outcomes depend on offer, audience, channel, budget, competition, and the quality of the follow-up process." },
      { question: "Can you improve existing lead forms?", answer: "Yes. We can review form fields, page context, validation, and the follow-up process for clarity and practicality." },
      { question: "Can leads connect to a CRM?", answer: "Selected CRM integrations can be planned where the provider and process support the required workflow." },
    ],
    relatedSlugs: ["google-ads", "conversion-rate-optimization", "email-marketing"],
    icon: Users,
  }),
  createMarketingService({
    slug: "online-reputation-management",
    name: "Online Reputation Management",
    seoDescription:
      "Manage online reputation with review monitoring, response guidance, useful content, and a practical process for handling public feedback.",
    intro:
      "A thoughtful reputation process for monitoring feedback, responding appropriately, and presenting useful information.",
    overview:
      "We review the public-facing presence, monitoring needs, review channels, and response boundaries to create a practical reputation-management process.",
    solutions: [
      { title: "Presence review", description: "Assess important profiles, search results, reviews, and public references." },
      { title: "Response workflow", description: "Define who responds, how, and when, with appropriate escalation." },
      { title: "Positive content support", description: "Create useful, truthful information that helps people understand the business." },
    ],
    benefits: ["A clearer monitoring process", "More consistent response handling", "Useful public-facing information", "A practical escalation route"],
    technologies: ["Review Platforms", "Search Monitoring", "Social Tools", "Support Workflows"],
    industries: ["Local services", "Healthcare", "Hospitality"],
    faqs: [
      { question: "Can you remove negative reviews?", answer: "We cannot promise removal. The appropriate route depends on platform rules, the review's content, and whether a legitimate issue exists." },
      { question: "Do you respond to every review?", answer: "A response policy should be proportionate and appropriate. We can help define the tone, ownership, and escalation process." },
      { question: "Can reputation work improve search results?", answer: "Useful, accurate public content can support a clearer presence, but search results depend on many factors." },
    ],
    relatedSlugs: ["local-seo", "content-marketing", "social-media-marketing"],
    icon: ShieldCheck,
  }),
  createMarketingService({
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    seoDescription:
      "Plan influencer collaborations with clear audience fit, campaign briefs, disclosure, content expectations, and agreed campaign measures.",
    intro:
      "Influencer collaborations planned around genuine audience fit, clear expectations, and a responsible campaign process.",
    overview:
      "We define the audience, creator criteria, campaign brief, disclosure needs, content expectations, and measures before coordinating the selected collaboration.",
    solutions: [
      { title: "Creator fit", description: "Define audience, content style, relevance, and practical collaboration criteria." },
      { title: "Campaign brief", description: "Clarify message, deliverables, usage, timing, and disclosure requirements." },
      { title: "Review and reporting", description: "Assess agreed content and campaign signals without unsupported claims." },
    ],
    benefits: ["A clearer creator-selection process", "More useful campaign briefs", "A responsible disclosure approach", "Agreed campaign measures"],
    technologies: ["Creator Platforms", "Campaign Briefs", "Content Review", "Analytics"],
    industries: ["Consumer brands", "Fashion", "Lifestyle"],
    faqs: [
      { question: "How do you select influencers?", answer: "Selection should consider audience fit, content relevance, credibility, delivery capacity, and the agreed campaign objective." },
      { question: "Do you manage creator contracts?", answer: "Contract scope and responsibilities can be discussed with appropriate legal review for the campaign." },
      { question: "Can influencer content be reused?", answer: "Usage and reuse rights should be agreed in the collaboration terms before the content is published." },
    ],
    relatedSlugs: ["social-media-marketing", "video-marketing", "branding-strategy"],
    icon: UsersRound,
  }),
  createMarketingService({
    slug: "branding-strategy",
    name: "Branding Strategy",
    seoDescription:
      "Define a practical brand strategy with clear positioning, audience language, visual direction, and consistent guidelines for digital use.",
    intro:
      "A practical brand foundation that makes your position, voice, and visual direction easier to communicate.",
    overview:
      "We clarify audience, positioning, personality, message hierarchy, and visual principles so the brand can be applied consistently across relevant digital touchpoints.",
    solutions: [
      { title: "Positioning and audience", description: "Clarify the audience, category, difference, and useful brand promise." },
      { title: "Voice and message", description: "Define language principles and a useful hierarchy of brand messages." },
      { title: "Visual direction", description: "Create practical visual principles and guidelines for digital use." },
    ],
    benefits: ["A clearer brand position", "More consistent language", "A practical visual direction", "Useful guidelines for teams and partners"],
    technologies: ["Brand Workshops", "Figma", "Guideline Documents", "Presentation Tools"],
    industries: ["Startups", "Consumer brands", "Professional services"],
    faqs: [
      { question: "Is branding strategy a full rebrand?", answer: "It can be a focused refinement or a more complete rebrand. The scope depends on the current brand, audience, and business needs." },
      { question: "Do you create a brand guide?", answer: "A practical brand guide can document voice, visual principles, logo use, color, typography, and common applications." },
      { question: "Can you apply the strategy to a website?", answer: "Yes. Brand direction can inform website structure, interface design, copy, and visual implementation." },
    ],
    relatedSlugs: ["graphic-design", "custom-website-development", "content-marketing"],
    icon: Palette,
  }),
  createMarketingService({
    slug: "ecommerce-marketing",
    name: "E-commerce Marketing",
    seoDescription:
      "Plan e-commerce marketing across search, campaigns, email, and merchandising with clear audience journeys and useful performance measures.",
    intro:
      "A connected marketing plan for helping the right products reach the right customers at useful moments.",
    overview:
      "We organize e-commerce channels, merchandising messages, campaign paths, and lifecycle communication around the catalog, audience, and purchasing journey.",
    solutions: [
      { title: "Channel plan", description: "Choose relevant search, paid, social, email, and content roles." },
      { title: "Merchandising message", description: "Connect product value, collection, offer, and campaign context." },
      { title: "Lifecycle journey", description: "Plan useful welcome, cart, follow-up, and retention communication." },
    ],
    benefits: ["A clearer channel role", "Better product and campaign alignment", "Useful lifecycle touchpoints", "Agreed measures for the customer journey"],
    technologies: ["Shopify", "Google Ads", "Email Platforms", "Analytics"],
    industries: ["Retail", "D2C", "Consumer products"],
    faqs: [
      { question: "Can you manage an existing store's marketing?", answer: "Yes. We can review the catalog, storefront, channels, campaign setup, and lifecycle workflows before planning improvements." },
      { question: "Which channel should come first?", answer: "Channel priority depends on audience, offer, budget, product margin, and the existing data available." },
      { question: "Do you manage product feeds?", answer: "Feed review and selected optimization can be included for supported ad and shopping channels." },
    ],
    relatedSlugs: ["google-ads", "email-marketing", "conversion-rate-optimization"],
    icon: ShoppingCart,
  }),
  createMarketingService({
    slug: "conversion-rate-optimization",
    name: "Conversion Rate Optimization",
    seoDescription:
      "Improve website conversion with journey review, page clarity, experiment planning, and practical measurement of agreed user actions.",
    intro:
      "A practical approach to improving the useful actions visitors take on a website.",
    overview:
      "We review user journeys, page clarity, friction, and agreed conversion actions to prioritize tests and improvements that are grounded in evidence and realistic scope.",
    solutions: [
      { title: "Journey and friction review", description: "Identify obstacles across key pages and user paths." },
      { title: "Hypothesis and test plan", description: "Prioritize changes based on evidence, impact, and effort." },
      { title: "Measurement and learning", description: "Track agreed actions and interpret the result carefully." },
    ],
    benefits: ["A clearer conversion journey", "A prioritized improvement roadmap", "More deliberate tests", "Better learning from agreed measures"],
    technologies: ["Analytics", "Heatmaps", "A/B Testing", "Landing Pages"],
    industries: ["E-commerce", "Professional services", "SaaS"],
    faqs: [
      { question: "Can CRO guarantee higher conversion?", answer: "No. CRO is an evidence-led process that reduces uncertainty and tests useful changes, but outcomes cannot be guaranteed." },
      { question: "Do you need a lot of traffic?", answer: "Some experiments need sufficient traffic for useful interpretation. Lower-volume sites may begin with qualitative review and lower-risk improvements." },
      { question: "What is tested first?", answer: "Priorities begin with the most important journey, the clearest friction, and the change likely to produce useful learning." },
    ],
    relatedSlugs: ["google-ads", "lead-generation", "analytics-reporting"],
    icon: Gauge,
  }),
  createMarketingService({
    slug: "analytics-reporting",
    name: "Analytics and Reporting",
    seoDescription:
      "Set up useful analytics and reporting with agreed events, dashboard clarity, and measures that support better marketing decisions.",
    intro:
      "A clearer reporting foundation for understanding what happened and deciding what to review next.",
    overview:
      "We define useful measures, event and conversion tracking, dashboard structure, and reporting routines around the decisions the team actually needs to make.",
    solutions: [
      { title: "Measurement plan", description: "Define goals, events, conversions, and useful dimensions." },
      { title: "Tracking review", description: "Check implementation, data quality, and common reporting gaps." },
      { title: "Dashboard and reporting", description: "Create a clear view of agreed signals and campaign context." },
    ],
    benefits: ["A clearer measurement plan", "More consistent event tracking", "Useful dashboards", "A practical reporting rhythm"],
    technologies: ["Google Analytics", "Tag Manager", "Looker Studio", "Data Sources"],
    industries: ["E-commerce", "B2B", "Professional services"],
    faqs: [
      { question: "Can you audit existing analytics?", answer: "Yes. We can review the measurement plan, event setup, data quality, and reporting structure." },
      { question: "Do you create custom dashboards?", answer: "Custom dashboards can be created around agreed measures and the decisions the team needs to support." },
      { question: "Can analytics prove marketing results?", answer: "Analytics can support evidence and trends, but its usefulness depends on correct setup and careful interpretation." },
    ],
    relatedSlugs: ["google-ads", "conversion-rate-optimization", "seo"],
    icon: BarChart3,
  }),
  createMarketingService({
    slug: "marketing-automation",
    name: "Marketing Automation",
    seoDescription:
      "Design marketing automation workflows for lead follow-up, lifecycle messages, segmentation, and practical CRM handoffs.",
    intro:
      "Useful automated journeys that support timely follow-up while preserving clear rules and human handoffs.",
    overview:
      "We define audience triggers, lifecycle stages, message sequences, and system boundaries before configuring workflows that can be reviewed and maintained.",
    solutions: [
      { title: "Journey design", description: "Map audience stages, triggers, messages, and next actions." },
      { title: "Workflow configuration", description: "Build selected sequences in the agreed marketing or CRM platform." },
      { title: "Handoff and review", description: "Define escalation, ownership, and useful workflow monitoring." },
    ],
    benefits: ["More timely follow-up", "Clearer audience journeys", "Consistent lifecycle communication", "A maintainable workflow structure"],
    technologies: ["HubSpot", "Mailchimp", "CRM Tools", "Workflow Platforms"],
    industries: ["B2B", "Education", "Professional services"],
    faqs: [
      { question: "What can marketing automation handle?", answer: "Selected lead follow-up, lifecycle messages, segmentation, and CRM handoffs can be automated where the process is clear." },
      { question: "Do automated journeys replace people?", answer: "Automation should support useful handoffs and human review rather than remove all human judgment." },
      { question: "Can you connect marketing tools?", answer: "Selected integrations can be planned through supported APIs, native connectors, or a suitable workflow platform." },
    ],
    relatedSlugs: ["email-marketing", "lead-generation", "api-integrations"],
    icon: Workflow,
  }),
];
