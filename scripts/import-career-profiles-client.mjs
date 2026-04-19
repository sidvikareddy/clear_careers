import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { initializeApp } from "firebase/app";
import { doc, getFirestore, setDoc } from "firebase/firestore";

const fileArg = process.argv.find((arg) => arg.startsWith("--file="));
const collectionArg = process.argv.find((arg) => arg.startsWith("--collection="));
const apiKeyArg = process.argv.find((arg) => arg.startsWith("--apiKey="));
const projectIdArg = process.argv.find((arg) => arg.startsWith("--projectId="));
const authDomainArg = process.argv.find((arg) => arg.startsWith("--authDomain="));

if (!fileArg || !apiKeyArg || !projectIdArg || !authDomainArg) {
  console.error("Usage: node scripts/import-career-profiles-client.mjs --file=<json-path> --apiKey=<key> --projectId=<id> --authDomain=<domain> [--collection=career_profiles]");
  process.exit(1);
}

const sourceFile = fileArg.slice("--file=".length);
const apiKey = apiKeyArg.slice("--apiKey=".length);
const projectId = projectIdArg.slice("--projectId=".length);
const authDomain = authDomainArg.slice("--authDomain=".length);
const collectionName = collectionArg ? collectionArg.slice("--collection=".length) : "career_profiles";

const resolvedSource = path.resolve(sourceFile);
if (!fs.existsSync(resolvedSource)) {
  console.error(`File not found: ${resolvedSource}`);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(resolvedSource, "utf-8"));
const items = Array.isArray(raw?.["All 270 Career Profiles"]) ? raw["All 270 Career Profiles"] : [];

if (!items.length) {
  console.error("No profiles found under key 'All 270 Career Profiles'.");
  process.exit(1);
}

const app = initializeApp({ apiKey, projectId, authDomain });
const db = getFirestore(app);

function normalize(profile) {
  const id = Number(profile.Career_ID || 0);
  return {
    career_id: id,
    career_name: String(profile.Career_Name || "").trim(),
    cluster: String(profile.Cluster || "").trim(),
    domain: String(profile.Domain || "").trim(),
    compatible_domains: String(profile.Compatible_Domains || "").trim(),
    work_mode: String(profile.Work_Mode || "").trim(),
    thinking_style: String(profile.Thinking_Style || "").trim(),
    risk: String(profile.Risk || "").trim(),
    impact_type: String(profile.Impact_Type || "").trim(),
    action_mode: String(profile.Action_Mode || "").trim(),
    energy_role: String(profile.Energy_Role || "").trim(),
    risk_filter: String(profile.Risk_Filter || "").trim(),
    explanation_seed: String(profile.Explanation_Seed || "").trim(),
    updated_at: new Date().toISOString(),
  };
}

async function run() {
  let imported = 0;

  for (const profile of items) {
    const normalized = normalize(profile);
    if (!normalized.career_id || !normalized.career_name) {
      continue;
    }

    const ref = doc(db, collectionName, String(normalized.career_id));
    await setDoc(ref, normalized, { merge: true });
    imported += 1;
  }

  console.log(`Imported ${imported} records into ${collectionName} using client SDK.`);
}

run().catch((error) => {
  console.error("Client import failed:", error.message);
  process.exit(1);
});
