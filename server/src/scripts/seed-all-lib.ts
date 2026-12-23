import fs from "node:fs";
import type { Types } from "mongoose";
import { HomePage } from "../models/HomePage.js";
import { Job } from "../models/Job.js";
import { Media } from "../models/Media.js";
import { Project, PROJECT_CATEGORIES, type ProjectCategory } from "../models/Project.js";
import { Product } from "../models/Product.js";
import { Service } from "../models/Service.js";
import { TeamMember } from "../models/TeamMember.js";
import { Testimonial } from "../models/Testimonial.js";
import { seedAllBlogs } from "./seed-blogs-lib.js";

interface SiteSeedData {
  home: {
    hero: { headline: string; subheadline: string; ctaText: string; ctaUrl: string };
    stats: { label: string; value: string; suffix: string }[];
  };
  services: {
    title: string;
    slug: string;
    icon: string;
    shortDescription: string;
    fullDescription: string;
    image: { url: string; alt: string } | null;
  }[];
  projects: {
    title: string;
    slug: string;
    client: string;
    category: string;
    techStack: string[];
    coverImage: { url: string; alt: string } | null;
    metrics?: { value: string; label: string }[];
    problem?: string;
    solution?: string;
    result?: string;
    liveUrl?: string;
    gallery?: { url: string; alt: string }[];
  }[];
  testimonials: {
    gender?: "male" | "female" | "unspecified";
    clientName: string;
    company: string;
    position: string;
    quote: string;
    rating: number;
    caseStudyUrl: string;
    photo: { url: string; alt: string } | null;
  }[];
  team: {
    name: string;
    role: string;
    department: string;
    bio: string;
    linkedinUrl: string;
    photo: { url: string; alt: string } | null;
  }[];
  jobs: {
    title: string;
    slug: string;
    department: string;
    location: string;
    employmentType: string;
    description: string;
  }[];
  products?: {
    slug: string;
    name: string;
    tagline: string;
    category: string;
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
  }[];
}

function loadSiteData(): SiteSeedData {
  const raw = fs.readFileSync(new URL("./site-seed-data.json", import.meta.url), "utf8");
  return JSON.parse(raw) as SiteSeedData;
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function upsertExternalMedia(
  key: string,
  url: string,
  alt: string,
  folder: string,
  by: Types.ObjectId | string | null
): Promise<Types.ObjectId | null> {
  if (!url) return null;
  const doc = await Media.findOneAndUpdate(
    { key },
    {
      $set: {
        key,
        url,
        filename: `${slugify(key)}.jpg`,
        mimeType: "image/jpeg",
        size: 0,
        alt,
        folder,
        uploadedBy: by,
      },
    },
    { upsert: true, new: true }
  );
  return doc?._id ?? null;
}

/**
 * Upserts all Case Studies / Projects from site-seed-data.json into MongoDB.
 */
export async function seedAllProjects(by: Types.ObjectId | string | null = null): Promise<number> {
  const data = loadSiteData();
  const now = new Date();
  let upserted = 0;

  for (let i = 0; i < data.projects.length; i++) {
    const p = data.projects[i];
    const cat = PROJECT_CATEGORIES.includes(p.category as ProjectCategory)
      ? (p.category as ProjectCategory)
      : "custom-software";

    const coverImageId = p.coverImage?.url
      ? await upsertExternalMedia(
          `external/projects/${p.slug}`,
          p.coverImage.url,
          p.coverImage.alt || p.title,
          "projects",
          by
        )
      : null;

    const galleryIds = (
      await Promise.all(
        (p.gallery ?? []).map((g, gi) =>
          upsertExternalMedia(
            `external/projects/${p.slug}/gallery-${gi + 1}`,
            g.url,
            g.alt || p.title,
            "projects",
            by
          )
        )
      )
    ).filter((id): id is Types.ObjectId => id !== null);

    await Project.findOneAndUpdate(
      { slug: p.slug },
      {
        $set: {
          title: p.title,
          slug: p.slug,
          client: p.client,
          category: cat,
          coverImage: coverImageId,
          gallery: galleryIds,
          problem: p.problem ?? "",
          solution: p.solution ?? "",
          result: p.result ?? "",
          techStack: (p.techStack ?? []).map((t) => t.slice(0, 40)),
          metrics: (p.metrics ?? []).map((m) => ({
            value: m.value.slice(0, 20),
            label: m.label.slice(0, 40),
          })),
          liveUrl: p.liveUrl ?? "",
          featured: i < 6,
          order: i + 1,
          status: "published",
          publishedAt: now,
          deletedAt: null,
          updatedBy: by,
        },
        $setOnInsert: { createdBy: by },
      },
      { upsert: true, new: true }
    );

    upserted++;
  }

  return upserted;
}

/**
 * Upserts all flagship Products from site-seed-data.json into MongoDB.
 */
export async function seedAllFlagshipProducts(by: Types.ObjectId | string | null = null): Promise<number> {
  const data = loadSiteData();
  const items = data.products ?? [];
  let upserted = 0;

  for (let i = 0; i < items.length; i++) {
    const p = items[i];
    await Product.findOneAndUpdate(
      { slug: p.slug },
      {
        $set: {
          name: p.name,
          slug: p.slug,
          tagline: p.tagline,
          category: p.category,
          badge: p.badge,
          heroImage: p.heroImage,
          summary: p.summary,
          description: p.description,
          deployment: p.deployment,
          techStack: p.techStack ?? [],
          highlights: p.highlights ?? [],
          metrics: p.metrics ?? [],
          modules: p.modules ?? [],
          relatedCaseStudySlug: p.relatedCaseStudySlug ?? "",
          featured: true,
          order: i + 1,
          status: "published",
          deletedAt: null,
          updatedBy: by,
        },
        $setOnInsert: { createdBy: by },
      },
      { upsert: true, new: true }
    );
    upserted++;
  }

  return upserted;
}

/**
 * Upserts all current website data (blogs, projects, products, services, testimonials,
 * team, jobs, and homepage) into MongoDB idempotently.
 */
export async function seedAllWebsiteData(by: Types.ObjectId | string | null = null) {
  const data = loadSiteData();
  const now = new Date();

  const posts = await seedAllBlogs(by);
  const projects = await seedAllProjects(by);
  const products = await seedAllFlagshipProducts(by);

  const serviceIds: Types.ObjectId[] = [];
  for (let i = 0; i < data.services.length; i++) {
    const s = data.services[i];
    const imageId = s.image?.url
      ? await upsertExternalMedia(`external/services/${s.slug}`, s.image.url, s.image.alt || s.title, "services", by)
      : null;
    const doc = await Service.findOneAndUpdate(
      { slug: s.slug },
      {
        $set: {
          title: s.title,
          slug: s.slug,
          icon: s.icon,
          shortDescription: s.shortDescription,
          fullDescription: s.fullDescription,
          image: imageId,
          order: i + 1,
          status: "published",
          publishedAt: now,
          deletedAt: null,
          updatedBy: by,
        },
        $setOnInsert: { createdBy: by },
      },
      { upsert: true, new: true }
    );
    if (doc) serviceIds.push(doc._id);
  }

  const testimonialIds: Types.ObjectId[] = [];
  for (let i = 0; i < data.testimonials.length; i++) {
    const t = data.testimonials[i];
    const doc = await Testimonial.findOneAndUpdate(
      { clientName: t.clientName, company: t.company },
      {
        $set: {
          gender: t.gender ?? "unspecified",
          clientName: t.clientName,
          company: t.company,
          position: t.position,
          quote: t.quote,
          rating: t.rating ?? 5,
          caseStudyUrl: t.caseStudyUrl ?? "",
          approvalStatus: "approved",
          featured: true,
          order: i + 1,
          deletedAt: null,
          updatedBy: by,
        },
        $setOnInsert: { createdBy: by },
      },
      { upsert: true, new: true }
    );
    if (doc) testimonialIds.push(doc._id);
  }

  for (let i = 0; i < data.team.length; i++) {
    const m = data.team[i];
    const photoId = m.photo?.url
      ? await upsertExternalMedia(
          `external/team/${slugify(m.name)}`,
          m.photo.url,
          m.photo.alt || `${m.name}, ${m.role}`,
          "team",
          by
        )
      : null;
    await TeamMember.findOneAndUpdate(
      { name: m.name },
      {
        $set: {
          name: m.name,
          role: m.role,
          department: m.department,
          bio: m.bio,
          linkedinUrl: m.linkedinUrl,
          photo: photoId,
          order: i + 1,
          status: "published",
          deletedAt: null,
          updatedBy: by,
        },
        $setOnInsert: { createdBy: by },
      },
      { upsert: true, new: true }
    );
  }

  for (const j of data.jobs) {
    await Job.findOneAndUpdate(
      { slug: j.slug },
      {
        $set: {
          title: j.title,
          slug: j.slug,
          department: j.department,
          location: j.location,
          employmentType: j.employmentType,
          description: j.description,
          status: "published",
          publishedAt: now,
          deletedAt: null,
          updatedBy: by,
        },
        $setOnInsert: { createdBy: by },
      },
      { upsert: true, new: true }
    );
  }

  const featuredProjects = await Project.find({ deletedAt: null, status: "published" })
    .sort({ order: 1 })
    .limit(4)
    .select("_id")
    .lean();

  await HomePage.findOneAndUpdate(
    { key: "home" },
    {
      $set: {
        hero: data.home.hero,
        stats: data.home.stats,
        featuredServices: serviceIds.slice(0, 4),
        featuredProjects: featuredProjects.map((p) => p._id),
        featuredTestimonials: testimonialIds.slice(0, 4),
        updatedBy: by,
      },
    },
    { upsert: true, new: true }
  );

  return {
    posts,
    projects,
    products,
    services: data.services.length,
    testimonials: data.testimonials.length,
    team: data.team.length,
    jobs: data.jobs.length,
  };
}
