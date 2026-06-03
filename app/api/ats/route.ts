//corrected 
// app/api/ats/route.ts
import { NextResponse } from "next/server";

/* ================= TECH SKILL WHITELIST ================= */
/**
 * ONLY these words are considered skills.
 * Everything else is ignored.
 */
const TECH_SKILLS = [
  // Programming
  "python", "java", "c++", "c", "javascript", "typescript",

  // Frameworks
  "next.js", "react", "node.js", "express",

  // Web
  "full stack", "frontend", "backend",

  // Cloud & DevOps
  "devops", "docker", "kubernetes",
  "ci/cd", "git", "linux",
  "aws", "gcp", "azure",

  // Systems
  "distributed systems", "microservices",
  "cloud computing", "apis",

  // CS fundamentals
  "data structures", "algorithms", "oop",

  // Other
  "blockchain", "machine learning"
];

/* ================= HELPERS ================= */

function normalize(text: string): string {
  return (text || "")
    .toLowerCase()
    .replace(/[^\w\s.+/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extract ONLY skills that exist in TECH_SKILLS
 */
function extractSkills(text: string): string[] {
  const norm = normalize(text);
  const found = new Set<string>();

  for (const skill of TECH_SKILLS) {
    if (norm.includes(skill)) {
      found.add(skill);
    }
  }
  return Array.from(found);
}

/* ================= EDUCATION ================= */

function extractEducation(text: string): string | null {
  const m = /(be|b\.e|btech|b\.tech|bsc|msc|bca|mca|bcom)/i.exec(text);
  return m ? m[0].toUpperCase() : null;
}

/* ================= CGPA ================= */
/**
 * ONLY valid if explicitly written as CGPA
 * Example: CGPA: 8.8
 */
function extractCGPA(text: string): number | null {
  const m = /cgpa\s*[:\-]?\s*(\d(\.\d{1,2})?)/i.exec(text);
  return m ? Number(m[1]) : null;
}

/* ================= EXPERIENCE ================= */

function extractExperience(text: string): number {
  const m = /(\d{1,2})\s*(years|yrs|year)/i.exec(text);
  return m ? Number(m[1]) : 0;
}

/* ================= COSINE SIMILARITY ================= */

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  if (!magA || !magB) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

/* ================= RECOMMENDATIONS ================= */
/**
 * ONLY for missing skills
 */
function recommendForMissingSkills(missingSkills: string[]) {
  return missingSkills.map(skill => ({
    skill,
    courses: [
      {
        title: `${skill} Full Course (Udemy)`,
        url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(skill)}`
      },
      {
        title: `${skill} Specialization (Coursera)`,
        url: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}`
      }
    ],
    youtube: {
      title: `${skill} Full Course`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skill + " full course")}`
    },
    project: `Build a real-world project using ${skill}`
  }));
}

/* ================= ROUTE ================= */

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const jobDescription = String(formData.get("jobDescription") || "");
    const resumeText = String(formData.get("resumeText") || "");

    if (!jobDescription || !resumeText) {
      return NextResponse.json(
        { error: "Job Description and Resume are required" },
        { status: 400 }
      );
    }

    /* ---------- SKILL EXTRACTION ---------- */
    const resumeSkills = extractSkills(resumeText);   // ALL resume skills
    const jdSkills = extractSkills(jobDescription);   // ONLY JD skills

    const matchedSkills = jdSkills.filter(s =>
      resumeSkills.includes(s)
    );

    const missingSkills = jdSkills.filter(s =>
      !resumeSkills.includes(s)
    );

    /* ---------- SCORING (JD-based) ---------- */
    const skillMatchRatio =
      jdSkills.length === 0 ? 0 : matchedSkills.length / jdSkills.length;

    const resumeVector = jdSkills.map(s => resumeSkills.includes(s) ? 1 : 0);
    const jdVector = jdSkills.map(() => 1);

    const semanticScore = cosineSimilarity(resumeVector, jdVector);

    const finalScore = Math.round(
      skillMatchRatio * 70 + semanticScore * 30
    );

    /* ---------- OTHER EXTRACTION ---------- */
    const education = extractEducation(resumeText);
    const cgpa = extractCGPA(resumeText);
    const experience = extractExperience(resumeText);

    /* ---------- RECOMMENDATIONS ---------- */
    const recommendations = recommendForMissingSkills(missingSkills);

    return NextResponse.json({
      score: finalScore,
      breakdown: {
        skillsMatch: Math.round(skillMatchRatio * 100),
        semanticSimilarity: Math.round(semanticScore * 100)
      },
      detected: {
        resumeSkills,      // ALL resume skills
        jobSkills: jdSkills,
        matchedSkills,
        missingSkills,
        education,
        cgpa,
        experience
      },
      recommendations
    });

  } catch (err: any) {
    console.error("ATS ERROR:", err);
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}


