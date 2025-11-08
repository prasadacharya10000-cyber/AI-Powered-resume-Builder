// // scripts/import-excel-to-mongo.js
// import xlsxPkg from "xlsx";
// const { readFile, utils } = xlsxPkg;

// import { MongoClient } from "mongodb";
// import dotenv from "dotenv";

// dotenv.config();

// const uri = process.env.MONGODB_URI;
// const dbName = process.env.MONGODB_DB || "collegeDb";

// if (!uri) {
//   console.error("❌ MONGODB_URI not set in .env. Set MONGODB_URI and optionally MONGODB_DB.");
//   process.exit(1);
// }

// const filePath = process.argv[2];
// if (!filePath) {
//   console.error("❌ Please provide path to Excel file, e.g.:");
//   console.error('   node ./scripts/import-excel-to-mongo.js "C:\\path\\to\\students cgpa.xlsx"');
//   process.exit(1);
// }

// console.log(`📂 Reading Excel file: ${filePath}`);

// let rows;
// try {
//   const workbook = readFile(filePath, { cellDates: true });
//   const sheetName = workbook.SheetNames[0];
//   const sheet = workbook.Sheets[sheetName];
//   rows = utils.sheet_to_json(sheet, { defval: null });
//   console.log(`ℹ️ Found ${rows.length} rows in sheet "${sheetName}"`);
// } catch (err) {
//   console.error("❌ Failed to read Excel file:", err);
//   process.exit(1);
// }

// // --- Utility functions ---
// function normalizeUsn(u) {
//   if (u === undefined || u === null) return "";
//   return String(u).trim().toUpperCase();
// }

// function parseCgpa(v) {
//   if (v === undefined || v === null || v === "") return null;
//   const n = Number(String(v).replace(",", ".").trim());
//   return Number.isFinite(n) ? n : null;
// }

// // --- Main Import Logic ---
// async function main() {
//   // ✅ FIXED: removed deprecated options
//   const client = new MongoClient(uri);

//   try {
//     await client.connect();
//     const db = client.db(dbName);
//     const col = db.collection("students");

//     const docs = rows
//       .map((r) => {
//         const lookup = (k) => {
//           const foundKey = Object.keys(r).find(
//             (rk) => String(rk).trim().toLowerCase() === String(k).trim().toLowerCase()
//           );
//           return foundKey ? r[foundKey] : undefined;
//         };

//         const rawUsn = lookup("usn") ?? lookup("roll") ?? lookup("rollno") ?? lookup("roll no");
//         const rawCgpa = lookup("cgpa") ?? lookup("gpa") ?? lookup("score");
//         const rawName = lookup("name") ?? lookup("student");

//         const usn = normalizeUsn(rawUsn);
//         if (!usn) return null;

//         return {
//           usn,
//           name: rawName ?? null,
//           cgpa: parseCgpa(rawCgpa),
//           importedAt: new Date(),
//         };
//       })
//       .filter(Boolean);

//     if (docs.length === 0) {
//       console.log("⚠️ No valid rows with USN found to import.");
//       return;
//     }

//     const ops = docs.map((doc) => ({
//       updateOne: {
//         filter: { usn: doc.usn },
//         update: { $set: doc },
//         upsert: true,
//       },
//     }));

//     console.log(`🔁 Upserting ${ops.length} records into ${dbName}.students ...`);
//     const result = await col.bulkWrite(ops, { ordered: false });
//     const upserted = (result.upsertedCount ?? 0) + (result.modifiedCount ?? 0);
//     console.log(`✅ Import complete. Upserted/Modified: ${upserted}`);
//   } catch (err) {
//     console.error("❌ Import failed:", err);
//     process.exitCode = 1;
//   } finally {
//     await client.close();
//   }
// }

// main();

// // scripts/import-excel-to-mongo.js
// import xlsxPkg from "xlsx";
// const { readFile, utils } = xlsxPkg;

// import { MongoClient } from "mongodb";
// import dotenv from "dotenv";

// dotenv.config();

// const uri = process.env.MONGODB_URI;
// const dbName = process.env.MONGODB_DB || "resumeai";

// if (!uri) {
//   console.error("❌ MONGODB_URI not set in .env. Set MONGODB_URI and optionally MONGODB_DB.");
//   process.exit(1);
// }

// const filePath = process.argv[2];
// if (!filePath) {
//   console.error("❌ Please provide path to Excel file, e.g.:");
//   console.error('   node ./scripts/import-excel-to-mongo.js "C:\\path\\to\\Shree Devi Institute of Technology.xlsx"');
//   process.exit(1);
// }

// console.log(`📂 Reading Excel file: ${filePath}`);

// let rows;
// try {
//   const workbook = readFile(filePath, { cellDates: true });
//   const sheetName = workbook.SheetNames[0];
//   const sheet = workbook.Sheets[sheetName];
//   rows = utils.sheet_to_json(sheet, { defval: null });
//   console.log(`ℹ️ Found ${rows.length} rows in sheet "${sheetName}"`);
// } catch (err) {
//   console.error("❌ Failed to read Excel file:", err);
//   process.exit(1);
// }

// // --- Utility functions ---
// function normalizeUsn(u) {
//   if (u === undefined || u === null) return "";
//   return String(u).trim().toUpperCase();
// }

// function parseCgpa(v) {
//   if (v === undefined || v === null || v === "") return null;
//   const n = Number(String(v).replace(",", ".").trim());
//   return Number.isFinite(n) ? n : null;
// }

// // best-effort name extraction: try several likely column headers
// function parseName(row) {
//   const keys = Object.keys(row || {});
//   const nameKey = keys.find(k => /name|student|full\s*name/i.test(k));
//   return nameKey ? row[nameKey] : null;
// }

// // --- Main Import Logic ---
// async function main() {
//   const client = new MongoClient(uri);

//   try {
//     await client.connect();
//     const db = client.db(dbName);
//     const col = db.collection("students");

//     const docs = rows
//       .map((r) => {
//         const lookup = (k) => {
//           const foundKey = Object.keys(r).find(
//             (rk) => String(rk).trim().toLowerCase() === String(k).trim().toLowerCase()
//           );
//           return foundKey ? r[foundKey] : undefined;
//         };

//         // try common column names for USN
//         const rawUsn = lookup("usn") ?? lookup("roll") ?? lookup("rollno") ?? lookup("roll no") ?? lookup("registration") ?? lookup("reg no");
//         const rawCgpa = lookup("cgpa") ?? lookup("gpa") ?? lookup("score") ?? lookup("percentage");
//         const rawName = parseName(r) ?? lookup("name") ?? lookup("student") ?? null;

//         const usn = normalizeUsn(rawUsn);
//         if (!usn) return null; // skip rows without usn

//         return {
//           usn,
//           name: rawName ?? null,
//           cgpa: parseCgpa(rawCgpa),
//           college: "Shree Devi Institute of Technology",
//           importedAt: new Date(),
//         };
//       })
//       .filter(Boolean);

//     if (docs.length === 0) {
//       console.log("⚠️ No valid rows with USN found to import.");
//       return;
//     }

//     const ops = docs.map((doc) => ({
//       updateOne: {
//         filter: { usn: doc.usn },
//         update: { $set: doc },
//         upsert: true,
//       },
//     }));

//     console.log(`🔁 Upserting ${ops.length} records into ${dbName}.students ...`);
//     const result = await col.bulkWrite(ops, { ordered: false });
//     const upserted = (result.upsertedCount ?? 0) + (result.modifiedCount ?? 0);
//     console.log(`✅ Import complete. Upserted/Modified: ${upserted}`);
//   } catch (err) {
//     console.error("❌ Import failed:", err);
//     process.exitCode = 1;
//   } finally {
//     await client.close();
//   }
// }

// main();


// scripts/import-excel-to-mongo.js
import xlsxPkg from "xlsx";
const { readFile, utils } = xlsxPkg;

import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "resumeai";

if (!uri) {
  console.error("❌ MONGODB_URI not set in .env. Set MONGODB_URI and optionally MONGODB_DB.");
  process.exit(1);
}

const filePath = process.argv[2];
if (!filePath) {
  console.error("❌ Please provide path to Excel file, e.g.:");
  console.error('   node ./scripts/import-excel-to-mongo.js "C:\\path\\to\\Shree Devi Institute of Technology.xlsx"');
  process.exit(1);
}

console.log(`📂 Reading Excel file: ${filePath}`);

let rows;
let sheetName;
try {
  const workbook = readFile(filePath, { cellDates: true });
  sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  rows = utils.sheet_to_json(sheet, { defval: null });
  console.log(`ℹ️ Found ${rows.length} rows in sheet "${sheetName}"`);
} catch (err) {
  console.error("❌ Failed to read Excel file:", err);
  process.exit(1);
}

// debug: log keys found in first row (headers)
if (rows.length > 0) {
  const sampleKeys = Object.keys(rows[0]);
  console.log("🔎 Detected column headers (first row keys):", sampleKeys);
  console.log("🔎 Sample first 3 rows (raw):", rows.slice(0, 3));
} else {
  console.log("⚠️ No rows detected in sheet — check that your data is in the first sheet and contains a header row.");
}

// Utility helpers
function normalizeUsn(u) {
  if (u === undefined || u === null) return "";
  return String(u).trim().toUpperCase();
}

function parseCgpa(v) {
  if (v === undefined || v === null || v === "") return null;
  const n = Number(String(v).replace(",", ".").trim());
  return Number.isFinite(n) ? n : null;
}

function findKeyIgnoreCase(obj, pattern) {
  const keys = Object.keys(obj || {});
  const re = new RegExp(pattern, "i");
  return keys.find(k => re.test(k));
}

function parseNameFromRow(row) {
  if (!row || Object.keys(row).length === 0) return null;

  // common single column name variants
  const singleNameKeyCandidates = [
    "full name", "name", "student name", "candidate name", "applicant name",
    "student", "studentname", "candidate", "applicant", "fullname"
  ];
  for (const cand of singleNameKeyCandidates) {
    const key = findKeyIgnoreCase(row, `^\\s*${cand}\\s*$`);
    if (key && row[key]) return String(row[key]).trim();
  }

  // flexible find: try any header containing 'name'
  const anyNameKey = Object.keys(row).find(k => /name/i.test(k));
  if (anyNameKey && row[anyNameKey]) return String(row[anyNameKey]).trim();

  // first + last name join
  const firstKey = findKeyIgnoreCase(row, "^first\\s*name$") || findKeyIgnoreCase(row, "first");
  const lastKey = findKeyIgnoreCase(row, "^last\\s*name$") || findKeyIgnoreCase(row, "last|surname|family");
  if (firstKey && lastKey && (row[firstKey] || row[lastKey])) {
    const fn = row[firstKey] ? String(row[firstKey]).trim() : "";
    const ln = row[lastKey] ? String(row[lastKey]).trim() : "";
    const combined = `${fn} ${ln}`.trim();
    if (combined) return combined;
  }

  // Try common alternatives: 'given name' + 'surname' etc.
  const givenKey = findKeyIgnoreCase(row, "given");
  const surKey = findKeyIgnoreCase(row, "sur|family|surname");
  if (givenKey && surKey && (row[givenKey] || row[surKey])) {
    return `${String(row[givenKey] ?? "").trim()} ${String(row[surKey] ?? "").trim()}`.trim();
  }

  // fallback: sometimes name is split across two unknown headers: choose the first non-empty string-looking column that isn't numeric or 'usn'/'cgpa'
  const candidates = Object.keys(row).filter(k => {
    const lk = k.toLowerCase();
    return !/usn|roll|cgpa|gpa|score|percentage|reg/i.test(lk);
  });
  for (const k of candidates) {
    const v = row[k];
    if (v && typeof v === "string" && v.trim().length > 1 && /\D/.test(v)) {
      return String(v).trim();
    }
  }

  return null;
}

// Main import mapping
const docs = rows.map((r) => {
  const lookup = (k) => {
    const foundKey = Object.keys(r).find(
      (rk) => String(rk).trim().toLowerCase() === String(k).trim().toLowerCase()
    );
    return foundKey ? r[foundKey] : undefined;
  };

  const rawUsn = lookup("usn") ?? lookup("roll") ?? lookup("rollno") ?? lookup("roll no") ?? lookup("registration") ?? lookup("reg no");
  const rawCgpa = lookup("cgpa") ?? lookup("gpa") ?? lookup("score") ?? lookup("percentage");
  const rawName = parseNameFromRow(r);

  const usn = normalizeUsn(rawUsn);
  if (!usn) return null; // skip row if no identifier

  return {
    usn,
    name: rawName ?? null,
    cgpa: parseCgpa(rawCgpa),
    college: "Shree Devi Institute of Technology",
    importedAt: new Date(),
    // keep original row (optional for debugging) - comment this out for smaller docs
    _raw: undefined // set to r if you want to store raw row; removed by default to avoid big documents
  };
}).filter(Boolean);

// show a preview of the first upsert docs so you can check name mapping
console.log("🔁 Preview first 5 documents to upsert:", docs.slice(0, 5));

if (docs.length === 0) {
  console.log("⚠️ No valid rows (USN missing). Nothing to import.");
  process.exit(0);
}

async function upsertDocs() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("students");

    const ops = docs.map((doc) => ({
      updateOne: {
        filter: { usn: doc.usn },
        update: { $set: doc },
        upsert: true,
      },
    }));

    console.log(`🔁 Upserting ${ops.length} records into ${dbName}.students ...`);
    const result = await col.bulkWrite(ops, { ordered: false });
    console.log("✅ Import summary:", {
      insertedCount: result.insertedCount ?? 0,
      upsertedCount: result.upsertedCount ?? 0,
      modifiedCount: result.modifiedCount ?? 0,
    });
  } catch (err) {
    console.error("❌ Import failed:", err);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

upsertDocs();
