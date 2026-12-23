import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HomePage } from "../models/HomePage.js";
import { Job } from "../models/Job.js";
import { Lead } from "../models/Lead.js";
import { Media } from "../models/Media.js";
import { Category, Post, Tag } from "../models/Post.js";
import { Project } from "../models/Project.js";
import { Product } from "../models/Product.js";
import { Service } from "../models/Service.js";
import { Story } from "../models/Story.js";
import { TeamMember } from "../models/TeamMember.js";
import { Testimonial } from "../models/Testimonial.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const BACKUP_DIR = path.resolve(__dirname, "../../backups");

/**
 * Exports all primary MongoDB collections into `server/backups/` as both
 * `latest-backup.json` and a timestamped snapshot (retaining the latest 10).
 */
export async function runDatabaseBackup(): Promise<{ file: string; counts: Record<string, number> }> {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });

  const [posts, categories, tags, projects, products, services, testimonials, team, jobs, stories, home, leads, media] =
    await Promise.all([
      Post.find({ deletedAt: null }).lean(),
      Category.find().lean(),
      Tag.find().lean(),
      Project.find({ deletedAt: null }).lean(),
      Product.find({ deletedAt: null }).lean(),
      Service.find({ deletedAt: null }).lean(),
      Testimonial.find({ deletedAt: null }).lean(),
      TeamMember.find({ deletedAt: null }).lean(),
      Job.find({ deletedAt: null }).lean(),
      Story.find({ deletedAt: null }).lean(),
      HomePage.find().lean(),
      Lead.find().lean(),
      Media.find().lean(),
    ]);

  const counts = {
    posts: posts.length,
    categories: categories.length,
    tags: tags.length,
    projects: projects.length,
    products: products.length,
    services: services.length,
    testimonials: testimonials.length,
    team: team.length,
    jobs: jobs.length,
    stories: stories.length,
    leads: leads.length,
    media: media.length,
  };

  const payload = {
    createdAt: new Date().toISOString(),
    counts,
    data: { posts, categories, tags, projects, products, services, testimonials, team, jobs, stories, home, leads, media },
  };

  const json = JSON.stringify(payload, null, 2);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const snapshotName = `backup-${stamp}.json`;
  const snapshotPath = path.join(BACKUP_DIR, snapshotName);

  fs.writeFileSync(snapshotPath, json, "utf8");
  fs.writeFileSync(path.join(BACKUP_DIR, "latest-backup.json"), json, "utf8");

  // Keep only the 10 most recent timestamped snapshots
  const snapshots = fs
    .readdirSync(BACKUP_DIR)
    .filter((f) => f.startsWith("backup-") && f.endsWith(".json"))
    .sort()
    .reverse();
  for (const old of snapshots.slice(10)) {
    try {
      fs.unlinkSync(path.join(BACKUP_DIR, old));
    } catch {}
  }

  return { file: snapshotPath, counts };
}
