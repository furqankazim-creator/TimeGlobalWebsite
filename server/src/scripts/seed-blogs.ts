import mongoose from "mongoose";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { seedAllBlogs } from "./seed-blogs-lib.js";

async function seedBlogs() {
  await mongoose.connect(env.MONGODB_URI);

  const adminUser = await User.findOne({ role: "admin" }).select("_id").lean();
  const upserted = await seedAllBlogs(adminUser?._id ?? null);

  console.log(`[seed-blogs] Successfully upserted ${upserted} blog posts into MongoDB.`);
  await mongoose.disconnect();
}

seedBlogs().catch((err) => {
  console.error("[seed-blogs] Failed:", err);
  process.exit(1);
});
