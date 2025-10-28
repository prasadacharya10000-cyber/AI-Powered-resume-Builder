// scripts/import-excel-to-mongo.js
import xlsxPkg from "xlsx";
const { readFile, utils } = xlsxPkg;

import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "collegeDb";

if (!uri) {
  console.error("❌ MONGODB_URI not set in .env. Set MONGODB_URI and optionally MONGODB_DB.");
  process.exit(1);
}

const filePath = process.argv[2];
if (!filePath) {
  console.error("❌ Please provide path to Excel file, e.g.:");
  console.error('   node ./scripts/import-excel-to-mongo.js "C:\\path\\to\\students cgpa.xlsx"');
  process.exit(1);
}

console.log(`📂 Reading Excel file: ${filePath}`);

let rows;
try {
  const workbook = readFile(filePath, { cellDates: true });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  rows = utils.sheet_to_json(sheet, { defval: null });
  console.log(`ℹ️ Found ${rows.length} rows in sheet "${sheetName}"`);
} catch (err) {
  console.error("❌ Failed to read Excel file:", err);
  process.exit(1);
}

// --- Utility functions ---
function normalizeUsn(u) {
  if (u === undefined || u === null) return "";
  return String(u).trim().toUpperCase();
}

function parseCgpa(v) {
  if (v === undefined || v === null || v === "") return null;
  const n = Number(String(v).replace(",", ".").trim());
  return Number.isFinite(n) ? n : null;
}

// --- Main Import Logic ---
async function main() {
  // ✅ FIXED: removed deprecated options
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("students");

    const docs = rows
      .map((r) => {
        const lookup = (k) => {
          const foundKey = Object.keys(r).find(
            (rk) => String(rk).trim().toLowerCase() === String(k).trim().toLowerCase()
          );
          return foundKey ? r[foundKey] : undefined;
        };

        const rawUsn = lookup("usn") ?? lookup("roll") ?? lookup("rollno") ?? lookup("roll no");
        const rawCgpa = lookup("cgpa") ?? lookup("gpa") ?? lookup("score");
        const rawName = lookup("name") ?? lookup("student");

        const usn = normalizeUsn(rawUsn);
        if (!usn) return null;

        return {
          usn,
          name: rawName ?? null,
          cgpa: parseCgpa(rawCgpa),
          importedAt: new Date(),
        };
      })
      .filter(Boolean);

    if (docs.length === 0) {
      console.log("⚠️ No valid rows with USN found to import.");
      return;
    }

    const ops = docs.map((doc) => ({
      updateOne: {
        filter: { usn: doc.usn },
        update: { $set: doc },
        upsert: true,
      },
    }));

    console.log(`🔁 Upserting ${ops.length} records into ${dbName}.students ...`);
    const result = await col.bulkWrite(ops, { ordered: false });
    const upserted = (result.upsertedCount ?? 0) + (result.modifiedCount ?? 0);
    console.log(`✅ Import complete. Upserted/Modified: ${upserted}`);
  } catch (err) {
    console.error("❌ Import failed:", err);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

main();

