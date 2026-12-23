export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceProcessStep = {
  step: string;
  title: string;
  desc: string;
};

export type ServicePageDef = {
  slug: string;
  name: string;
  shortDesc: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  paragraphs: string[];
  capabilities: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
  techStack: string[];
  relatedProjectSlugs: string[];
};

export const SERVICE_PAGES: ServicePageDef[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    shortDesc: "Bespoke SaaS, internal portals & scalable cloud platforms",
    seoTitle: "Custom Software Development Company in Pakistan",
    seoDescription:
      "Time Global Tech is a custom software development company building scalable SaaS products, B2B portals, and enterprise systems worldwide.",
    keywords: [
      "custom software development company",
      "bespoke software engineering",
      "SaaS application development",
      "enterprise software engineering",
    ],
    eyebrow: "Custom Software Engineering · Global Delivery",
    h1: "Custom Software Development Built for Operational Scale",
    intro:
      "Off-the-shelf tools force your teams into rigid workarounds. As a custom software development company in Pakistan, Time Global Tech engineers bespoke SaaS platforms and internal systems tailored to your exact workflows, security rules, and growth roadmap.",
    heroImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1400",
    heroImageAlt: "Custom software architecture and full-stack engineering workspace",
    paragraphs: [
      "Since 2013, our dedicated engineering squads have architected and shipped custom software platforms for startups, mid-market operators, and global enterprises across North America, Europe, the Middle East, and Asia.",
      "Every engagement begins with a focused discovery and system architecture phase so your database schema, third-party integrations, and security boundaries are proven before production code is written. We use automated CI/CD pipelines and modular component libraries to cut repetitive development work and keep releases predictable.",
      "Whether you are replacing brittle legacy spreadsheets, launching a multi-tenant SaaS product, or modernizing a mission-critical operational portal, our senior engineers own delivery end to end — from UI/UX and API design to cloud deployment and post-launch SLA support.",
    ],
    capabilities: [
      "Multi-tenant SaaS & B2B platform engineering",
      "Legacy system modernization & zero-downtime migration",
      "Role-based access control (RBAC) & encrypted document vaults",
      "Automated reporting, Stripe billing & third-party API orchestration",
    ],
    process: [
      { step: "01", title: "Discovery & Architecture", desc: "Map workflows, user roles, data models, and integration boundaries in 2–5 days." },
      { step: "02", title: "UI/UX & Prototype", desc: "Validate screens and user flows before full-scale engineering begins." },
      { step: "03", title: "Agile Sprint Delivery", desc: "Weekly live staging builds with automated tests and CI/CD pipelines." },
      { step: "04", title: "Launch & SLA Support", desc: "Zero-downtime production release, monitoring, and ongoing optimization." },
    ],
    faqs: [
      {
        question: "How long does custom software development take?",
        answer: "Most focused MVPs and internal platforms launch in 4–12 weeks depending on integrations and scope, with weekly staging demos from Week 1.",
      },
      {
        question: "Do we get 100% ownership of the source code?",
        answer: "Yes. Every custom software engagement includes full IP and GitHub source code ownership under NDA.",
      },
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
    shortDesc: "High-speed React, Next.js & Laravel web portals",
    seoTitle: "Web Development Company & Full-Stack Agency",
    seoDescription:
      "Fast, SEO-ready web applications, customer portals, and eCommerce platforms engineered in React, Next.js, Node.js, and Laravel by Time Global Tech.",
    keywords: [
      "full-stack web development company",
      "web application development agency",
      "React and Next.js development agency",
      "custom eCommerce web portal",
    ],
    eyebrow: "Full-Stack Web Engineering",
    h1: "Fast, Search-Ready Web Applications & Digital Portals",
    intro:
      "We design and engineer production web applications that load fast, rank cleanly in Google Search, and convert visitors into customers and qualified B2B leads.",
    heroImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1400",
    heroImageAlt: "Modern full-stack web application analytics and responsive UI",
    paragraphs: [
      "Time Global Tech builds full-stack web platforms ranging from nationwide automotive marketplaces and provincial sports association portals to custom eCommerce configurators and investor hubs.",
      "Our frontend architecture prioritizes Core Web Vitals (LCP, INP, CLS), clean semantic HTML, prerendered SEO metadata, accessible UI patterns, and responsive mobile-first layouts so your platform performs equally well on desktop and mobile networks.",
      "On the backend, we engineer resilient REST and GraphQL APIs, Single Sign-On (SSO) authentication, Stripe and local payment gateway integrations, and scalable database schemas built to handle traffic spikes without downtime.",
    ],
    capabilities: [
      "Enterprise customer, dealer & member web portals",
      "Custom eCommerce storefronts & interactive HTML5 configurators",
      "SEO-ready prerendered & SSR web architectures",
      "High-throughput search, filtering & analytics dashboards",
    ],
    process: [
      { step: "01", title: "UX & SEO Blueprint", desc: "Information architecture, URL structure, and Core Web Vitals targets." },
      { step: "02", title: "Frontend & API Build", desc: "Responsive React/Next.js UI paired with secure Node.js or Laravel APIs." },
      { step: "03", title: "Speed & Security QA", desc: "Cross-device mobile testing, OWASP checks, and Lighthouse optimization." },
      { step: "04", title: "Deploy & Search Indexing", desc: "Clean sitemap, schema markup, and production analytics setup." },
    ],
    faqs: [
      {
        question: "Do you build SEO-friendly web applications?",
        answer: "Yes. We build with prerendering/SSR, clean canonical URLs, structured JSON-LD schema, and Core Web Vitals optimization so search engines index every page cleanly.",
      },
      {
        question: "Can you modernize an existing slow website or portal?",
        answer: "Yes. We refactor legacy PHP, Angular, or monolithic web portals into fast, modular architectures without losing existing URLs or SEO equity.",
      },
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
    shortDesc: "Flutter, React Native & native iOS / Android apps",
    seoTitle: "Mobile App Development Company (Flutter & React Native)",
    seoDescription:
      "Cross-platform and native iOS & Android mobile app development in Flutter, React Native, Swift, and Kotlin. Built for real-time GPS, offline sync, and scale.",
    keywords: [
      "mobile app development company",
      "Flutter and React Native app development",
      "iOS and Android app developers Pakistan",
      "fleet dispatch mobile app",
    ],
    eyebrow: "iOS, Android & Cross-Platform Apps",
    h1: "Mobile App Development for iOS & Android",
    intro:
      "From real-time fleet dispatch apps to consumer marketplaces and field operations tools, we build mobile applications that feel native and stay reliable in real-world network conditions.",
    heroImage:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1400",
    heroImageAlt: "Mobile app interface design and cross-platform iOS and Android development",
    paragraphs: [
      "We help product teams choose the right mobile stack — Flutter, React Native, or native Swift and Kotlin — based on hardware needs, offline requirements, and long-term maintenance budgets.",
      "Our mobile engineers build real-time WebSocket telemetry, GPS routing and geofencing, push notifications, biometric authentication, and seamless synchronization with your cloud APIs and ERP systems.",
      "Every release goes through automated QA, device-level performance profiling, and App Store / Google Play compliance review so your app launches smoothly and stays stable across OS updates.",
    ],
    capabilities: [
      "React Native & Flutter cross-platform iOS/Android apps",
      "Real-time GPS tracking, dispatch & WebSocket telemetry",
      "Offline-first field data capture & background sync",
      "App Store & Google Play deployment and crash monitoring",
    ],
    process: [
      { step: "01", title: "Platform & UX Strategy", desc: "Choose Flutter, React Native, or native based on your product roadmap." },
      { step: "02", title: "Interactive Prototypes", desc: "Touch-first mobile flows tested on real iOS and Android viewports." },
      { step: "03", title: "App & Cloud Backend", desc: "Offline sync, push notifications, payments, and real-time APIs." },
      { step: "04", title: "Store Launch & Telemetry", desc: "App Store & Play Store submission plus live performance tracking." },
    ],
    faqs: [
      {
        question: "Should we choose Flutter or React Native for our app?",
        answer: "If your team already uses React/TypeScript on the web, React Native shares skills and logic cleanly. For heavy custom animations or unified pixel control, Flutter is often ideal.",
      },
      {
        question: "Do you handle App Store and Google Play publishing?",
        answer: "Yes. We manage store builds, signing, metadata compliance, and release rollouts end to end.",
      },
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
    shortDesc: "Private LLM assistants, RAG & workflow automation",
    seoTitle: "AI Solutions & Business Automation Services",
    seoDescription:
      "Practical AI integration, private LLM assistants, computer vision pipelines, and workflow automation built for measurable ROI by Time Global Tech.",
    keywords: [
      "AI solutions for business",
      "enterprise AI automation company",
      "custom LLM and RAG development",
      "business workflow automation Pakistan",
    ],
    eyebrow: "Applied AI & Workflow Automation",
    h1: "AI Solutions & Enterprise Workflow Automation",
    intro:
      "We cut through AI hype to build practical machine learning, LLM, and workflow automation systems that eliminate manual bottlenecks and integrate cleanly with your existing software.",
    heroImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1400",
    heroImageAlt: "Applied AI automation and enterprise machine learning architecture",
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
    process: [
      { step: "01", title: "ROI & Data Audit", desc: "Identify high-leverage manual workflows and verify data readiness." },
      { step: "02", title: "Private AI Prototype", desc: "Build a secure RAG or automation pilot with accuracy benchmarks." },
      { step: "03", title: "Production Integration", desc: "Connect into your CRM, ERP, Slack, or customer portal with guardrails." },
      { step: "04", title: "Evaluation & Monitoring", desc: "Track accuracy, latency, and cost per task in live production." },
    ],
    faqs: [
      {
        question: "Will our company data be used to train public AI models?",
        answer: "No. We deploy private enterprise APIs and isolated vector stores with role-based access so your proprietary data never trains public models.",
      },
      {
        question: "How fast can an AI automation pilot go live?",
        answer: "Focused AI assistants and document automation pipelines typically reach staging in 2–4 weeks.",
      },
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
    shortDesc: "Multi-hub ERP, supply chain & industrial operations",
    seoTitle: "ERP & Enterprise Software Development Services",
    seoDescription:
      "Custom ERP architecture, supply chain batch tracking, and enterprise operational platforms built for manufacturing, agriculture, rail, and logistics.",
    keywords: [
      "custom ERP development company",
      "enterprise software development",
      "supply chain batch tracking ERP",
      "industrial IoT operations portal",
    ],
    eyebrow: "Enterprise Systems & Supply Chain",
    h1: "ERP & Connected Enterprise Platform Engineering",
    intro:
      "Unify fragmented facilities, inventory, procurement, and financial reporting inside a single custom ERP architecture engineered around your exact operations.",
    heroImage:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1400",
    heroImageAlt: "Enterprise ERP operations, industrial telemetry, and supply chain control",
    paragraphs: [
      "Many ERP rollouts fail because off-the-shelf software is forced onto unmapped operational workflows. At Time Global Tech, we map your ground-level processes first and engineer ERP modules that match how your teams actually operate.",
      "We have architected multi-hub agricultural supply chains, predictive rail fleet maintenance cockpits, commercial real estate analytics engines, and multi-tier Bill of Materials (BOM) cost management systems.",
      "Our enterprise platforms connect seamlessly with existing accounting software, barcode/RFID hardware, IoT sensors, and executive BI dashboards for real-time visibility across every location.",
    ],
    capabilities: [
      "Multi-hub supply chain & batch-tracing ERP blueprints",
      "Product Cost Management (PCM) & BOM analytics engines",
      "Predictive fleet maintenance & industrial IoT dashboards",
      "Automated procurement, invoicing & audit-ready reporting",
    ],
    process: [
      { step: "01", title: "On-Ground Process Mapping", desc: "Audit every department and facility before specifying ERP modules." },
      { step: "02", title: "Data & Batch Architecture", desc: "Unified schema for inventory, procurement, costing, and permissions." },
      { step: "03", title: "Modular Rollout", desc: "Deploy hub by hub with zero operational disruption." },
      { step: "04", title: "BI & Hardware Sync", desc: "Connect RFID, IoT sensors, and live executive dashboards." },
    ],
    faqs: [
      {
        question: "Why build a custom ERP instead of buying off-the-shelf software?",
        answer: "When you operate multi-hub workflows or custom costing rules, off-the-shelf licenses require expensive workarounds. A tailored ERP fits your exact process with zero per-seat bloat.",
      },
      {
        question: "Can you integrate with our existing accounting or warehouse tools?",
        answer: "Yes. We build bi-directional APIs and data sync pipelines with existing ERPs, accounting ledgers, and hardware scanners.",
      },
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
    shortDesc: "MVP governance audits, cloud FinOps & roadmaps",
    seoTitle: "IT Consulting & Technical Architecture Services",
    seoDescription:
      "Executive IT consulting, MVP governance audits, cloud FinOps, and digital transformation roadmaps from Time Global Tech for startups and enterprises worldwide.",
    keywords: [
      "IT consulting company Pakistan",
      "MVP technical governance audit",
      "cloud architecture consulting",
      "digital transformation roadmap",
    ],
    eyebrow: "Technical Strategy & Governance",
    h1: "IT Consulting, Architecture Audits & Digital Transformation",
    intro:
      "Make high-stakes technology decisions with clarity. Our principal architects advise founders and enterprise leaders on technical roadmaps, vendor audits, and cloud modernization.",
    heroImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1400",
    heroImageAlt: "Executive IT consulting and technical architecture strategy session",
    paragraphs: [
      "Whether you are auditing an active MVP sprint, preparing a technical feasibility dossier for investors, or planning a zero-downtime cloud migration, Time Global Tech provides unbiased, senior-level technical oversight.",
      "We bridge executive governance and hands-on engineering — delivering actionable system blueprints, security and compliance reviews, software procurement specifications, and cost-optimized cloud architectures.",
      "Our consulting engagements are structured to give leadership full milestone transparency so engineering budgets produce verifiable business outcomes.",
    ],
    capabilities: [
      "MVP technical governance & vendor sprint auditing",
      "Enterprise digital transformation & ERP feasibility blueprints",
      "Cloud architecture reviews, DevOps CI/CD & FinOps audits",
      "Security, data privacy & IP compliance architecture",
    ],
    process: [
      { step: "01", title: "Code & Infra Audit", desc: "Review codebase, cloud spend, security posture, and vendor velocity." },
      { step: "02", title: "Risk & Gap Report", desc: "Clear executive findings prioritized by business impact." },
      { step: "03", title: "Actionable Roadmap", desc: "Architecture blueprint, milestone plan, and cost-optimization targets." },
      { step: "04", title: "Executive Oversight", desc: "Ongoing advisory or hands-on engineering execution support." },
    ],
    faqs: [
      {
        question: "Can you audit an MVP built by another vendor?",
        answer: "Yes. We conduct independent code, architecture, security, and sprint-progress audits so founders and boards have full transparency.",
      },
      {
        question: "Do you help reduce AWS or cloud infrastructure bills?",
        answer: "Yes. Our cloud FinOps reviews identify over-provisioned compute, caching gaps, and database bottlenecks to cut waste without sacrificing reliability.",
      },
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
