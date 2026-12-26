import { Layers3, Smartphone, TabletSmartphone } from "lucide-react";
import type { ServiceConfig } from "./types";

export const mobileAppDevelopmentServices: ServiceConfig[] = [
  {
    slug: "android-app-development",
    name: "Android App Development",
    category: "mobile-app-development",
    seoTitle: "Android App Development Services | CoefficientSoft",
    seoDescription:
      "Plan and build Android applications with practical user journeys, responsive interfaces, device-aware behavior, and a maintainable release approach.",
    h1: "Android App Development",
    intro:
      "A focused Android application designed for real tasks, varied devices, and useful everyday interaction.",
    overview:
      "We clarify the essential journeys, interface expectations, and device constraints before building an Android experience that can be tested and maintained.",
    solutions: [
      { title: "Native Android interface", description: "Create an experience aligned with Android interaction patterns and the product needs." },
      { title: "Device-aware behavior", description: "Consider screen sizes, permissions, connectivity, and relevant device capabilities." },
      { title: "Backend connection", description: "Connect selected APIs, accounts, notifications, or data services when required." },
    ],
    benefits: [
      "A focused Android experience",
      "Clearer journeys on varied devices",
      "A maintainable application structure",
      "A practical path to testing and release",
    ],
    technologies: ["Kotlin", "Android SDK", "Jetpack Compose", "REST APIs"],
    process: [
      { title: "Define", description: "Clarify users, journeys, device scope, and integrations." },
      { title: "Prototype", description: "Validate essential screens and interaction assumptions." },
      { title: "Build", description: "Implement and test the Android application." },
      { title: "Release", description: "Prepare store assets, checks, deployment, and handoff." },
    ],
    industries: ["Consumer services", "Field teams", "Startups"],
    faqs: [
      { question: "Should we build a native Android app?", answer: "Native Android may suit device-specific needs and platform behavior. Cross-platform development can be a better fit when shared delivery is more important." },
      { question: "Can the app connect to our backend?", answer: "Yes. The required API, authentication, data, and offline behavior can be planned as part of the application scope." },
      { question: "Do you handle Play Store release?", answer: "We can prepare the technical build and release checklist, with store account and submission responsibilities agreed in advance." },
    ],
    relatedSlugs: ["cross-platform-app-development", "ios-app-development", "saas-development"],
    icon: Smartphone,
    brandAsset: "/icons/brands/android.svg",
    heroImage:
      "/images/services/mobile-development/android-app-development.jpg",
    heroImageAlt:
      "A person using an Android mobile app on a smartphone",
    heroLayout: "full",
    portfolioSlugs: ["mobile-product-concept"],
  },
  {
    slug: "ios-app-development",
    name: "iOS App Development",
    category: "mobile-app-development",
    seoTitle: "iOS App Development Services | CoefficientSoft",
    seoDescription:
      "Plan and build iOS applications with clear user journeys, native interface behavior, device-aware features, and a maintainable release plan.",
    h1: "iOS App Development",
    intro:
      "A focused iOS application designed around clear user journeys and platform expectations.",
    overview:
      "We define the essential screens, device behavior, and integrations, then build and test an iOS experience with a practical path to App Store release.",
    solutions: [
      { title: "Native iOS interface", description: "Create an experience aligned with iOS interaction patterns and product goals." },
      { title: "Device feature use", description: "Plan relevant camera, location, notifications, or other capabilities carefully." },
      { title: "Backend connection", description: "Connect selected APIs, accounts, data, and notification services." },
    ],
    benefits: [
      "A focused iOS experience",
      "Clearer platform-native interaction",
      "A maintainable application structure",
      "A practical testing and release path",
    ],
    technologies: ["Swift", "SwiftUI", "iOS SDK", "REST APIs"],
    process: [
      { title: "Define", description: "Clarify users, journeys, device scope, and integrations." },
      { title: "Prototype", description: "Validate essential screens and interaction assumptions." },
      { title: "Build", description: "Implement and test the iOS application." },
      { title: "Release", description: "Prepare store assets, checks, deployment, and handoff." },
    ],
    industries: ["Consumer services", "Healthcare workflows", "Startups"],
    faqs: [
      { question: "Should we build a native iOS app?", answer: "Native iOS may suit platform-specific behavior and device capabilities. Cross-platform delivery can be preferable when the same product needs to reach both platforms." },
      { question: "Can you connect the app to existing services?", answer: "Yes. Required APIs, authentication, data behavior, and notification flows can be planned as part of the scope." },
      { question: "Do you handle App Store submission?", answer: "We can prepare the technical build and release checklist, with Apple account and submission responsibilities agreed in advance." },
    ],
    relatedSlugs: ["cross-platform-app-development", "android-app-development", "saas-development"],
    icon: TabletSmartphone,
    brandAsset: "/icons/brands/apple.svg",
    heroImage:
      "/images/services/mobile-development/ios-app-development.jpg",
    heroImageAlt:
      "A person using an iOS app on an iPhone",
    heroLayout: "full",
    portfolioSlugs: ["mobile-product-concept"],
  },
  {
    slug: "cross-platform-app-development",
    name: "Cross-Platform App Development",
    category: "mobile-app-development",
    seoTitle: "Cross-Platform App Development | CoefficientSoft",
    seoDescription:
      "Build shared Android and iOS app experiences with a focused cross-platform stack, consistent journeys, and a practical release approach.",
    h1: "Cross-Platform App Development",
    intro:
      "A shared mobile application approach for reaching Android and iOS without duplicating every layer of the product.",
    overview:
      "We assess whether shared delivery fits your requirements, then plan and build a consistent application with platform-aware behavior, testing, and release considerations.",
    solutions: [
      { title: "Shared application code", description: "Reuse suitable product logic and interface components across platforms." },
      { title: "Platform-aware behavior", description: "Address differences in navigation, permissions, and device expectations." },
      { title: "Connected product services", description: "Integrate selected APIs, accounts, notifications, and data services." },
    ],
    benefits: [
      "A more shared delivery path",
      "Consistent core journeys",
      "A practical way to reach both platforms",
      "A maintainable application structure",
    ],
    technologies: ["React Native", "Expo", "TypeScript", "REST APIs"],
    process: [
      { title: "Assess", description: "Check whether shared delivery suits the required features and constraints." },
      { title: "Prototype", description: "Validate the critical flows on both platform expectations." },
      { title: "Build", description: "Implement shared logic, interfaces, and selected native behavior." },
      { title: "Release", description: "Test both platforms and prepare store release handoffs." },
    ],
    industries: ["Startups", "Consumer services", "Field operations"],
    faqs: [
      { question: "Does cross-platform mean the same UI on every device?", answer: "The core product can be shared while interface details and platform behavior are adapted where the experience requires it." },
      { question: "Can cross-platform apps use device features?", answer: "Selected device features can be supported through established packages or platform-specific modules, subject to the requirement." },
      { question: "Which platform is right for the project?", answer: "We compare native and cross-platform approaches based on features, team capacity, release needs, and maintainability." },
    ],
    relatedSlugs: ["android-app-development", "ios-app-development", "saas-development"],
    icon: Layers3,
    heroImage:
      "/images/services/mobile-development/cross-platform-app-development.jpg",
    heroImageAlt:
      "A mobile app interface displayed across multiple devices",
    heroLayout: "full",
    portfolioSlugs: ["mobile-product-concept"],
  },
];
