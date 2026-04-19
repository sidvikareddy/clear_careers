import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import dotenv from "dotenv";
import { applicationDefault, cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

dotenv.config({ path: path.resolve(".env") });

const fileArg = process.argv.find((arg) => arg.startsWith("--file="));
const collectionArg = process.argv.find((arg) => arg.startsWith("--collection="));
const projectArg = process.argv.find((arg) => arg.startsWith("--project="));
const dryRun = process.argv.includes("--dry-run");

const sourceFilePath = fileArg
  ? fileArg.slice("--file=".length)
  : path.resolve("public", "data", "ClearCareers_270_Career_Profiles_COMPLETE.json");

const collectionName = collectionArg
  ? collectionArg.slice("--collection=".length)
  : "career_profiles";

const targetProjectId = projectArg
  ? projectArg.slice("--project=".length)
  : String(process.env.GOOGLE_CLOUD_PROJECT || "").trim();

function readJsonFile(filePath) {
  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`JSON file not found: ${resolved}`);
  }

  const rawText = fs.readFileSync(resolved, "utf-8");
  let parsed;

  try {
    parsed = JSON.parse(rawText);
  } catch (error) {
    throw new Error(`Invalid JSON in ${resolved}: ${error.message}`);
  }

  const profiles = parsed?.["All 270 Career Profiles"];
  if (!Array.isArray(profiles)) {
    throw new Error("Expected root key 'All 270 Career Profiles' with an array value.");
  }

  return profiles;
}

function normalizeProfile(profile) {
  const id = Number(profile.Career_ID || 0);

  return {
    career_id: Number.isFinite(id) ? id : 0,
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

function getAdminCredential() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    try {
      const json = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
      return cert(json);
    } catch {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.");
    }
  }

  if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
    const servicePath = path.resolve(process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
    if (!fs.existsSync(servicePath)) {
      throw new Error(`FIREBASE_SERVICE_ACCOUNT_PATH file not found: ${servicePath}`);
    }

    const json = JSON.parse(fs.readFileSync(servicePath, "utf-8"));
    return cert(json);
  }

  return applicationDefault();
}

async function uploadProfiles(profiles) {
  initializeApp({
    credential: getAdminCredential(),
    ...(targetProjectId ? { projectId: targetProjectId } : {}),
  });
  const db = getFirestore();
  const batchSize = 400;

  console.log(`Firestore target project: ${db.projectId || "unknown"}`);

  for (let index = 0; index < profiles.length; index += batchSize) {
    const chunk = profiles.slice(index, index + batchSize);
    const batch = db.batch();

    for (const profile of chunk) {
      const docId = String(profile.career_id || profile.career_name).trim();
      if (!docId) {
        continue;
      }

      const ref = db.collection(collectionName).doc(docId);
      batch.set(ref, profile, { merge: true });
    }

    await batch.commit();
  }
}

async function run() {
  const profiles = readJsonFile(sourceFilePath)
    .map(normalizeProfile)
    .filter((profile) => profile.career_id > 0 && profile.career_name);

  if (!profiles.length) {
    throw new Error("No valid career profiles found in source JSON.");
  }

  if (dryRun) {
    console.log(`Dry run: ${profiles.length} profiles parsed.`);
    console.log(`Target collection: ${collectionName}`);
    console.log(`Target project: ${targetProjectId || "(credential default project)"}`);
    console.log(`Source file: ${path.resolve(sourceFilePath)}`);
    return;
  }

  await uploadProfiles(profiles);
  console.log(`Imported ${profiles.length} profiles into Firestore collection '${collectionName}'.`);
}

run().catch((error) => {
  console.error("JSON import failed:", error.message);
  process.exit(1);
});
