/**
 * JsonLd — injects a <script type="application/ld+json"> tag into the <head>
 * for structured-data schemas:
 *  • Organization / LocalBusiness — site-wide & /contact
 *  • WebSite                      — homepage
 *  • Service                      — dedicated /services/:slug pages
 *  • FAQPage                      — FAQ section
 *  • BreadcrumbList               — work & blog detail pages
 *  • BlogPosting / Article        — blog posts
 *  • ItemList                     — /work index
 *  • JobPosting                   — careers page
 */

import { useEffect } from "react";

export type OrganizationSchema = {
  type: "Organization" | "LocalBusiness";
  name: string;
  url: string;
  logo: string;
  description: string;
  foundingDate?: string;
  sameAs: string[];
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
    postalCode: string;
  };
  email?: string;
  telephone?: string;
};

export type WebSiteSchema = {
  type: "WebSite";
  name: string;
  url: string;
};

export type ServiceSchema = {
  type: "Service";
  name: string;
  description: string;
  url: string;
  areaServed?: string[];
};

export type FAQPageSchema = {
  type: "FAQPage";
  items: { question: string; answer: string }[];
};

export type BreadcrumbListSchema = {
  type: "BreadcrumbList";
  items: { name: string; url: string }[];
};

export type ArticleSchema = {
  type: "Article" | "BlogPosting";
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  image?: string;
};

export type ItemListSchema = {
  type: "ItemList";
  name: string;
  items: { name: string; url: string }[];
};

export type JobPostingSchema = {
  type: "JobPosting";
  title: string;
  description: string;
  datePosted: string;
  employmentType?: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "INTERN";
  hiringOrganization?: { name: string; sameAs: string };
  jobLocation?: string;
  baseSalary?: string;
  validThrough?: string;
};

type Schema =
  | OrganizationSchema
  | WebSiteSchema
  | ServiceSchema
  | FAQPageSchema
  | BreadcrumbListSchema
  | ArticleSchema
  | ItemListSchema
  | JobPostingSchema;

function buildOrganization(s: OrganizationSchema) {
  return {
    "@context": "https://schema.org",
    "@type": s.type === "LocalBusiness" ? ["Organization", "LocalBusiness"] : "Organization",
    name: s.name,
    url: s.url,
    logo: { "@type": "ImageObject", url: s.logo },
    description: s.description,
    ...(s.foundingDate && { foundingDate: s.foundingDate }),
    sameAs: s.sameAs,
    ...(s.email && { email: s.email }),
    ...(s.telephone && { telephone: s.telephone }),
    ...(s.address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: s.address.streetAddress,
        addressLocality: s.address.addressLocality,
        addressCountry: s.address.addressCountry,
        postalCode: s.address.postalCode,
      },
    }),
  };
}

function buildWebSite(s: WebSiteSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: s.name,
    url: s.url,
  };
}

function buildService(s: ServiceSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: s.url,
    provider: {
      "@type": "Organization",
      name: "Time Global Tech",
      url: "https://timeglobaltech.com",
    },
    areaServed: s.areaServed ?? ["Pakistan", "United States", "United Kingdom", "Canada", "UAE", "Worldwide"],
  };
}

function buildFAQPage(s: FAQPageSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function buildBreadcrumbList(s: BreadcrumbListSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: s.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function buildArticle(s: ArticleSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: s.headline,
    description: s.description,
    url: s.url,
    datePublished: s.datePublished,
    ...(s.dateModified && { dateModified: s.dateModified }),
    ...(s.image && { image: s.image }),
    author: {
      "@type": s.author ? "Person" : "Organization",
      name: s.author || "Time Global Tech Editorial Team",
      url: "https://timeglobaltech.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Time Global Tech",
      logo: {
        "@type": "ImageObject",
        url: "https://timeglobaltech.com/assets/tg-logo.png",
      },
    },
  };
}

function buildItemList(s: ItemListSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: s.name,
    itemListElement: s.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

function buildJobPosting(s: JobPostingSchema) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: s.title,
    description: s.description,
    datePosted: s.datePosted,
    hiringOrganization: s.hiringOrganization ?? {
      "@type": "Organization",
      name: "Time Global Tech",
      sameAs: "https://timeglobaltech.com",
    },
  };
  if (s.employmentType) schema.employmentType = s.employmentType;
  if (s.validThrough) schema.validThrough = s.validThrough;
  if (s.jobLocation) {
    schema.jobLocation =
      s.jobLocation.toLowerCase() === "remote" || s.jobLocation.toLowerCase() === "telecommute"
        ? { "@type": "Place", address: { "@type": "VirtualLocation" } }
        : { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: s.jobLocation } };
  }
  if (s.baseSalary) {
    schema.baseSalary = {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: { "@type": "QuantitativeValue", value: s.baseSalary, unitText: "YEAR" },
    };
  }
  return schema;
}

function serialise(schema: Schema): string {
  switch (schema.type) {
    case "Organization":
    case "LocalBusiness":
      return JSON.stringify(buildOrganization(schema));
    case "WebSite":
      return JSON.stringify(buildWebSite(schema));
    case "Service":
      return JSON.stringify(buildService(schema));
    case "FAQPage":
      return JSON.stringify(buildFAQPage(schema));
    case "BreadcrumbList":
      return JSON.stringify(buildBreadcrumbList(schema));
    case "Article":
    case "BlogPosting":
      return JSON.stringify(buildArticle(schema));
    case "ItemList":
      return JSON.stringify(buildItemList(schema));
    case "JobPosting":
      return JSON.stringify(buildJobPosting(schema));
  }
}

export function JsonLd({ schema }: { schema: Schema }) {
  const json = serialise(schema);
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-schema", schema.type);
    script.textContent = json;
    document.head.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, [json, schema.type]);

  return null;
}

const SAME_AS_PROFILES = [
  "https://www.linkedin.com/company/timeglobaltech",
  "https://www.facebook.com/timeglobaltech/",
  "https://www.instagram.com/timeglobal_tech/",
  "https://www.youtube.com/@timeglobaltech",
  "https://www.tiktok.com/@time.global.tech",
  "https://github.com/timeglobaltech",
  "https://www.pinterest.com/timeglobaltech/",
];

export const TIME_GLOBAL_ORG: OrganizationSchema = {
  type: "LocalBusiness",
  name: "Time Global Tech",
  url: "https://timeglobaltech.com",
  logo: "https://timeglobaltech.com/assets/tg-logo.png",
  foundingDate: "2013",
  description:
    "Custom software development company in Karachi, Pakistan — building web and mobile apps, enterprise ERP platforms, and AI solutions worldwide since 2013.",
  email: "info@timeglobaltech.com",
  telephone: "+923148455430",
  address: {
    streetAddress: "Bungalow Office #1/2-L, Block 6, PECHS Society, Shahrah-e-Faisal",
    addressLocality: "Karachi",
    addressCountry: "PK",
    postalCode: "75350",
  },
  sameAs: SAME_AS_PROFILES,
};

export const TIME_GLOBAL_LOCAL_BUSINESS: OrganizationSchema = TIME_GLOBAL_ORG;

export const TIME_GLOBAL_WEBSITE: WebSiteSchema = {
  type: "WebSite",
  name: "Time Global Tech",
  url: "https://timeglobaltech.com",
};
