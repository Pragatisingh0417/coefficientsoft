import { AppWindow, PlugZap, ServerCog } from "lucide-react";
import type { ServiceConfig } from "./types";

export const softwareDevelopmentServices: ServiceConfig[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    category: "software-development",
    seoTitle: "Custom Software Development Services | CoefficientSoft",
    seoDescription:
      "Plan and build custom software around your workflows, users, and operational constraints with a maintainable architecture and clear delivery path.",
    h1: "Custom Software Development",
    intro:
      "Purpose-built software that reflects the way your teams work rather than forcing your process into a generic product.",
    overviewHeading:
      "Software built around your business",
    overview:
      "Every business operates differently. Generic software often forces businesses to adapt their processes instead of solving their actual challenges. At CoefficientSoft, we develop customized software solutions that align with your business operations, automate repetitive tasks, improve productivity, and provide greater control over your data and workflows.",
    solutionsHeading:
      "Our custom software solutions",
    solutions: [
      { title: "CRM Software", description: "Manage customers, leads, sales pipelines, and follow-up activity in one clear system." },
      { title: "ERP Software", description: "Connect business operations, information, and daily workflows in one organized platform." },
      { title: "Hospital Management", description: "Manage patients, appointments, billing, records, and operational follow-up." },
      { title: "School Management", description: "Simplify academic, student, attendance, fee, and administrative operations." },
      { title: "Inventory Management", description: "Track stock, suppliers, orders, movement, and useful inventory signals." },
      { title: "HR Management", description: "Manage employees, attendance, records, approvals, and HR workflows." },
      { title: "Billing & Invoicing", description: "Simplify invoices, payment tracking, tax details, and customer account records." },
      { title: "Business Automation", description: "Automate repetitive tasks and handoffs while keeping appropriate human review." },
      { title: "Custom Dashboards", description: "Turn business data into focused charts, reports, and actionable insights." },
    ],
    benefits: [
      "Role-based access",
      "Custom dashboards",
      "Reports and analytics",
      "Notifications and alerts",
      "Workflow automation",
    ],
    benefitsEyebrow: "CORE SOFTWARE FEATURES",
    benefitsHeading:
      "The essential features behind a smarter operation",
    technologies: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
    process: [
      { title: "Discovery", description: "Understand users, workflows, constraints, and the problem to solve." },
      { title: "Planning", description: "Agree scope, system boundaries, data needs, and release priorities." },
      { title: "UI/UX", description: "Define the interface, navigation, and key user journeys." },
      { title: "Development", description: "Build in focused, reviewable increments with documentation." },
      { title: "Testing", description: "Validate core journeys, permissions, integrations, and failure cases." },
      { title: "Deployment", description: "Prepare release, hosting, operational handoff, and monitoring." },
    ],
    industries: [
      "Healthcare",
      "Education",
      "Retail",
      "Logistics",
      "Real estate",
      "Professional services",
    ],
    faqs: [
      { question: "What is custom software development?", answer: "Custom software development creates a system around your specific workflows, users, data, and operational requirements instead of forcing the business to adapt to a generic product." },
      { question: "How much does custom software development cost?", answer: "Cost depends on scope, integrations, permissions, reporting, data migration, and the deployment requirements. We agree the scope before estimating." },
      { question: "How long does it take to develop custom software?", answer: "Timing depends on the feature set, dependencies, content, and feedback cycles. We outline practical milestones after discovery." },
      { question: "Will I own the source code?", answer: "Ownership and handoff responsibilities are agreed before the project begins, including source code, design files, credentials, and account access." },
      { question: "Can you integrate software with my existing systems?", answer: "Yes. Existing tools and data boundaries can be reviewed so integrations are planned with clear ownership and error handling." },
      { question: "Can you upgrade my existing software?", answer: "Yes. We can assess the current system, identify high-value improvements, and plan a staged modernization where a full rebuild is unnecessary." },
      { question: "Do you provide maintenance and support?", answer: "Maintenance and support can cover bug fixes, upgrades, monitoring, security work, and planned new features." },
    ],
    relatedSlugs: ["saas-development", "api-integrations", "custom-website-development"],
    icon: ServerCog,
    heroImage:
      "/images/services/software-development/custom-software-banner.jpg",
    heroImageAlt:
      "A business team collaborating around a laptop during software planning",
    heroLayout: "full",
    operationsComparison: {
      traditional: {
        title: "Traditional business operations",
        image:
          "/images/services/software-development/manual-operations.jpg",
        imageAlt:
          "A team managing manual business documents and spreadsheets",
        items: [
          "Manual data entry",
          "Multiple spreadsheets",
          "Human errors",
          "Disconnected departments",
          "Time-consuming reporting",
          "Limited visibility",
        ],
      },
      smart: {
        title: "Custom software solutions",
        image:
          "/images/services/software-development/smart-software.jpg",
        imageAlt:
          "A software dashboard displaying business reports and analytics",
        items: [
          "Automated workflows",
          "Centralized data",
          "Improved accuracy",
          "Connected departments",
          "Real-time reporting",
          "Better business visibility",
        ],
      },
    },
    architecture: [
      { title: "Frontend", description: "Responsive interfaces built around the users and decisions each role needs to make." },
      { title: "Backend", description: "Business rules, permissions, integrations, and workflows implemented as a maintainable application layer." },
      { title: "Database", description: "Structured data and reporting designed around ownership, performance, and future growth." },
      { title: "Security", description: "Authentication, role controls, validation, and practical safeguards agreed for the system." },
      { title: "Deployment", description: "A release and hosting approach that supports monitoring, updates, and operational handoff." },
    ],
    architectureImage:
      "/images/services/software-development/smart-software.jpg",
    architectureImageAlt:
      "A software dashboard showing connected business reporting",
    maintenance: [
      { title: "Bug fixes", description: "Review and resolve issues discovered after launch." },
      { title: "Upgrades", description: "Keep dependencies and application capabilities aligned with current needs." },
      { title: "Monitoring", description: "Track useful system health, errors, and operational signals." },
      { title: "New features", description: "Plan and add focused improvements as the business evolves." },
    ],
    whyItems: [
      { title: "Customization", description: "The system is shaped around the workflows, permissions, and decisions your business actually needs." },
      { title: "Ownership", description: "Source code, design files, credentials, and handoff responsibilities are agreed clearly." },
      { title: "Scalability", description: "Architecture and data boundaries can be planned for later modules, users, and integrations." },
      { title: "Technical support", description: "Maintenance, monitoring, upgrades, and new feature planning can continue after launch." },
    ],
    industriesImage:
      "/images/services/software-development/custom-software-banner.jpg",
    industriesImageAlt:
      "A software team collaborating around a business system",
    finalCta: {
      heading:
        "Stop adapting your business to software. Build software that adapts to your business.",
      description:
        "Tell us how your operation works today and where the current process creates friction.",
    },
    portfolioSlugs: ["product-interface-concept", "connected-business-systems"],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    category: "software-development",
    seoTitle: "SaaS Product Development Services | CoefficientSoft",
    seoDescription:
      "Design and develop a SaaS product with clear onboarding, core workflows, subscription-ready architecture, and a practical release roadmap.",
    h1: "SaaS Development",
    intro:
      "We transform ambitious ideas into secure, subscription-ready cloud software products designed to serve users, generate revenue, and scale.",
    overviewHeading:
      "Turn your idea into a digital product",
    overview:
      "Whether you are a startup founder launching your first digital product or an established business introducing a subscription-based platform, CoefficientSoft helps you transform your vision into a functional SaaS solution. From MVP development to subscription management and scalable architecture, we build SaaS platforms designed around your customers and business model.",
    solutionsHeading:
      "Our SaaS development services",
    solutions: [
      { title: "MVP Development", description: "Launch and validate your product idea with a focused first release." },
      { title: "End-to-End SaaS Development", description: "Build complete cloud-based products from interface to infrastructure." },
      { title: "Multi-Tenant Architecture", description: "Serve multiple organizations securely with clear data isolation." },
      { title: "Subscription & Billing", description: "Manage plans, recurring payments, and account lifecycle workflows." },
      { title: "SaaS Admin Dashboards", description: "Manage users, subscriptions, analytics, and operational actions." },
      { title: "SaaS Security", description: "Protect customer accounts, sensitive data, and system access." },
      { title: "SaaS Modernization", description: "Upgrade and improve existing products without unnecessary disruption." },
      { title: "Third-Party Integrations", description: "Connect essential payment, CRM, communication, and cloud tools." },
      { title: "Cloud Deployment", description: "Deploy products for reliable access, monitoring, and future growth." },
    ],
    benefits: [
      "Authentication",
      "Onboarding",
      "User management",
      "Billing",
      "Analytics",
    ],
    benefitsEyebrow:
      "SAAS PRODUCT FEATURES",
    benefitsHeading:
      "The core features behind a useful SaaS product",
    technologies: ["Next.js", "React", "Node.js", "Databases", "Cloud infrastructure"],
    process: [
      { title: "Idea & validation", description: "Understand the target audience, market, and product requirements." },
      { title: "MVP development", description: "Build essential features to test your product with real users." },
      { title: "Product launch", description: "Introduce onboarding, subscriptions, and production deployment." },
      { title: "Growth & scaling", description: "Improve performance, add features, and support growing demand." },
    ],
    industries: ["Startups", "B2B services", "Vertical software"],
    faqs: [
      { question: "What is SaaS development?", answer: "SaaS development creates a subscription-based cloud application that serves multiple customers through a shared or isolated infrastructure." },
      { question: "How much does it cost to build a SaaS product?", answer: "Cost depends on the MVP scope, architecture, integrations, billing, security, and deployment requirements. We agree the scope before estimating." },
      { question: "Can you develop an MVP for my startup?", answer: "Yes. We can define and build a focused MVP around the highest-priority customer problem and release boundary." },
      { question: "Can you integrate recurring subscription payments?", answer: "Selected payment providers can be integrated for recurring plans, subject to market, account, and compliance requirements." },
      { question: "What is multi-tenant SaaS architecture?", answer: "Multi-tenancy allows multiple organizations to use one application while keeping their data and access appropriately isolated." },
      { question: "Can my SaaS product scale as users increase?", answer: "A scalable architecture can address data, application, infrastructure, and monitoring needs as the user base grows." },
      { question: "Can you improve an existing SaaS platform?", answer: "Yes. We can review the existing product and plan staged improvements, modernization, or selected rebuilds." },
      { question: "Will I own the intellectual property and source code?", answer: "Ownership and handoff responsibilities are agreed before the project begins, including source code, design files, and account access." },
    ],
    relatedSlugs: ["custom-software-development", "api-integrations", "cross-platform-app-development"],
    icon: AppWindow,
    heroImage:
      "/images/services/software-development/saas-development-banner.jpg",
    heroImageAlt:
      "A SaaS product team collaborating around a laptop",
    heroLayout: "full",
    heroPrimaryCta: {
      label: "Build Your SaaS Product",
      href: "#service-enquiry",
    },
    heroSecondaryCta: {
      label: "Discuss Your Idea",
      href: "#service-enquiry",
    },
    architectureDiagram: {
      organizations: ["Organization A", "Organization B", "Organization C"],
      platformTitle: "Your SaaS Platform",
      platformDescription:
        "Shared application infrastructure with secure tenant separation",
      nodes: [
        "Authentication",
        "Subscriptions",
        "Data Isolation",
        "Analytics",
        "Notifications",
        "Admin Panel",
      ],
    },
    businessModels: [
      { title: "Subscription-based SaaS", description: "Monthly and annual subscription plans." },
      { title: "Freemium SaaS", description: "Free access with premium feature upgrades." },
      { title: "Usage-based SaaS", description: "Pricing based on customer usage." },
      { title: "Enterprise SaaS", description: "Organization-specific plans and access." },
    ],
    detailCards: [
      { title: "SaaS products we build", description: "CRM platforms, HR SaaS, education platforms, marketing tools, and business management systems." },
      { title: "Payment integrations", description: "Stripe, PayPal, and Razorpay may be considered depending on market and account requirements." },
      { title: "Security & scalability", description: "Data isolation, authorization, backups, monitoring, and performance planning." },
      { title: "Post-launch support", description: "Feature enhancements, monitoring, maintenance, and a practical improvement roadmap." },
    ],
    finalCta: {
      heading: "Have a SaaS idea? Let's turn it into a real product.",
      description:
        "Share the customer problem, the first workflow, and the outcome you want your SaaS product to support.",
    },
    portfolioSlugs: ["product-interface-concept"],
  },
  {
    slug: "api-integrations",
    name: "API Integrations",
    category: "software-development",
    seoTitle: "API Integration Services | CoefficientSoft",
    seoDescription:
      "Connect websites, applications, and business systems through reliable API integrations with clear data boundaries and practical error handling.",
    h1: "API Integrations",
    intro:
      "We build secure APIs and seamless integrations that connect your applications, platforms, data, and business tools into one connected ecosystem.",
    overviewHeading:
      "Make your systems work together",
    overview:
      "Modern businesses rely on multiple applications, payment platforms, customer management tools, and databases. When these systems operate independently, they create unnecessary manual work and fragmented data. CoefficientSoft develops custom APIs and third-party integrations that enable applications to communicate securely, exchange information, and automate business workflows.",
    solutionsHeading:
      "Our API development services",
    solutions: [
      { title: "REST API Development", description: "Reliable APIs for web and mobile applications." },
      { title: "GraphQL Development", description: "Flexible and efficient data access." },
      { title: "Third-Party API Integration", description: "Connect external platforms and tools." },
      { title: "Payment Gateway Integration", description: "Enable secure online transactions." },
      { title: "Data Synchronization", description: "Keep information consistent across systems." },
      { title: "Webhook Integration", description: "Enable event-driven communication." },
      { title: "API Authentication", description: "Secure access using appropriate authentication." },
      { title: "Workflow Automation", description: "Connect and automate business processes." },
      { title: "API Documentation", description: "Clear documentation for developers." },
    ],
    benefits: [
      "REST",
      "GraphQL",
      "JSON",
      "Webhooks",
      "OAuth",
    ],
    benefitsEyebrow:
      "API TECHNOLOGIES",
    benefitsHeading:
      "The protocols and formats behind connected systems",
    technologies: ["REST", "GraphQL", "JSON", "Webhooks", "OAuth"],
    process: [
      { title: "Requirement analysis", description: "Identify systems, data, ownership, and required actions." },
      { title: "Documentation", description: "Define authentication, payloads, errors, and synchronization rules." },
      { title: "Development", description: "Build the connection with validation and reviewable logging." },
      { title: "Testing", description: "Test normal, failure, and recovery scenarios." },
      { title: "Deployment", description: "Release the integration and prepare monitoring and handoff." },
    ],
    industries: ["E-commerce", "Operations", "Professional services"],
    faqs: [
      { question: "What is API development?", answer: "API development creates a documented interface that allows applications to exchange data and actions securely." },
      { question: "What is third-party API integration?", answer: "It connects your application with an external platform or service through its supported API." },
      { question: "Can you integrate APIs into my existing website?", answer: "Yes. Existing systems can be reviewed and connected through an appropriate API, webhook, or integration workflow." },
      { question: "Can you develop a custom REST API?", answer: "Yes. A custom REST API can be planned around the required resources, authentication, validation, and documentation." },
      { question: "Can you integrate international payment gateways?", answer: "Selected international payment gateways can be considered based on market, account, and compliance requirements." },
      { question: "How do you ensure API security?", answer: "Security planning can include authentication, authorization, validation, encryption, rate limiting, and monitoring." },
      { question: "Can you connect my CRM with my website?", answer: "Yes. CRM connections can be planned for lead capture, customer records, follow-up, and agreed workflow actions." },
      { question: "Do you provide API documentation and maintenance?", answer: "Documentation and ongoing maintenance can be included for API updates, troubleshooting, monitoring, and supported changes." },
    ],
    relatedSlugs: ["custom-software-development", "saas-development", "ecommerce-development"],
    icon: PlugZap,
    heroImage:
      "/images/services/software-development/api-integrations-banner.jpg",
    heroImageAlt:
      "A server room representing connected application infrastructure",
    heroLayout: "full",
    heroPrimaryCta: {
      label: "Discuss Your Integration",
      href: "#service-enquiry",
    },
    integrationGroups: [
      {
        title: "Payment Gateways",
        items: [
          { name: "Stripe", asset: "/icons/brands/stripe.svg" },
          { name: "PayPal", asset: "/icons/brands/paypal.svg" },
          { name: "Razorpay", asset: "/icons/brands/razorpay.svg" },
        ],
      },
      {
        title: "Communication & Messaging",
        items: [
          { name: "WhatsApp", asset: "/icons/brands/whatsapp.svg" },
          { name: "Twilio", asset: "/icons/brands/twilio.svg" },
          { name: "SendGrid", asset: "/icons/brands/sendgrid.svg" },
        ],
      },
      {
        title: "E-commerce & CRM",
        items: [
          { name: "Shopify", asset: "/icons/brands/shopify.svg" },
          { name: "WooCommerce", asset: "/icons/brands/woocommerce.svg" },
          { name: "HubSpot", asset: "/icons/brands/hubspot.svg" },
          { name: "Salesforce", asset: "/icons/brands/salesforce.svg" },
        ],
      },
      {
        title: "Google & Cloud Services",
        items: [
          { name: "Google Maps", asset: "/icons/brands/googlemaps.svg" },
          { name: "Google Analytics", asset: "/icons/brands/googleanalytics.svg" },
          { name: "Firebase", asset: "/icons/brands/firebase.svg" },
          { name: "AWS", asset: "/icons/brands/amazonaws.svg" },
        ],
      },
    ],
    connectedDiagram: {
      title: "One connected ecosystem",
      description:
        "A central integration layer connects your applications, data, and business tools.",
      nodes: [
        "Website",
        "Mobile App",
        "CRM",
        "Payments",
        "E-commerce",
        "Analytics",
      ],
    },
    integrationUseCases: [
      { industry: "E-commerce", example: "Automatically synchronize products, inventory, and orders." },
      { industry: "Healthcare", example: "Connect appointment systems and notification services." },
      { industry: "Education", example: "Connect student portals, payments, and learning platforms." },
      { industry: "Real estate", example: "Send website enquiries directly to a CRM." },
      { industry: "SaaS platforms", example: "Automate subscriptions, billing, and onboarding." },
      { industry: "Marketing", example: "Connect lead forms, email campaigns, and analytics." },
    ],
    detailCards: [
      { title: "API security", description: "JWT, authorization, validation, encryption, and rate limiting." },
      { title: "API performance", description: "Caching, error handling, monitoring, and optimization." },
      { title: "Existing system integration", description: "Connect legacy applications with modern platforms." },
      { title: "Maintenance & support", description: "API updates, troubleshooting, monitoring, and supported changes." },
    ],
    finalCta: {
      heading:
        "Your applications shouldn't work in isolation. Let's connect them.",
      description:
        "Share the systems you need to connect and the workflow you want to automate.",
    },
    portfolioSlugs: ["connected-business-systems"],
  },
];
