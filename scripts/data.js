/*
 * Tool seed data
 * --------------
 * Add or edit entries in the array below, then run the seed script.
 * The array itself must remain valid JSON (double-quoted keys/strings,
 * no trailing commas). Comments are only allowed above the array.
 *
 * How to add the data to MongoDB:
 *   1. Make sure your environment file exists:  .env.local  (copy .env.example)
 *   2. Confirm MONGODB_URI is set in .env.local.
 *   3. Run:  npm run seed
 *   4. Read the output — it reports how many entries were created/updated.
 *
 * Notes:
 *   - The script upserts by `url`, so running it again updates existing
 *     entries instead of creating duplicates. Safe to re-run.
 *   - requiresSignup accepts true/false here; the script converts it to the
 *     schema's "required"/"none" values automatically.
 */

[
    {
        "title": "React Bits",
        "description": "A collection of customizable animated React components, backgrounds, and interactive UI effects.",
        "url": "https://reactbits.dev/",
        "category": "Components",
        "logo": "reactbits.dev",
        "image": "https://reactbits.dev/og.jpg",
        "type": "resource",
        "tags": ["react", "components", "animations"],
        "requiresSignup": false,
        "platforms": ["web"]
    },
    {
        "title": "Welib Books",
        "description": "Discover an endless collection of books, literature, research papers, and educational materials.",
        "url": "https://welib-public.org/",
        "category": "Learning",
        "logo": "welib-public.org",
        "image": "https://5vncpuwm3b05dwjp.public.blob.vercel-storage.com/tools/welib-public.jpeg",
        "type": "resource",
        "tags": ["ebooks", "books", "reading"],
        "requiresSignup": false,
        "platforms": ["web"]
    }
]
