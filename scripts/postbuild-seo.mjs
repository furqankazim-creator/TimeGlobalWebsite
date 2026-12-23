#!/usr/bin/env node
/**
 * Build-time SEO Prerender & Sitemap Generator for Time Global Tech.
 *
 * Runs automatically after `vite build`:
 *  1. Generates `dist/sitemap.xml` and `public/sitemap.xml` with https://timeglobaltech.com
 *     (zero localhost URLs, real lastmod dates).
 *  2. Prerenders every public route into `dist/<route>/index.html` with unique
 *     <title>, <meta name="description">, <link rel="canonical">, Open Graph,
 *     Twitter cards, JSON-LD structured data, and full crawlable HTML inside #root.
 *  3. Generates `dist/404.html` with noindex so Vercel returns HTTP 404 on unknown URLs.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");
const SITE_ORIGIN = "https://timeglobaltech.com";
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/tg-logo.png`;
const TODAY = new Date().toISOString().slice(0, 10);

const SAME_AS = [
  "https://www.linkedin.com/company/timeglobaltech",
  "https://www.facebook.com/timeglobaltech/",
  "https://www.instagram.com/timeglobaltech/",
  "https://www.youtube.com/@timeglobaltech",
  "https://www.tiktok.com/@time.global.tech",
  "https://github.com/timeglobaltech",
  "https://www.pinterest.com/timeglobaltech/",
];

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Time Global Tech",
  url: SITE_ORIGIN,
  logo: { "@type": "ImageObject", url: DEFAULT_OG_IMAGE },
  foundingDate: "2013",
  description:
    "Custom software development company in Karachi, Pakistan — building web and mobile apps, enterprise ERP platforms, and AI solutions worldwide since 2013.",
  email: "info@timeglobaltech.com",
  telephone: "+923148455431",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bungalow Office #1/2-L, Block 6, PECHS Society, Shahrah-e-Faisal",
    addressLocality: "Karachi",
    addressCountry: "PK",
    postalCode: "75350",
  },
  sameAs: SAME_AS,
};

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function xmlEscape(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function stripHtml(html = "") {
  return String(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function absImage(url) {
  if (!url) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
}

/**
 * Extract exported project & blog post metadata from src/data/staticContent.ts
 * without requiring a TypeScript runtime.
 */
function parseStaticContent() {
  const src = fs.readFileSync(path.join(ROOT, "src/data/staticContent.ts"), "utf8");

  const projectsStart = src.indexOf("export const STATIC_PROJECTS");
  const postsStart = src.indexOf("export const STATIC_POSTS");
  const testimonialsStart = src.indexOf("export const STATIC_TESTIMONIALS");

  const projectsBlock = src.slice(projectsStart, postsStart);
  const postsBlock = src.slice(postsStart, testimonialsStart > postsStart ? testimonialsStart : undefined);

  const projects = [];
  const projChunks = projectsBlock.split(/\n  \{\s*\n\s*_id:\s*"proj-/).slice(1);
  for (const chunk of projChunks) {
    const title = chunk.match(/title:\s*"([^"]+)"/)?.[1]?.replace(/\\u2014/g, "—") ?? "";
    const slug = chunk.match(/slug:\s*"([^"]+)"/)?.[1] ?? "";
    const client = chunk.match(/client:\s*"([^"]+)"/)?.[1] ?? "";
    const category = chunk.match(/category:\s*"([^"]+)"/)?.[1] ?? "custom-software";
    const problem = chunk.match(/problem:\s*"([^"]+)"/)?.[1] ?? "";
    const solution = chunk.match(/solution:\s*"([^"]+)"/)?.[1] ?? "";
    const result = chunk.match(/result:\s*"([^"]+)"/)?.[1] ?? "";
    const coverUrl = chunk.match(/coverImage:\s*\{"url":\s*"([^"]+)"/)?.[1] ?? "";
    if (slug && title) {
      projects.push({ title, slug, client, category, problem, solution, result, coverUrl });
    }
  }

  const posts = [];
  const postChunks = postsBlock.split(/\n  \{\s*\n\s*_id:\s*"post-/).slice(1);
  for (const chunk of postChunks) {
    const title = chunk.match(/title:\s*"([^"]+)"/)?.[1]?.replace(/\\u2014/g, "—") ?? "";
    const slug = chunk.match(/slug:\s*"([^"]+)"/)?.[1] ?? "";
    const excerpt =
      chunk.match(/excerpt:\s*\n?\s*"([^"]+)"/)?.[1]?.replace(/\\u2014/g, "—") ?? "";
    const content = chunk.match(/content:\s*\n?\s*"([^"]+)"/)?.[1] ?? "";
    const publishedAt = chunk.match(/publishedAt:\s*"([^"]+)"/)?.[1] ?? `${TODAY}T00:00:00Z`;
    const author = chunk.match(/author:\s*\{\s*name:\s*"([^"]+)"/)?.[1] ?? "Time Global Tech";
    const featuredUrl = chunk.match(/featuredImage:\s*\{\s*\n?\s*url:\s*"([^"]+)"/)?.[1] ?? "";
    if (slug && title) {
      posts.push({ title, slug, excerpt, content, publishedAt, author, featuredUrl });
    }
  }

  return { projects, posts };
}

function parseServicePages() {
  const src = fs.readFileSync(path.join(ROOT, "src/data/servicePages.ts"), "utf8");
  const services = [];
  const chunks = src.split(/\n  \{\s*\n\s*slug:\s*"/).slice(1);
  for (const chunk of chunks) {
    const slug = chunk.slice(0, chunk.indexOf('"'));
    const name = chunk.match(/name:\s*"([^"]+)"/)?.[1] ?? "";
    const seoTitle = chunk.match(/seoTitle:\s*"([^"]+)"/)?.[1] ?? name;
    const seoDescription = chunk.match(/seoDescription:\s*\n?\s*"([^"]+)"/)?.[1] ?? "";
    const h1 = chunk.match(/h1:\s*"([^"]+)"/)?.[1] ?? name;
    const intro = chunk.match(/intro:\s*\n?\s*"([^"]+)"/)?.[1] ?? "";
    const heroImage = chunk.match(/heroImage:\s*\n?\s*"([^"]+)"/)?.[1] ?? "";
    if (slug && name) {
      services.push({ slug, name, seoTitle, seoDescription, h1, intro, heroImage });
    }
  }
  return services;
}

function renderShellHtml({ h1, subtitle, bodyHtml, linksHtml = "" }) {
  return `
<div class="seo-prerender-shell" style="font-family:Inter,system-ui,sans-serif;max-width:960px;margin:0 auto;padding:32px 20px;line-height:1.65;color:#111827">
  <header style="border-bottom:1px solid #e5e7eb;padding-bottom:16px;margin-bottom:28px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
    <a href="/" style="font-weight:800;font-size:18px;text-decoration:none;color:#059669">Time Global Tech</a>
    <nav aria-label="Primary navigation" style="display:flex;gap:16px;flex-wrap:wrap;font-size:14px">
      <a href="/about">About</a>
      <a href="/services">Services</a>
      <a href="/work">Work</a>
      <a href="/blog">Blog</a>
      <a href="/stories">Stories</a>
      <a href="/awards">Awards</a>
      <a href="/careers">Careers</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>
  <main id="main-content">
    <h1 style="font-size:34px;line-height:1.15;margin:0 0 14px">${escapeHtml(h1)}</h1>
    ${subtitle ? `<p style="font-size:18px;color:#4b5563;margin:0 0 24px">${escapeHtml(subtitle)}</p>` : ""}
    ${bodyHtml}
    ${linksHtml}
  </main>
  <footer style="border-top:1px solid #e5e7eb;margin-top:40px;padding-top:20px;font-size:13px;color:#4b5563">
    <p><strong>Time Global Tech</strong> — Bungalow Office #1/2-L, Block 6, PECHS Society, Shahrah-e-Faisal, PECHS, Karachi, 75350, Pakistan</p>
    <p>Email: <a href="mailto:info@timeglobaltech.com">info@timeglobaltech.com</a> · Phone: <a href="tel:+923148455431">+92 314 8455431</a></p>
    <p><a href="/services">Services</a> · <a href="/work">Case Studies</a> · <a href="/contact">Contact Us</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms-and-conditions">Terms</a></p>
  </footer>
</div>`;
}

function buildPageHtml(template, page) {
  const fullTitle = page.title.includes("Time Global Tech")
    ? page.title
    : `${page.title} | Time Global Tech`;
  const canonicalUrl =
    page.route === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${page.route}`;
  const ogImage = absImage(page.ogImage);
  const ogType = page.ogType || "website";
  const robots = page.noIndex ? "noindex, nofollow" : "index, follow";

  const schemas = [ORG_SCHEMA, ...(page.schemas || [])];
  const schemaTags = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n    ");

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(fullTitle)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta name="robots" content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );

  html = html.replace("</head>", `    ${schemaTags}\n  </head>`);
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<script type="module"/,
    `<div id="root"><div class="startup-loader" role="status" aria-live="polite"><strong>TIME GLOBAL</strong><div class="startup-spinner" aria-hidden="true"></div><span>Loading website…</span></div>${page.bodyHtml}</div>\n    <script type="module"`
  );
  return html;
}

function writeRouteHtml(route, html) {
  if (route === "/") {
    fs.writeFileSync(path.join(DIST, "index.html"), html, "utf8");
    return;
  }
  if (route === "/404") {
    fs.writeFileSync(path.join(DIST, "404.html"), html, "utf8");
    return;
  }
  const dir = path.join(DIST, route.replace(/^\/+/, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
}

function main() {
  const indexHtmlPath = path.join(DIST, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error("dist/index.html not found — run `vite build` first.");
  }
  const template = fs.readFileSync(indexHtmlPath, "utf8");
  const { projects, posts } = parseStaticContent();
  const services = parseServicePages();

  const projectLinksHtml = `
    <section>
      <h2>Featured Case Studies</h2>
      <ul>${projects
        .map((p) => `<li><a href="/work/${p.slug}">${escapeHtml(p.title)}</a></li>`)
        .join("")}</ul>
    </section>`;

  const serviceLinksHtml = `
    <section>
      <h2>Core Software Engineering Services</h2>
      <ul>${services
        .map((s) => `<li><a href="/services/${s.slug}">${escapeHtml(s.name)}</a> — ${escapeHtml(s.intro)}</li>`)
        .join("")}</ul>
    </section>`;

  const blogLinksHtml = `
    <section>
      <h2>Latest Engineering Articles</h2>
      <ul>${posts
        .map((p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.excerpt)}</li>`)
        .join("")}</ul>
    </section>`;

  const pages = [
    {
      route: "/",
      priority: "1.0",
      changefreq: "weekly",
      lastmod: TODAY,
      title: "Custom Software Development Company in Pakistan",
      description:
        "Time Global Tech builds custom software, web and mobile apps, enterprise ERP platforms, and AI solutions for businesses worldwide. See our work and start your project today.",
      schemas: [
        { "@context": "https://schema.org", "@type": "WebSite", name: "Time Global Tech", url: SITE_ORIGIN },
      ],
      bodyHtml: renderShellHtml({
        h1: "Custom Software Development Company in Pakistan",
        subtitle:
          "Time Global Tech builds custom software, web and mobile applications, enterprise ERP platforms, and AI automation systems from Karachi, Pakistan for businesses worldwide since 2013.",
        bodyHtml: `<p>Over 120+ projects delivered for 40+ global clients across fintech, automotive, healthcare, real estate, logistics, and public transit.</p>${serviceLinksHtml}${projectLinksHtml}`,
      }),
    },
    {
      route: "/about",
      priority: "0.8",
      changefreq: "monthly",
      lastmod: TODAY,
      title: "About Time Global Tech — Software Company in Karachi Since 2013",
      description:
        "Founded in 2013 in Karachi, Pakistan, Time Global Tech is a PSEB-registered software engineering agency delivering web, mobile, ERP, and AI systems worldwide.",
      bodyHtml: renderShellHtml({
        h1: "About Time Global Tech",
        subtitle:
          "Founded in 2013 in Karachi, Pakistan — engineering reliable software products, cloud architectures, and AI systems for global businesses.",
        bodyHtml: `<p>Time Global Tech operates from PECHS, Shahrah-e-Faisal, Karachi, partnering with startups and enterprises across the US, Canada, UK, UAE, Europe, and Pakistan.</p><p><a href="/services">Explore our services</a> or <a href="/contact">contact our team</a>.</p>`,
      }),
    },
    {
      route: "/services",
      priority: "0.9",
      changefreq: "monthly",
      lastmod: TODAY,
      title: "Software, Web, Mobile & AI Services",
      description:
        "Custom software, web and mobile development, enterprise ERP platforms, IT consulting, and AI solutions — one team, end to end. Explore services and talk to us.",
      bodyHtml: renderShellHtml({
        h1: "Software, Web, Mobile & AI Development Services",
        subtitle:
          "End-to-end engineering services from our Karachi, Pakistan team — covering custom software, web portals, Flutter & React Native mobile apps, AI automation, ERP, and IT consulting.",
        bodyHtml: `${serviceLinksHtml}<p>Ready to scope your build? <a href="/contact">Contact Time Global Tech</a>.</p>`,
      }),
    },
    {
      route: "/work",
      priority: "0.9",
      changefreq: "weekly",
      lastmod: TODAY,
      title: "Case Studies & Software Portfolio",
      description:
        "Explore 20+ software engineering case studies delivered by Time Global Tech across automotive, fintech, healthcare, real estate, fleet dispatch, and enterprise ERP.",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Time Global Tech Case Studies",
          itemListElement: projects.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.title,
            url: `${SITE_ORIGIN}/work/${p.slug}`,
          })),
        },
      ],
      bodyHtml: renderShellHtml({
        h1: "Software Engineering Case Studies & Portfolio",
        subtitle:
          "Real production systems shipped for Toyota Indus Motors, Ontario Tennis Association, Alstom, APTA, Orgpyur Technologies, and more.",
        bodyHtml: `${projectLinksHtml}<p>Have a similar project in mind? <a href="/contact">Start a conversation</a>.</p>`,
      }),
    },
    {
      route: "/blog",
      priority: "0.8",
      changefreq: "weekly",
      lastmod: TODAY,
      title: "Engineering Blog — Software, AI & Architecture Insights",
      description:
        "Practical engineering essays from Time Global Tech on scaling web apps, ERP rollouts, Flutter vs React Native, zero-downtime migrations, and real-world AI.",
      bodyHtml: renderShellHtml({
        h1: "Time Global Tech Engineering Blog",
        subtitle: "Practical insights on software architecture, mobile stacks, cloud scaling, ERP, and applied AI.",
        bodyHtml: `${blogLinksHtml}`,
      }),
    },
    {
      route: "/contact",
      priority: "0.9",
      changefreq: "monthly",
      lastmod: TODAY,
      title: "Contact Us - Start Your Project",
      description:
        "Tell us about your project. Time Global Tech replies within 24 hours. Email, phone and our Karachi office — or send the enquiry form.",
      bodyHtml: renderShellHtml({
        h1: "Contact Time Global Tech — Start Your Project",
        subtitle:
          "Karachi-based software development company replying within 24 hours. Reach us via form, email, phone, or WhatsApp.",
        bodyHtml: `<p><strong>Office Address:</strong> Bungalow Office #1/2-L, Block 6, PECHS Society, Shahrah-e-Faisal, PECHS, Karachi, 75350, Pakistan.</p><p><strong>Email:</strong> <a href="mailto:info@timeglobaltech.com">info@timeglobaltech.com</a><br/><strong>Phone / WhatsApp:</strong> <a href="tel:+923148455431">+92 314 8455431</a></p>`,
      }),
    },
    {
      route: "/stories",
      priority: "0.7",
      changefreq: "monthly",
      lastmod: TODAY,
      title: "Client Success Stories & Engineering Lessons",
      description:
        "How Time Global Tech solved dispatch latency, nationwide vehicle inspection, and enterprise compliance challenges for global clients.",
      bodyHtml: renderShellHtml({
        h1: "Client Success Stories & Engineering Lessons",
        subtitle: "Real outcomes and hard-won architecture lessons from production software engagements.",
        bodyHtml: `<p>See how our engineering squads transformed operations for Quick Time Taxi, ToyotaSure, Ontario Tennis Association, and Mega Poultry Company. <a href="/work">Browse full case studies</a> or <a href="/contact">contact us</a>.</p>`,
      }),
    },
    {
      route: "/awards",
      priority: "0.6",
      changefreq: "monthly",
      lastmod: TODAY,
      title: "Awards & Industry Recognition",
      description:
        "Time Global Tech industry awards, PSEB registration, and international recognition for custom software and digital engineering excellence.",
      bodyHtml: renderShellHtml({
        h1: "Awards & Recognition",
        subtitle: "Recognized for software engineering quality, client retention, and global delivery since 2013.",
        bodyHtml: `<p>Time Global Tech is a Pakistan Software Export Board (PSEB) registered software development agency. <a href="/work">Explore our portfolio</a> or <a href="/contact">work with us</a>.</p>`,
      }),
    },
    {
      route: "/careers",
      priority: "0.6",
      changefreq: "weekly",
      lastmod: TODAY,
      title: "Careers at Time Global Tech — Karachi & Remote",
      description:
        "Join our engineering, design, and AI teams in Karachi, Pakistan or remotely. View open roles and apply directly to Time Global Tech.",
      bodyHtml: renderShellHtml({
        h1: "Careers at Time Global Tech",
        subtitle: "Build production web, mobile, cloud, and AI systems with senior engineers in Karachi and remotely.",
        bodyHtml: `<p>Explore open software engineering, UI/UX design, QA, and project management positions. <a href="/contact">Get in touch with our hiring team</a>.</p>`,
      }),
    },
    {
      route: "/privacy-policy",
      priority: "0.2",
      changefreq: "yearly",
      lastmod: TODAY,
      title: "Privacy Policy",
      description:
        "How Time Global Tech collects, protects, and uses enquiry data, cookies, Google Analytics 4, Meta Pixel, and Google Tag Manager.",
      bodyHtml: renderShellHtml({
        h1: "Privacy Policy — Time Global Tech",
        subtitle: "Transparency on data handling, Google Analytics 4, Meta Pixel, Google Tag Manager, and cookie consent.",
        bodyHtml: `<p>Time Global Tech respects your privacy. Analytics and ad cookies remain denied until accepted via our Consent Mode v2 banner. Contact <a href="mailto:info@timeglobaltech.com">info@timeglobaltech.com</a> for any privacy request.</p>`,
      }),
    },
    {
      route: "/terms-and-conditions",
      priority: "0.2",
      changefreq: "yearly",
      lastmod: TODAY,
      title: "Terms & Conditions",
      description: "Terms and conditions governing use of the Time Global Tech website and software services.",
      bodyHtml: renderShellHtml({
        h1: "Terms & Conditions — Time Global Tech",
        subtitle: "Terms governing website usage and software engineering engagements with Time Global Tech.",
        bodyHtml: `<p>Please review our terms before engaging Time Global Tech services. Questions? <a href="/contact">Contact us</a>.</p>`,
      }),
    },
    {
      route: "/cookie-policy",
      priority: "0.2",
      changefreq: "yearly",
      lastmod: TODAY,
      title: "Cookie Policy",
      description: "Cookie usage and opt-out controls on timeglobaltech.com.",
      bodyHtml: renderShellHtml({
        h1: "Cookie Policy — Time Global Tech",
        subtitle: "How cookies and consent preferences work on timeglobaltech.com.",
        bodyHtml: `<p>See our <a href="/privacy-policy">Privacy Policy</a> for full analytics and opt-out details.</p>`,
      }),
    },
    {
      route: "/refund-policy",
      priority: "0.2",
      changefreq: "yearly",
      lastmod: TODAY,
      title: "Refund Policy",
      description: "Project milestone and refund terms for Time Global Tech software development engagements.",
      bodyHtml: renderShellHtml({
        h1: "Refund Policy — Time Global Tech",
        subtitle: "Transparent milestone-based billing and refund guidelines.",
        bodyHtml: `<p>All software engagements follow agreed milestone deliverables. <a href="/contact">Contact us</a> with any billing question.</p>`,
      }),
    },
  ];

  // Dedicated service pages (6)
  for (const svc of services) {
    pages.push({
      route: `/services/${svc.slug}`,
      priority: "0.85",
      changefreq: "monthly",
      lastmod: TODAY,
      title: svc.seoTitle,
      description: svc.seoDescription,
      ogImage: svc.heroImage || DEFAULT_OG_IMAGE,
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: svc.name,
          description: svc.seoDescription,
          url: `${SITE_ORIGIN}/services/${svc.slug}`,
          provider: { "@type": "Organization", name: "Time Global Tech", url: SITE_ORIGIN },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
            { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_ORIGIN}/services` },
            { "@type": "ListItem", position: 3, name: svc.name, item: `${SITE_ORIGIN}/services/${svc.slug}` },
          ],
        },
      ],
      bodyHtml: renderShellHtml({
        h1: svc.h1,
        subtitle: svc.intro,
        bodyHtml: `<p>${escapeHtml(svc.seoDescription)}</p><p><a href="/contact">Request a proposal</a> · <a href="/work">View case studies</a> · <a href="/services">All services</a></p>`,
      }),
    });
  }

  // Work / Case Study pages (20+)
  for (const proj of projects) {
    const desc =
      stripHtml(proj.result || proj.solution || proj.problem).slice(0, 155) ||
      `How Time Global Tech engineered ${proj.title} for ${proj.client}.`;
    pages.push({
      route: `/work/${proj.slug}`,
      priority: "0.8",
      changefreq: "monthly",
      lastmod: TODAY,
      title: `${proj.title} Case Study`,
      description: desc,
      ogImage: proj.coverUrl || DEFAULT_OG_IMAGE,
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
            { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_ORIGIN}/work` },
            { "@type": "ListItem", position: 3, name: proj.title, item: `${SITE_ORIGIN}/work/${proj.slug}` },
          ],
        },
      ],
      bodyHtml: renderShellHtml({
        h1: proj.title,
        subtitle: `Client: ${proj.client} · Category: ${proj.category}`,
        bodyHtml: `
          <section><h2>The Challenge</h2>${proj.problem}</section>
          <section><h2>Our Solution</h2>${proj.solution}</section>
          <section><h2>Business Impact</h2>${proj.result}</section>
          <p><a href="/services">Explore our services</a> · <a href="/contact">Start a similar project</a> · <a href="/work">Back to all case studies</a></p>`,
      }),
    });
  }

  // Blog Post pages (7+)
  for (const post of posts) {
    const pubDate = post.publishedAt.slice(0, 10);
    pages.push({
      route: `/blog/${post.slug}`,
      priority: "0.7",
      changefreq: "monthly",
      lastmod: pubDate,
      title: post.title,
      description: post.excerpt.slice(0, 160),
      ogImage: post.featuredUrl || DEFAULT_OG_IMAGE,
      ogType: "article",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url: `${SITE_ORIGIN}/blog/${post.slug}`,
          datePublished: post.publishedAt,
          image: absImage(post.featuredUrl),
          author: { "@type": "Person", name: post.author },
          publisher: {
            "@type": "Organization",
            name: "Time Global Tech",
            logo: { "@type": "ImageObject", url: DEFAULT_OG_IMAGE },
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_ORIGIN}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_ORIGIN}/blog/${post.slug}` },
          ],
        },
      ],
      bodyHtml: renderShellHtml({
        h1: post.title,
        subtitle: `By ${post.author} · Published ${pubDate}`,
        bodyHtml: `<p>${escapeHtml(post.excerpt)}</p><article>${post.content}</article><p><a href="/work">Explore related case studies</a> · <a href="/contact">Contact Time Global Tech</a></p>`,
      }),
    });
  }

  // Write every prerendered route HTML
  for (const page of pages) {
    const html = buildPageHtml(template, page);
    writeRouteHtml(page.route, html);
  }

  // Write real 404.html (noindex) for Vercel HTTP 404 responses
  const notFoundHtml = buildPageHtml(template, {
    route: "/404",
    title: "Page Not Found",
    description: "The page you are looking for does not exist or has moved.",
    noIndex: true,
    bodyHtml: renderShellHtml({
      h1: "404 — Page Not Found",
      subtitle: "The page you are looking for does not exist or may have been moved.",
      bodyHtml: `<p>Try one of these pages: <a href="/">Home</a> · <a href="/services">Services</a> · <a href="/work">Case Studies</a> · <a href="/contact">Contact Us</a></p>`,
    }),
  });
  writeRouteHtml("/404", notFoundHtml);

  // Generate sitemap.xml (excluding cookie-policy & refund-policy low-priority duplicates if needed, keeping all canonical indexable pages)
  const sitemapEntries = pages
    .filter((p) => !p.noIndex && p.route !== "/cookie-policy" && p.route !== "/refund-policy")
    .map((p) => {
      const loc = p.route === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${p.route}`;
      return [
        "  <url>",
        `    <loc>${xmlEscape(loc)}</loc>`,
        `    <lastmod>${p.lastmod || TODAY}</lastmod>`,
        `    <changefreq>${p.changefreq || "monthly"}</changefreq>`,
        `    <priority>${p.priority || "0.7"}</priority>`,
        "  </url>",
      ].join("\n");
    });

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    "</urlset>",
    "",
  ].join("\n");

  if (sitemapXml.includes("localhost")) {
    throw new Error("Aborting: generated sitemap.xml contains localhost!");
  }

  fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(PUBLIC, "sitemap.xml"), sitemapXml, "utf8");

  console.log(
    `[postbuild-seo] Prerendered ${pages.length} routes + 404.html, and generated sitemap.xml (${sitemapEntries.length} URLs, 0 localhost).`
  );
}

main();
