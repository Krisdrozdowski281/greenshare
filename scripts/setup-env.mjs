// Builds .env.local from the downloaded service account key, without printing any secrets.
// Usage: npm run setup-env   (or: npm run setup-env -- "C:\path\to\key.json")
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const PROJECT_ID = "greenshare-b31fc";

function findKey() {
  const dir = join(homedir(), "Downloads");
  const matches = readdirSync(dir)
    .filter((n) => n.startsWith(`${PROJECT_ID}-firebase-adminsdk`) && n.endsWith(".json"))
    .map((n) => join(dir, n))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
  return matches[0];
}

if (existsSync(".env.local")) {
  console.error(".env.local already exists. Delete it first if you want to rebuild it.");
  process.exit(1);
}

const keyPath = process.argv[2] ?? findKey();
if (!keyPath) {
  console.error("No key file found in Downloads. Pass its path: npm run setup-env -- <path>");
  process.exit(1);
}

const key = JSON.parse(readFileSync(keyPath, "utf8"));
if (key.project_id !== PROJECT_ID) {
  console.error("That key belongs to a different Firebase project.");
  process.exit(1);
}

const lines = [
  "NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyBzW_f_Ah5YKIq6rpO5-XYsM6PtIAvZA4I",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=greenshare-b31fc.firebaseapp.com",
  `NEXT_PUBLIC_FIREBASE_PROJECT_ID=${PROJECT_ID}`,
  "NEXT_PUBLIC_FIREBASE_APP_ID=1:314199035705:web:38e471acac7b18ff4b62e8",
  `FIREBASE_PROJECT_ID=${key.project_id}`,
  `FIREBASE_CLIENT_EMAIL=${key.client_email}`,
  `FIREBASE_PRIVATE_KEY="${key.private_key.replace(/\n/g, "\\n")}"`,
];
writeFileSync(".env.local", lines.join("\n") + "\n");
console.log(".env.local created. It is ignored by Git.");
