import fs from "node:fs/promises";
import path from "node:path";
import { MongoClient } from "mongodb";

const DATA_FILE = path.join(process.cwd(), "scripts/data.js");

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set. Run with: npm run seed");
  process.exit(1);
}

const raw = await fs.readFile(DATA_FILE, "utf8");

// data.js may have descriptive comments before the array. Everything from the
// first "[" onward must stay valid JSON.
const arrayStart = raw.indexOf("[");
if (arrayStart === -1) {
  console.error(`No JSON array found in ${DATA_FILE}`);
  process.exit(1);
}

const tools = JSON.parse(raw.slice(arrayStart));

const now = new Date();
const docs = tools.map((tool) => ({
  title: tool.title,
  description: tool.description,
  url: tool.url,
  logo: tool.logo ?? null,
  image: tool.image ?? null,
  type: tool.type ?? "tool",
  category: tool.category,
  tags: tool.tags ?? [],
  requiresSignup:
    tool.requiresSignup === true
      ? "required"
      : tool.requiresSignup === false
        ? "none"
        : tool.requiresSignup ?? "none",
  platforms: tool.platforms ?? ["web"],
  source: "admin",
  submittedBy: null,
  featured: false,
  saves: 0,
  updatedAt: now,
}));

const client = new MongoClient(uri);
await client.connect();

try {
  const collection = client.db().collection("tools");
  let created = 0;
  let updated = 0;

  for (const doc of docs) {
    const result = await collection.updateOne(
      { url: doc.url },
      {
        $set: doc,
        $setOnInsert: { createdAt: now },
      },
      { upsert: true },
    );
    if (result.upsertedCount > 0) created++;
    else updated++;
  }

  console.log(`Done: ${created} created, ${updated} updated, ${docs.length} total.`);
} finally {
  await client.close();
}
