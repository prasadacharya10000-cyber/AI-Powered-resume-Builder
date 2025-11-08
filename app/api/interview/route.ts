// app/api/interview/route.ts
import { NextResponse } from "next/server";
import path from "path";
import mammoth from "mammoth";

/**
 * Interview route:
 * - Accepts multipart/form-data (resumeFile, resumeText, jobDescription, areas[], companyName, numQuestions)
 * - Extracts explicit job position from Job Description (prefers list items like "1. Software Engineer — Google")
 * - Queries YouTube Data API v3 for videos about that job position (interview/tutorial/course)
 * - Falls back to local VIDEO_MAP and LOCAL_COURSES mapping for courses if YouTube fails
 */

async function extractTextFromBuffer(buffer: Buffer, mimeType?: string, filename?: string) {
  const ext = (filename ? path.extname(filename).toLowerCase() : "") || (mimeType === "application/pdf" ? ".pdf" : "");
  try {
    if (ext === ".pdf" || mimeType === "application/pdf") {
      const pdfMod: any = await import("pdf-parse");
      const pdfFn = pdfMod.default ?? pdfMod;
      const parsed = await pdfFn(buffer);
      return parsed?.text || "";
    } else if (ext === ".docx" || mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      const res = await mammoth.extractRawText({ buffer });
      return res.value || "";
    } else {
      return buffer.toString("utf-8") || "";
    }
  } catch (e) {
    console.error("extractTextFromBuffer error:", e);
    return "";
  }
}

/* ----- Helpers to parse job positions from Job Description ----- */

/**
 * Given a job description text, attempt to extract explicit job position lines.
 * It returns an array of extracted position phrases (normalized).
 *
 * Strategies:
 * - Look for numbered/bulleted lines: "1. Software Engineer — Google" or "1) Software Engineer"
 * - Look for lines that contain a known role token (software engineer, front-end developer, etc.)
 * - If none found, return empty array
 */
const KNOWN_ROLE_TOKENS = [
  "software engineer","front-end developer","front end developer","front end engineer","front-end engineer",
  "back-end developer","back end developer","back end engineer","full stack developer","full-stack developer",
  "cloud engineer","devops engineer","ai engineer","data scientist","cybersecurity engineer","ui/ux designer",
  "ui/ux engineer","ui ux designer","data engineer","machine learning engineer","game developer","technical support engineer",
  "mechanical design engineer","production engineer","quality control engineer","civil site engineer","structural engineer",
  "electrical design engineer","instrumentation engineer","automobile engineer","hvac design engineer","electrical maintenance engineer",
  "quality assurance engineer","robotics engineer","iot engineer","embedded systems engineer","blockchain developer",
  "automation engineer","drone engineer","cloud architect","network engineer","cloud security engineer",
  "product manager","business analyst","sales engineer","scientist engineer","research engineer","r&d engineer",
  "graduate engineer trainee","intern ai/ml","mechanical intern","frontend","backend","fullstack"
];

function normalizeText(s: string) {
  return String(s || "").replace(/\u200B/g, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
}

function extractPositionsFromJD(jd: string): string[] {
  if (!jd) return [];
  const text = normalizeText(jd);
  const lines = text.split(/\n/).map(l => l.trim()).filter(Boolean);

  const candidates: string[] = [];

  // Strategy A: numbered lines like "1. Software Engineer — Google" or "1) Software Engineer - Google"
  for (const ln of lines) {
    const m = ln.match(/^\s*\d+[\).:-]?\s*(.+)$/);
    const lineBody = m ? m[1].trim() : ln;
    // try to strip company after dash/em-dash or comma
    const pos = lineBody.split(/[-—–,|@]/)[0].trim();
    if (pos.length > 1) {
      // check if contains a known role token
      const low = pos.toLowerCase();
      for (const token of KNOWN_ROLE_TOKENS) {
        if (low.includes(token)) {
          candidates.push(pos);
          break;
        }
      }
    }
  }

  // Strategy B: if no numbered lines matched, scan entire JD for known tokens and extract small phrase around token
  if (candidates.length === 0) {
    const jdLower = text.toLowerCase();
    for (const token of KNOWN_ROLE_TOKENS) {
      const idx = jdLower.indexOf(token);
      if (idx >= 0) {
        // take surrounding phrase up to 6-8 words
        const window = 60;
        const start = Math.max(0, idx - window);
        const snippet = text.slice(start, idx + token.length + window);
        // now isolate a short phrase by splitting on punctuation
        const parts = snippet.split(/[;\n.]/).map(p => p.trim()).filter(Boolean);
        if (parts.length > 0) {
          const chosen = parts.find(p => p.toLowerCase().includes(token)) || parts[0];
          candidates.push(chosen.replace(/\s{2,}/g, " ").trim());
        } else {
          candidates.push(token);
        }
      }
    }
  }

  // dedupe and return
  const uniq = Array.from(new Set(candidates.map(s => s.replace(/^[\-\–\—\s]+|[\-\–\—\s]+$/g,""))));
  return uniq;
}

/* ----- YouTube helper ----- */

async function searchYouTubeVideos(query: string, maxResults = 6) {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return null;
  try {
    const encoded = encodeURIComponent(query);
    const max = Math.min(12, Math.max(1, maxResults));
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=${max}&q=${encoded}&key=${apiKey}`;
    const controller = new AbortController();
    const timeout = Number(process.env.YOUTUBE_API_TIMEOUT_MS || 4500);
    const t = setTimeout(() => controller.abort(), timeout);
    const res = await fetch(url, { method: "GET", signal: controller.signal });
    clearTimeout(t);
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      console.warn("YouTube API non-ok:", res.status, txt);
      return null;
    }
    const json = await res.json().catch(() => null);
    if (!json || !Array.isArray(json.items)) return null;
    const out: { title: string; url: string; thumbnail?: string }[] = [];
    for (const it of json.items.slice(0, max)) {
      const snip = it.snippet || {};
      const title = String(snip.title || "Untitled");
      const videoId = it.id?.videoId || (it.id && it.id.videoId) || null;
      const thumb = snip.thumbnails?.high?.url || snip.thumbnails?.default?.url || null;
      if (videoId) out.push({ title, url: `https://www.youtube.com/watch?v=${videoId}`, thumbnail: thumb || undefined });
    }
    return out.length > 0 ? out : null;
  } catch (e) {
    console.warn("searchYouTubeVideos error:", e);
    return null;
  }
}

/* ----- Local fallback videos and courses ----- */

const VIDEO_MAP: Record<string, { title: string; url: string; thumbnail?: string }[]> = {
  software: [
    { title: "Software Engineering - Full Course", url: "https://www.youtube.com/watch?v=AjW5b6H5uVg", thumbnail: "https://img.youtube.com/vi/AjW5b6H5uVg/hqdefault.jpg" },
    { title: "Software Engineer Interview Questions", url: "https://www.youtube.com/watch?v=8Dd7KRpKeaE", thumbnail: "https://img.youtube.com/vi/8Dd7KRpKeaE/hqdefault.jpg" }
  ],
  frontend: [
    { title: "React JS Crash Course - Traversy", url: "https://www.youtube.com/watch?v=w7ejDZ8SWv8", thumbnail: "https://img.youtube.com/vi/w7ejDZ8SWv8/hqdefault.jpg" },
    { title: "Front End Developer Interview Questions", url: "https://www.youtube.com/watch?v=4UZrsTqkcW4", thumbnail: "https://img.youtube.com/vi/4UZrsTqkcW4/hqdefault.jpg" }
  ],
  backend: [
    { title: "Node.js Crash Course - Traversy", url: "https://www.youtube.com/watch?v=fBNz5xF-Kx4", thumbnail: "https://img.youtube.com/vi/fBNz5xF-Kx4/hqdefault.jpg" },
    { title: "Back End Developer Interview Questions", url: "https://www.youtube.com/watch?v=RLtyhwFtXQA", thumbnail: "https://img.youtube.com/vi/RLtyhwFtXQA/hqdefault.jpg" }
  ],
  devops: [
    { title: "DevOps Tutorial for Beginners", url: "https://www.youtube.com/watch?v=3c-iBn73dDE", thumbnail: "https://img.youtube.com/vi/3c-iBn73dDE/hqdefault.jpg" }
  ],
  data: [
    { title: "Data Science Full Course", url: "https://www.youtube.com/watch?v=ua-C7uCUrDw", thumbnail: "https://img.youtube.com/vi/ua-C7uCUrDw/hqdefault.jpg" }
  ],
  default: [
    { title: "CS50 2023 - Full Harvard course", url: "https://www.youtube.com/watch?v=8mAITcNt710", thumbnail: "https://img.youtube.com/vi/8mAITcNt710/hqdefault.jpg" }
  ]
};

const COURSE_MAP: Record<string, { title: string; url: string }[]> = {
  software: [
    { title: "CS50's Introduction to Computer Science (Harvard)", url: "https://www.edx.org/course/cs50s-introduction-to-computer-science" }
  ],
  frontend: [
    { title: "React - The Complete Guide (Udemy)", url: "https://www.udemy.com/course/react-the-complete-guide/" }
  ],
  backend: [
    { title: "Node.js, Express, MongoDB & More: The Complete Bootcamp (Udemy)", url: "https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/" }
  ],
  devops: [
    { title: "Docker Mastery (Udemy)", url: "https://www.udemy.com/course/docker-mastery/" }
  ],
  data: [
    { title: "Machine Learning (Andrew Ng) - Coursera", url: "https://www.coursera.org/learn/machine-learning" }
  ],
  default: [
    { title: "Algorithms and Data Structures (Coursera)", url: "https://www.coursera.org/specializations/data-structures-algorithms" }
  ]
};

/* ----- utility to pick best keyword for mapping ----- */
function pickKeywordForMaps(position: string) {
  if (!position) return "default";
  const p = position.toLowerCase();
  if (p.includes("front") || p.includes("ui") || p.includes("ux")) return "frontend";
  if (p.includes("back") || p.includes("server") || p.includes("api")) return "backend";
  if (p.includes("devops") || p.includes("docker") || p.includes("kubernetes") || p.includes("ci") || p.includes("cd")) return "devops";
  if (p.includes("data scientist") || p.includes("data scientist") || p.includes("data science")) return "data";
  if (p.includes("software") || p.includes("engineer") || p.includes("developer")) return "software";
  return "default";
}

/* ---------- Route handler ---------- */

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let bodyJson: any = {};
    let uploadedResumeText = "";

    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();
      const jobDescription = String(fd.get("jobDescription") ?? fd.get("job") ?? "");
      const pastedResumeText = String(fd.get("resumeText") ?? fd.get("text") ?? "");
      const resumeFile = (Array.from((fd as any).values()).find((v: any) => v instanceof File) as File) || null;

      if (resumeFile && (resumeFile as any).size > 0) {
        const arrayBuffer = await (resumeFile as File).arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const mimeType = (resumeFile as File).type || undefined;
        const filename = (resumeFile as File).name || undefined;
        uploadedResumeText = await extractTextFromBuffer(buffer, mimeType, filename);
      }

      bodyJson = { jobDescription, resumeText: pastedResumeText };
    } else {
      bodyJson = await req.json().catch(() => ({}));
      uploadedResumeText = "";
    }

    const jobDescription = String(bodyJson.jobDescription || "").trim();
    const resumeText = String((uploadedResumeText && uploadedResumeText.trim().length > 10) ? uploadedResumeText : (bodyJson.resumeText || "")).trim();

    if (!jobDescription) {
      return NextResponse.json({ error: "Job description required" }, { status: 400 });
    }

    // extract explicit job positions from the job description
    const positions = extractPositionsFromJD(jobDescription);
    // prefer first extracted position; fallback to searching for first known token
    const primaryPosition = positions.length > 0 ? positions[0] : (extractPositionsFromJD(jobDescription).slice(0,1)[0] || "");

    // Build recommended videos and courses based on primaryPosition
    const positionForQuery = (primaryPosition || "").trim();

    // search YouTube with multiple query patterns; return first successful set
    let videos: { title: string; url: string; thumbnail?: string }[] = [];
    const tryQueries = [];
    if (positionForQuery) {
      tryQueries.push(`${positionForQuery} interview questions`);
      tryQueries.push(`${positionForQuery} interview`);
      tryQueries.push(`${positionForQuery} tutorial`);
      tryQueries.push(`${positionForQuery} full course`);
      tryQueries.push(`${positionForQuery} guide`);
    } else {
      // fallback terms if no explicit position found
      tryQueries.push("software engineer interview");
      tryQueries.push("developer interview questions");
    }

    let ytFound = null;
    for (const q of tryQueries) {
      try {
        ytFound = await searchYouTubeVideos(q, 6);
      } catch (e) {
        ytFound = null;
      }
      if (ytFound && ytFound.length > 0) {
        videos = ytFound;
        break;
      }
    }

    // fallback to local VIDEO_MAP if YouTube returned nothing
    if (!videos || videos.length === 0) {
      const key = pickKeywordForMaps(positionForQuery || jobDescription);
      videos = (VIDEO_MAP[key] || VIDEO_MAP["default"]).slice(0, 6);
    }

    // courses: attempt to return mapped courses based on position
    const courseKey = pickKeywordForMaps(positionForQuery || jobDescription);
    const courses = (COURSE_MAP[courseKey] || COURSE_MAP["default"]).slice(0, 6);

    // Generate simple question fallbacks (client doesn't rely on AI)
    const questionsDefault = [
      { q: `Tell me about yourself and how your background fits a ${positionForQuery || "software"} role.`, sample: "Brief summary focusing on experience, relevant projects, and impact.", tip: "Use STAR and quantify results." },
      { q: `What are the core technical skills required for this position?`, sample: "List 3-4 skills and one example of usage.", tip: "Mention tools, frameworks and recent project usage." }
    ];

    const response = {
      positionDetected: positionForQuery || null,
      videos,
      courses,
      questions: questionsDefault,
      usedResumeForExtraction: Boolean(uploadedResumeText && uploadedResumeText.trim().length > 10),
      rawPositionsExtracted: positions
    };

    return NextResponse.json(response);
  } catch (err: any) {
    console.error("Interview route error:", err);
    return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
  }
}
