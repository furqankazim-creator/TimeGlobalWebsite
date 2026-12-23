import mongoose from "mongoose";
import { env } from "../config/env.js";
import { runDatabaseBackup } from "../lib/backup.js";

async function main() {
  await mongoose.connect(env.MONGODB_URI);
  const res = await runDatabaseBackup();
  console.log("[backup] Saved:", res.file, res.counts);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("[backup] Failed:", err);
  process.exit(1);
});
