import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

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

export async function POST(req: Request) {
  try {
    const { usn, cgpa } = await req.json();

    if (!usn) return NextResponse.json({ valid: false, message: "Missing USN" });
    if (!cgpa) return NextResponse.json({ valid: false, message: "Missing CGPA" });

    const client = await getClient();
    const db = client.db(DB_NAME);
    const col = db.collection("students");

    const normalizedUsn = String(usn).trim().toUpperCase();
    const student = await col.findOne({ usn: normalizedUsn });

    if (!student) return NextResponse.json({ valid: false, message: "Student not found" });

    const official = Number(student.cgpa);
    const provided = Number(String(cgpa).replace(",", ".").trim());
    const EPS = 0.05;

    if (Math.abs(official - provided) <= EPS)
      return NextResponse.json({ valid: true, officialCgpa: official });
    else
      return NextResponse.json({
        valid: false,
        officialCgpa: official,
        message: `Mismatch — official CGPA is ${official}`,
      });
  } catch (err: any) {
    console.error("verify-cgpa error:", err);
    return NextResponse.json({ valid: false, message: err.message ?? "Server error" });
  }
}
