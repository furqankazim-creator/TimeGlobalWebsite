import fs from "node:fs";
import type { Types } from "mongoose";
import { Media } from "../models/Media.js";
import { Category, Post, Tag } from "../models/Post.js";

interface SeedPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  readingTime: number;
  publishedAt: string | null;
  featuredImage: { url: string; alt: string } | null;
  category: { name: string; slug: string } | null;
  tags: { name: string; slug: string }[];
  author?: { name: string } | null;
}

function loadSeedPosts(): SeedPost[] {
  const raw = fs.readFileSync(new URL("./blog-seed-data.json", import.meta.url), "utf8");
  return JSON.parse(raw) as SeedPost[];
}

/**
 * Upserts all 31 bundled SEO blog posts (categories, tags, featured images,
 * and post bodies) into MongoDB idempotently.
 */
export async function seedAllBlogs(by: Types.ObjectId | string | null = null): Promise<number> {
  const posts = loadSeedPosts();
  let upserted = 0;

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    let categoryId: Types.ObjectId | null = null;
    if (post.category?.slug) {
      const cat = await Category.findOneAndUpdate(
        { slug: post.category.slug },
        { $set: { name: post.category.name, slug: post.category.slug } },
        { upsert: true, new: true }
      );
      categoryId = cat?._id ?? null;
    }

    const tagIds = await Promise.all(
      (post.tags ?? []).map(async (t) => {
        const tag = await Tag.findOneAndUpdate(
          { slug: t.slug },
          { $set: { name: t.name, slug: t.slug } },
          { upsert: true, new: true }
        );
        return tag!._id;
      })
    );

    let featuredImageId: Types.ObjectId | null = null;
    if (post.featuredImage?.url) {
      const media = await Media.findOneAndUpdate(
        { key: `external/blog/${post.slug}` },
        {
          $set: {
            key: `external/blog/${post.slug}`,
            url: post.featuredImage.url,
            filename: `${post.slug}.jpg`,
            mimeType: "image/jpeg",
            size: 0,
            alt: post.featuredImage.alt || post.title,
            folder: "blog",
            uploadedBy: by,
          },
        },
        { upsert: true, new: true }
      );
      featuredImageId = media?._id ?? null;
    }

    await Post.findOneAndUpdate(
      { slug: post.slug },
      {
        $set: {
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          featuredImage: featuredImageId,
          externalImageUrl: post.featuredImage?.url ?? "",
          category: categoryId,
          tags: tagIds,
          keywords: (post.tags ?? []).map((t) => t.name),
          author: by,
          authorName: post.author?.name || "Time Global Engineering",
          featured: i < 3,
          status: "published",
          publishedAt: post.publishedAt ? new Date(post.publishedAt) : new Date(),
          readingTime: post.readingTime || 5,
          deletedAt: null,
          seo: {
            metaTitle: post.title.slice(0, 70),
            metaDescription: post.excerpt.slice(0, 170),
            keywords: (post.tags ?? []).map((t) => t.name).join(", ").slice(0, 300),
          },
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
