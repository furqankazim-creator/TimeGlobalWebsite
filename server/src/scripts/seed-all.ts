import mongoose from "mongoose";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { seedAllWebsiteData } from "./seed-all-lib.js";

async function run() {
  await mongoose.connect(env.MONGODB_URI);
  const admin = await User.findOne({ role: "admin" }).select("_id").lean();
  const summary = await seedAllWebsiteData(admin?._id ?? null);
  console.log("[seed-all] Saved to MongoDB:", summary);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("[seed-all] Failed:", err);
  process.exit(1);
});
