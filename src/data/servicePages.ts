export type ServicePageDef = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  paragraphs: string[];
  capabilities: string[];
  techStack: string[];
  relatedProjectSlugs: string[];
};

export const SERVICE_PAGES: ServicePageDef[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    seoTitle: "Custom Software Development Company in Pakistan",
    seoDescription:
      "Time Global Tech builds scalable custom software, SaaS products, and internal operational systems from Karachi for businesses worldwide. Start your project today.",
    eyebrow: "Custom Software Engineering · Karachi & Global",
    h1: "Custom Software Development Built for Operational Scale",
    intro:
      "Off-the-shelf tools force your teams into rigid workarounds. Time Global Tech engineers bespoke software platforms tailored to your exact workflows, security rules, and growth roadmap.",
    paragraphs: [
      "Since 2013, our Karachi-based engineering squads have architected and shipped custom software platforms for startups, mid-market operators, and global enterprises across North America, Europe, the Middle East, and Pakistan.",
      "Every engagement begins with a focused discovery and architecture phase so your data model, integrations, and security boundaries are proven before production code is written. We use automated CI/CD pipelines and modular component libraries to cut repetitive development work and keep releases predictable.",
      "Whether you are replacing brittle legacy spreadsheets, building a multi-tenant SaaS product from scratch, or modernizing a mission-critical operational portal, our senior engineers own delivery end to end — from UX and API design to cloud deployment and post-launch SLA support.",
    ],
    capabilities: [
      "Multi-tenant SaaS & B2B platform engineering",
      "Legacy system modernization & zero-downtime migration",
      "Role-based access control (RBAC) & encrypted document vaults",
      "Automated reporting, billing, and third-party API orchestration",
    ],
    techStack: ["TypeScript", "React", "Node.js", "Python", "PostgreSQL", "MongoDB", "AWS", "Docker"],
    relatedProjectSlugs: [
      "orgpyur-technologies-mvp-governance-audit",
      "colliborate-tax-workspace",
      "pcm-tool-cost-management-portal",
    ],
  },
  {
    slug: "web-development",
    name: "Web Development",
    seoTitle: "Web Development Company in Karachi, Pakistan",
    seoDescription:
      "High-performance web applications, customer portals, and eCommerce platforms engineered with React, Next.js, Node.js, and Laravel. Explore our web development services.",
    eyebrow: "Full-Stack Web Engineering",
    h1: "Fast, Search-Ready Web Applications & Digital Portals",
    intro:
      "We design and engineer production web applications that load fast, rank cleanly in search engines, and convert visitors into customers and qualified leads.",
    paragraphs: [
      "Time Global Tech builds full-stack web platforms ranging from high-traffic automotive marketplaces and national association portals to custom eCommerce configurators and investor hubs.",
      "Our frontend architecture prioritizes Core Web Vitals, clean semantic HTML, accessible UI patterns, and responsive mobile-first layouts so your platform performs equally well on desktop and mobile networks.",
      "On the backend, we engineer resilient REST and GraphQL APIs, secure authentication flows, Stripe and payment gateway integrations, and scalable database schemas built to handle traffic spikes without downtime.",
    ],
    capabilities: [
      "Enterprise customer & member web portals",
      "Custom eCommerce storefronts & interactive product configurators",
      "SEO-ready prerendered & SSR web architectures",
      "High-throughput search, filtering, and analytics dashboards",
    ],
    techStack: ["React", "TypeScript", "Next.js", "Node.js", "PHP / Laravel", "PostgreSQL", "Tailwind CSS"],
    relatedProjectSlugs: [
      "toyotasure-used-car-portal",
      "ontario-tennis-association",
      "apta-enterprise-architecture",
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    seoTitle: "Mobile App Development Company (Flutter & React Native)",
    seoDescription:
      "Cross-platform and native iOS & Android mobile app development in Flutter, React Native, Swift, and Kotlin. Built for reliability, offline sync, and scale.",
    eyebrow: "iOS, Android & Cross-Platform Apps",
    h1: "Mobile App Development for iOS & Android",
    intro:
      "From real-time fleet dispatch apps to consumer marketplaces and field operations tools, we build mobile applications that feel native and stay reliable in the real world.",
    paragraphs: [
      "We help product teams choose the right mobile stack — Flutter, React Native, or native Swift and Kotlin — based on hardware needs, offline requirements, and long-term maintenance budgets.",
      "Our mobile engineers handle real-time WebSocket telemetry, GPS routing and geofencing, push notifications, biometric authentication, and seamless synchronization with your cloud APIs and ERP systems.",
      "Every release goes through automated QA, device-level performance profiling, and App Store / Google Play compliance review so your app launches smoothly and stays stable across OS updates.",
    ],
    capabilities: [
      "React Native & Flutter cross-platform iOS/Android apps",
      "Real-time GPS tracking, dispatch & WebSocket telemetry",
      "Offline-first field data capture & background sync",
      "App Store & Google Play deployment and telemetry monitoring",
    ],
    techStack: ["React Native", "Flutter", "Swift", "Kotlin", "WebSockets", "Google Maps API", "Firebase"],
    relatedProjectSlugs: [
      "qtt-canada-fleet-dispatch",
      "toyotasure-used-car-portal",
      "tampa-property-choice",
    ],
  },
  {
    slug: "ai-solutions",
    name: "AI Solutions & Automation",
    seoTitle: "AI Solutions & Business Automation Services",
    seoDescription:
      "Practical AI integration, LLM assistants, computer vision pipelines, and workflow automation built for measurable ROI. Talk to Time Global Tech in Karachi.",
    eyebrow: "Applied AI & Workflow Automation",
    h1: "AI Solutions & Enterprise Workflow Automation",
    intro:
      "We cut through AI hype to build practical machine learning, LLM, and automation systems that eliminate manual bottlenecks and integrate cleanly with your existing software.",
    paragraphs: [
      "Time Global Tech designs production AI workflows including document extraction, intelligent customer support assistants, predictive maintenance models, and computer vision inspection pipelines.",
      "Security and data governance come first: we architect private retrieval-augmented generation (RAG) pipelines, strict access controls, and human-in-the-loop review flows so sensitive business data stays protected.",
      "Every AI deployment is tied to measurable operational metrics — faster turnaround times, lower error rates, and reduced manual reconciliation across your teams.",
    ],
    capabilities: [
      "Custom LLM assistants & private RAG knowledge bases",
      "Automated document parsing & CRM/ERP workflow orchestration",
      "Predictive maintenance & IoT sensor anomaly detection",
      "Computer vision prototyping & robotics feasibility engineering",
    ],
    techStack: ["Python", "OpenAI / Groq LLMs", "FastAPI", "OpenCV", "LangChain", "PostgreSQL pgvector"],
    relatedProjectSlugs: [
      "orgpyur-technologies-mvp-governance-audit",
      "alstom-railops-fleet-operations",
      "culinabot-robotics",
    ],
  },
  {
    slug: "erp-and-enterprise-platforms",
    name: "ERP & Enterprise Platforms",
    seoTitle: "ERP & Enterprise Software Development Services",
    seoDescription:
      "Custom ERP architecture, supply chain batch tracking, and enterprise operational platforms built for manufacturing, agriculture, rail, and logistics.",
    eyebrow: "Enterprise Systems & Supply Chain",
    h1: "ERP & Connected Enterprise Platform Engineering",
    intro:
      "Unify fragmented facilities, inventory, procurement, and financial reporting inside a single custom ERP architecture engineered around your operations.",
    paragraphs: [
      "Many ERP rollouts fail because off-the-shelf software is forced onto unmapped operational workflows. At Time Global Tech, we map your ground-level processes first and engineer ERP modules that match how your teams actually operate.",
      "We have architected multi-hub agricultural supply chains, predictive rail fleet maintenance cockpits, commercial real estate analytics engines, and multi-tier Bill of Materials (BOM) cost management systems.",
      "Our enterprise platforms connect seamlessly with existing accounting software, barcode/RFID hardware, IoT sensors, and executive BI dashboards for real-time visibility across every location.",
    ],
    capabilities: [
      "Multi-hub supply chain & batch-tracing ERP blueprints",
      "Product Cost Management (PCM) & BOM analytics engines",
      "Predictive fleet maintenance & industrial IoT dashboards",
      "Automated procurement, invoicing, and audit-ready reporting",
    ],
    techStack: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Elasticsearch", "Docker", "AWS"],
    relatedProjectSlugs: [
      "mpc-enterprise-erp",
      "alstom-railops-fleet-operations",
      "pcm-tool-cost-management-portal",
    ],
  },
  {
    slug: "it-consulting",
    name: "IT Consulting",
    seoTitle: "IT Consulting & Technical Architecture Services",
    seoDescription:
      "Executive IT consulting, MVP governance audits, cloud FinOps, and digital transformation roadmaps from Time Global Tech. Book a consultation today.",
    eyebrow: "Technical Strategy & Governance",
    h1: "IT Consulting, Architecture Audits & Digital Transformation",
    intro:
      "Make high-stakes technology decisions with clarity. Our principal architects advise founders and enterprise leaders on technical roadmaps, vendor audits, and cloud modernization.",
    paragraphs: [
      "Whether you are auditing an active MVP sprint, preparing a technical feasibility dossier for investors, or planning a zero-downtime cloud migration, Time Global Tech provides unbiased, senior-level technical oversight.",
      "We bridge executive governance and hands-on engineering — delivering actionable system blueprints, security and compliance reviews, software procurement specifications, and cost-optimized cloud architectures.",
      "Our consulting engagements are structured to give leadership full milestone transparency so engineering budgets produce verifiable business outcomes.",
    ],
    capabilities: [
      "MVP technical governance & vendor sprint auditing",
      "Enterprise digital transformation & ERP feasibility blueprints",
      "Cloud architecture reviews, DevOps CI/CD & FinOps audits",
      "Security, data privacy & compliance architecture",
    ],
    techStack: ["Enterprise Architecture", "Cloud FinOps", "AWS / GCP / Azure", "Governance Audits", "Security"],
    relatedProjectSlugs: [
      "orgpyur-technologies-mvp-governance-audit",
      "dairy-farm-automation",
      "apta-enterprise-architecture",
    ],
  },
];

export function getServicePage(slug: string): ServicePageDef | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
