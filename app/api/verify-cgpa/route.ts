// import { NextResponse } from "next/server";
// import { MongoClient } from "mongodb";

// const MONGODB_URI = process.env.MONGODB_URI!;
// const DB_NAME = process.env.MONGODB_DB || "resumeai";

// let cachedClient: MongoClient | null = null;

// async function getClient() {
//   if (cachedClient) return cachedClient;
//   const client = new MongoClient(MONGODB_URI);
//   await client.connect();
//   cachedClient = client;
//   return client;
// }

// export async function POST(req: Request) {
//   try {
//     const { usn, cgpa } = await req.json();

//     if (!usn) return NextResponse.json({ valid: false, message: "Missing USN" });
//     if (!cgpa) return NextResponse.json({ valid: false, message: "Missing CGPA" });

//     const client = await getClient();
//     const db = client.db(DB_NAME);
//     const col = db.collection("students");

//     const normalizedUsn = String(usn).trim().toUpperCase();
//     const student = await col.findOne({ usn: normalizedUsn });

//     if (!student) return NextResponse.json({ valid: false, message: "Student not found" });

//     const official = Number(student.cgpa);
//     const provided = Number(String(cgpa).replace(",", ".").trim());
//     const EPS = 0.05;

//     if (Math.abs(official - provided) <= EPS)
//       return NextResponse.json({ valid: true, officialCgpa: official });
//     else
//       return NextResponse.json({
//         valid: false,
//         officialCgpa: official,
//         message: `Mismatch — official CGPA is ${official}`,
//       });
//   } catch (err: any) {
//     console.error("verify-cgpa error:", err);
//     return NextResponse.json({ valid: false, message: err.message ?? "Server error" });
//   }
// }

// // app/api/verify-cgpa/route.ts
// import { NextResponse } from "next/server";
// import { MongoClient } from "mongodb";

// const MONGODB_URI = process.env.MONGODB_URI!;
// const DB_NAME = process.env.MONGODB_DB || "resumeai";

// let cachedClient: MongoClient | null = null;
// async function getClient() {
//   if (cachedClient) return cachedClient;
//   const client = new MongoClient(MONGODB_URI);
//   await client.connect();
//   cachedClient = client;
//   return client;
// }

// /* normalize name for matching: lowercase, remove punctuation, split tokens */
// function normalizeName(s?: string) {
//   if (!s) return "";
//   return s
//     .toLowerCase()
//     .replace(/[^\w\s]/g, " ")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// /* token-based name matching:
//    returns true if providedName tokens sufficiently overlap with storedName tokens.
//    requireMatchFraction e.g. 0.6 means at least 60% of provided tokens must be present in stored tokens.
// */
// function nameMatches(storedNameRaw: string | undefined, providedNameRaw: string | undefined, requireMatchFraction = 0.6) {
//   const s = normalizeName(storedNameRaw);
//   const p = normalizeName(providedNameRaw);
//   if (!s || !p) return false;

//   const stored = Array.from(new Set(s.split(" ").filter(Boolean)));
//   const provided = Array.from(new Set(p.split(" ").filter(Boolean)));

//   if (provided.length === 0) return false;

//   // count how many provided tokens exist in stored tokens
//   let matchCount = 0;
//   for (const tok of provided) {
//     if (stored.includes(tok)) matchCount++;
//   }

//   const fraction = matchCount / provided.length;
//   return fraction >= requireMatchFraction;
// }

// export async function POST(req: Request) {
//   try {
//     const body = await req.json().catch(() => ({}));
//     const usnRaw = (body?.usn || "").toString().trim();
//     const nameRaw = (body?.name || "").toString().trim();
//     const cgpaRaw = body?.cgpa;

//     if (!usnRaw) return NextResponse.json({ valid: false, message: "Missing USN" }, { status: 400 });
//     if (cgpaRaw === undefined || cgpaRaw === null || String(cgpaRaw).trim() === "") return NextResponse.json({ valid: false, message: "Missing CGPA" }, { status: 400 });
//     if (!nameRaw) return NextResponse.json({ valid: false, message: "Missing full name (required for verification)" }, { status: 400 });

//     const client = await getClient();
//     const db = client.db(DB_NAME);
//     const col = db.collection("students");

//     const normalizedUsn = usnRaw.toUpperCase();

//     // fetch student by USN
//     const student = await col.findOne({ usn: normalizedUsn });

//     if (!student) {
//       return NextResponse.json({ valid: false, message: "Student not found for provided USN" }, { status: 404 });
//     }

//     // stored name in DB - try common fields
//     const storedName =
//       (student.name && String(student.name)) ||
//       (student.fullName && String(student.fullName)) ||
//       (student.studentName && String(student.studentName)) ||
//       "";

//     // Compare names conservatively (token overlap)
//     const matchedName = nameMatches(storedName, nameRaw, 0.6); // require >=60% provided tokens to match

//     if (!matchedName) {
//       return NextResponse.json({
//         valid: false,
//         message: "Name does not match college records. Verification failed.",
//         storedNameHint: storedName ? String(storedName).slice(0, 60) : null
//       }, { status: 403 });
//     }

//     // Compare CGPA numerically (allow small epsilon)
//     const official = Number(student.cgpa);
//     const provided = Number(String(cgpaRaw).replace(",", ".").trim());
//     const EPS = 0.05;

//     if (isNaN(official)) {
//       return NextResponse.json({ valid: false, message: "Official CGPA missing in college records" }, { status: 500 });
//     }

//     if (Math.abs(official - provided) <= EPS) {
//       return NextResponse.json({ valid: true, officialCgpa: official });
//     } else {
//       return NextResponse.json({
//         valid: false,
//         officialCgpa: official,
//         message: `CGPA mismatch — official CGPA is ${official}`
//       }, { status: 200 });
//     }
//   } catch (err: any) {
//     console.error("verify-cgpa error:", err);
//     return NextResponse.json({ valid: false, message: String(err?.message || err) }, { status: 500 });
//   }
// }

// app/api/verify-cgpa/route.ts
import { NextResponse } from "next/server";
import { MongoClient, ObjectId } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI!;
const DB_NAME = process.env.MONGODB_DB || "resumeai";

let cachedClient: MongoClient | null = null;
async function getClient() {
  if (cachedClient) return cachedClient;
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  cachedClient = client;
  return client;
}

function normalizeName(s?: string) {
  if (!s) return "";
  return s
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function nameMatches(storedNameRaw: string | undefined, providedNameRaw: string | undefined, requireMatchFraction = 0.6) {
  const s = normalizeName(storedNameRaw);
  const p = normalizeName(providedNameRaw);
  if (!s || !p) return false;

  const stored = Array.from(new Set(s.split(" ").filter(Boolean)));
  const provided = Array.from(new Set(p.split(" ").filter(Boolean)));

  if (provided.length === 0) return false;

  let matchCount = 0;
  for (const tok of provided) {
    if (stored.includes(tok)) matchCount++;
  }

  const fraction = matchCount / provided.length;
  return fraction >= requireMatchFraction;
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const usnRaw = (body?.usn || "").toString().trim();
    const nameRaw = (body?.name || "").toString().trim();
    const cgpaRaw = body?.cgpa;
    const resumeId = body?.resumeId; // optional

    if (!usnRaw) return NextResponse.json({ valid: false, message: "Missing USN" }, { status: 400 });
    if (cgpaRaw === undefined || cgpaRaw === null || String(cgpaRaw).trim() === "") return NextResponse.json({ valid: false, message: "Missing CGPA" }, { status: 400 });
    if (!nameRaw) return NextResponse.json({ valid: false, message: "Missing full name (required for verification)" }, { status: 400 });

    const client = await getClient();
    const db = client.db(DB_NAME);
    const studentsCol = db.collection("students");
    const resumesCol = db.collection("resumes");

    const normalizedUsn = usnRaw.toUpperCase();

    // fetch student by USN
    const student = await studentsCol.findOne({ usn: normalizedUsn });

    if (!student) {
      if (resumeId) {
        try {
          await resumesCol.updateOne(
            { _id: typeof resumeId === "string" ? new ObjectId(resumeId) : resumeId },
            { $set: { cgpaVerified: false }, $unset: { cgpa: "" } }
          );
        } catch (e) {}
      }
      return NextResponse.json({ valid: false, message: "Student not found for provided USN" }, { status: 404 });
    }

    const storedName =
      (student.name && String(student.name)) ||
      (student.fullName && String(student.fullName)) ||
      (student.studentName && String(student.studentName)) ||
      "";

    const matchedName = nameMatches(storedName, nameRaw, 0.6);

    if (!matchedName) {
      if (resumeId) {
        try {
          await resumesCol.updateOne(
            { _id: typeof resumeId === "string" ? new ObjectId(resumeId) : resumeId },
            { $set: { cgpaVerified: false }, $unset: { cgpa: "" } }
          );
        } catch (e) {}
      }
      return NextResponse.json({
        valid: false,
        message: "Name does not match college records. Verification failed.",
        storedNameHint: storedName ? String(storedName).slice(0, 60) : null
      }, { status: 403 });
    }

    const official = Number(student.cgpa);
    const provided = Number(String(cgpaRaw).replace(",", ".").trim());
    const EPS = 0.05;

    if (isNaN(official)) {
      return NextResponse.json({ valid: false, message: "Official CGPA missing in college records" }, { status: 500 });
    }

    if (Math.abs(official - provided) <= EPS) {
      // success -> persist cgpa and mark verified (if resumeId provided)
      if (resumeId) {
        try {
          await resumesCol.updateOne(
            { _id: typeof resumeId === "string" ? new ObjectId(resumeId) : resumeId },
            { $set: { cgpa: official, cgpaVerified: true } },
            { upsert: false }
          );
        } catch (e) {
          console.error("Failed to persist cgpa verification:", e);
        }
      }
      return NextResponse.json({ valid: true, officialCgpa: official });
    } else {
      // mismatch -> clear cgpa and mark unverified (if resumeId provided)
      if (resumeId) {
        try {
          await resumesCol.updateOne(
            { _id: typeof resumeId === "string" ? new ObjectId(resumeId) : resumeId },
            { $set: { cgpaVerified: false }, $unset: { cgpa: "" } },
            { upsert: false }
          );
        } catch (e) {
          console.error("Failed to clear cgpa after mismatch:", e);
        }
      }
      return NextResponse.json({
        valid: false,
        officialCgpa: official,
        message: `CGPA mismatch — official CGPA is ${official}`
      }, { status: 200 });
    }
  } catch (err: any) {
    console.error("verify-cgpa error:", err);
    return NextResponse.json({ valid: false, message: String(err?.message || err) }, { status: 500 });
  }
}





