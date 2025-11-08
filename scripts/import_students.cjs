// // scripts/import_students.js
// import fs from "fs";
// import path from "path";
// import xlsx from "xlsx";
// import { MongoClient } from "mongodb";

// const MONGODB_URI = "mongodb+srv://adithyash15_db_user:adithyash15123@cluster0.wzw6dfs.mongodb.net/resumeai?retryWrites=true&w=majority&appName=Cluster0";
// const DB_NAME = "resumeai";
// const COLLEGE = "Shree Devi Institute of Technology";

// async function main() {
//   const filePath = path.resolve("students cgpa.xlsx");

//   if (!fs.existsSync(filePath)) {
//     console.error("❌ File not found:", filePath);
//     process.exit(1);
//   }

//   const workbook = xlsx.readFile(filePath);
//   const sheet = workbook.Sheets[workbook.SheetNames[0]];
//   const rows = xlsx.utils.sheet_to_json(sheet, { defval: "" });

//   console.log(`📘 Found ${rows.length} rows in "${workbook.SheetNames[0]}"`);

//   const client = new MongoClient(MONGODB_URI);
//   await client.connect();
//   const db = client.db(DB_NAME);
//   const studentsCol = db.collection("students");

//   let added = 0;
//   let updated = 0;

//   for (const row of rows) {
//     const usn = String(row.usn || row.USN || row["Usn"] || "").trim().toUpperCase();
//     const name = String(row.name || row.Name || row["Full Name"] || "").trim() || null;
//     const cgpa = parseFloat(String(row.cgpa || row.CGPA || "").replace(",", "."));
//     if (!usn) continue;

//     const doc = {
//       usn,
//       name,
//       cgpa: isNaN(cgpa) ? null : cgpa,
//       college: COLLEGE,
//       importedAt: new Date(),
//     };

//     const res = await studentsCol.updateOne(
//       { usn },
//       { $set: doc, $setOnInsert: { createdAt: new Date() } },
//       { upsert: true }
//     );

//     if (res.upsertedCount) added++;
//     else updated++;
//   }

//   console.log(`✅ Import complete — Added: ${added}, Updated: ${updated}`);
//   await client.close();
// }

// main().catch((err) => {
//   console.error("❌ Error:", err);
//   process.exit(1);
// });

