export interface ProductDef {
  slug: string;
  name: string;
  tagline: string;
  category: "Enterprise ERP" | "AI & Governance" | "Logistics & Mobile" | "FinTech & Billing";
  badge: string;
  heroImage: string;
  summary: string;
  description: string;
  metrics: { value: string; label: string }[];
  modules: { title: string; desc: string }[];
  highlights: string[];
  deployment: string;
  techStack: string[];
  relatedCaseStudySlug: string;
}

export const PRODUCTS: ProductDef[] = [
  {
    slug: "timeflow-erp",
    name: "TimeFlow ERP",
    tagline: "Unified inventory, procurement, finance, and multi-branch operations in one custom platform.",
    category: "Enterprise ERP",
    badge: "Flagship ERP",
    heroImage: "/assets/products/timeflow-erp.jpg",
    summary:
      "Replace fragmented spreadsheets and rigid legacy licenses with a modular ERP engineered around your exact approval chains, warehouse workflows, and financial reporting.",
    description:
      "TimeFlow ERP unifies multi-warehouse stock control, automated purchase orders, role-based finance approvals, and executive P&L dashboards into a fast, cloud-native workspace that teams actually enjoy using.",
    metrics: [
      { value: "42%", label: "Faster Close Cycles" },
      { value: "99.9%", label: "Inventory Accuracy" },
      { value: "6–10 wks", label: "Typical Rollout" },
    ],
    modules: [
      {
        title: "Multi-Hub Inventory & Cold Chain",
        desc: "Real-time batch tracking, reorder thresholds, barcode/QR scanning, and inter-branch transfers.",
      },
      {
        title: "Procurement & Vendor Portal",
        desc: "Automated RFQs, 3-way invoice matching, supplier scorecards, and multi-tier approval workflows.",
      },
      {
        title: "Finance & Automated Ledger",
        desc: "Multi-currency invoicing, tax compliance, cost-center tracking, and instant cash-flow forecasting.",
      },
      {
        title: "Executive BI & Audit Trails",
        desc: "Live KPI dashboards with exportable board reports and immutable role-based activity logs.",
      },
    ],
    highlights: [
      "Zero per-seat SaaS license bloat — full source & IP ownership options",
      "Department-by-department phased rollout with zero operational downtime",
      "REST & Webhook APIs for accounting, POS, and shipping carriers",
      "Granular RBAC permissions and encrypted document vaults",
    ],
    deployment: "AWS / Private VPC / On-Premise Docker",
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
    relatedCaseStudySlug: "mpc-enterprise-erp",
  },
  {
    slug: "dataguard-ai",
    name: "DataGuard AI",
    tagline: "Private RAG knowledge engine, AI compliance auditing, and zero-leakage LLM gateway.",
    category: "AI & Governance",
    badge: "Enterprise AI",
    heroImage: "/assets/products/dataguard-ai.jpg",
    summary:
      "Deploy enterprise AI assistants across contracts, SOPs, and engineering docs with document-level access control and zero external model training retention.",
    description:
      "DataGuard AI connects your internal documents, databases, and ticketing tools to private LLM and hybrid vector search pipelines—enforcing strict role permissions, citation grounding, and SOC 2-ready audit trails.",
    metrics: [
      { value: "68%", label: "Faster Doc Triage" },
      { value: "100%", label: "Source-Cited Answers" },
      { value: "0", label: "Public Training Leaks" },
    ],
    modules: [
      {
        title: "Hybrid RAG & Vector Search",
        desc: "Combines semantic embeddings with exact keyword matching so SKU codes, clauses, and policy IDs are never missed.",
      },
      {
        title: "Document-Level ACL Guardrails",
        desc: "Filters retrieved context by each user's authenticated role before any prompt reaches the LLM.",
      },
      {
        title: "Automated Compliance & PII Redaction",
        desc: "Detects and masks sensitive customer identifiers while logging every query for governance audits.",
      },
      {
        title: "Multi-Model Router (Claude / GPT / Local)",
        desc: "Route coding, legal, or support tasks to the best model while tracking token budgets per department.",
      },
    ],
    highlights: [
      "Supports private VPC endpoints and self-hosted open-weights models",
      "Built-in evaluation suite for accuracy and hallucination prevention",
      "Seamless Slack, Teams, and web portal embed widgets",
      "Real-time FinOps token cost and latency monitoring",
    ],
    deployment: "Private Cloud VPC / Dedicated Enterprise Cluster",
    techStack: ["Python", "FastAPI", "LangGraph", "PostgreSQL pgvector", "React", "AWS"],
    relatedCaseStudySlug: "orgpyur-technologies-mvp-governance-audit",
  },
  {
    slug: "dispatchpulse",
    name: "DispatchPulse",
    tagline: "Real-time fleet dispatch, live GPS tracking, and automated field-ops mobile suite.",
    category: "Logistics & Mobile",
    badge: "Live Operations",
    heroImage: "/assets/products/dispatchpulse.jpg",
    summary:
      "Coordinate drivers, field technicians, and regional hubs with sub-second live location updates, automated route assignment, and proof-of-delivery capture.",
    description:
      "DispatchPulse pairs a high-density web dispatch console with offline-capable iOS and Android driver apps—eliminating manual phone check-ins and cutting deadhead miles.",
    metrics: [
      { value: "31%", label: "Less Idle Fleet Time" },
      { value: "<2s", label: "GPS Sync Latency" },
      { value: "iOS + Android", label: "Native Mobile Apps" },
    ],
    modules: [
      {
        title: "Automated Dispatch Engine",
        desc: "Assigns incoming jobs based on proximity, vehicle capacity, SLA windows, and driver shift rules.",
      },
      {
        title: "Live Telemetry & Geofencing",
        desc: "Real-time map tracking via WebSockets with automatic arrival/departure alerts for customers.",
      },
      {
        title: "Offline-First Driver Mobile App",
        desc: "Digital signatures, photo proof-of-delivery, and barcode scans that sync reliably in low-signal zones.",
      },
      {
        title: "Fleet Maintenance & Fuel Logs",
        desc: "Preventive service reminders, incident reporting, and per-route profitability analytics.",
      },
    ],
    highlights: [
      "WebSocket-powered live dispatch board built for high-volume hubs",
      "Customer-facing live tracking links with SMS/WhatsApp notifications",
      "Integrates with Google Maps, Stripe billing, and accounting ERPs",
      "Full shift, overtime, and SLA compliance reporting",
    ],
    deployment: "Cloud-Native Auto-Scaling + App Store / Play Store",
    techStack: ["React Native", "Node.js", "WebSockets", "Google Maps API", "PostgreSQL", "Redis"],
    relatedCaseStudySlug: "qtt-canada-fleet-dispatch",
  },
  {
    slug: "vaultpay-core",
    name: "VaultPay Core",
    tagline: "Multi-tenant B2B billing, encrypted client vaults, and automated tax/payment reconciliation.",
    category: "FinTech & Billing",
    badge: "Zero-Trust FinTech",
    heroImage: "/assets/products/vaultpay-core.jpg",
    summary:
      "Power recurring SaaS subscriptions, marketplace payouts, and encrypted financial document exchange with cryptographic audit trails.",
    description:
      "VaultPay Core gives FinTech, advisory, and B2B SaaS operators a turnkey foundation for Stripe/ACH orchestration, multi-tenant role isolation, and zero-trust client document vaults.",
    metrics: [
      { value: "256-bit", label: "AES Vault Encryption" },
      { value: "0", label: "Reconciliation Drift" },
      { value: "SOC 2", label: "Audit-Ready Logs" },
    ],
    modules: [
      {
        title: "Subscription & Usage Billing",
        desc: "Tiered plans, metered usage, automated dunning, and multi-currency tax/VAT invoicing.",
      },
      {
        title: "Zero-Trust Client Vaults",
        desc: "Encrypted S3 document exchange with expiring links, watermarking, and cryptographic access logs.",
      },
      {
        title: "Automated Ledger Reconciliation",
        desc: "Idempotent webhook ingestion matching Stripe/bank payouts to internal invoices automatically.",
      },
      {
        title: "Tenant-Isolated RBAC & SSO",
        desc: "SAML/OAuth SSO, MFA enforcement, and strict organization-level query isolation.",
      },
    ],
    highlights: [
      "Idempotent payment pipelines prevent double charges on network retries",
      "Built-in client portal for invoices, contracts, and compliance uploads",
      "Automated anomaly alerts on failed webhooks or payout mismatches",
      "Clean REST APIs for ERP and CRM synchronization",
    ],
    deployment: "Encrypted Cloud VPC (AWS S3 / KMS)",
    techStack: ["TypeScript", "Angular / React", "Node.js", "PostgreSQL", "Stripe API", "AWS S3"],
    relatedCaseStudySlug: "colliborate-tax-workspace",
  },
];
