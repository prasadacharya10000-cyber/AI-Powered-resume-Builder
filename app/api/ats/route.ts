// // app/api/ats/route.ts
// import { NextResponse } from "next/server";
// import path from "path";
// import mammoth from "mammoth";

// /* ----------------- Types ----------------- */

// type CourseItem = { title: string; url: string };
// type RecommendationBundle = {
//   courses: CourseItem[];
//   youtube: CourseItem[];
//   projects: string[];
//   skills: string[];
//   notes?: string[];
// };

// /* ----------------- Utilities ----------------- */

// function safeToString(v: any) {
//   if (v === undefined || v === null) return "";
//   if (typeof v === "string") return v;
//   if (typeof v === "number" || typeof v === "boolean") return String(v);
//   try { return JSON.stringify(v); } catch { try { return String(v); } catch { return ""; } }
// }

// function normalizeText(s: string) {
//   return safeToString(s)
//     .replace(/\u200B/g, "")
//     .replace(/\r\n/g, " ")
//     .replace(/\n/g, " ")
//     .replace(/[^\w\s%._+-]/g, " ")
//     .replace(/\s+/g, " ")
//     .toLowerCase()
//     .trim();
// }

// const STOPWORDS = new Set([
//   "the","and","a","an","to","for","with","of","in","on","as","by","is","are","be","or","you","your","our","that","this","at","from","will","we","it","which","these","those","have","has","can","may","should"
// ]);

// function tokenize(text: string) {
//   return normalizeText(text)
//     .split(" ")
//     .map(t => t.trim())
//     .filter(Boolean)
//     .filter(t => !STOPWORDS.has(t));
// }

// /* skill lists */
// const TECH_SKILLS = [
//   "react","reactjs","nextjs","next","vue","angular","javascript","typescript","node","nodejs","express","python","django","flask",
//   "java","spring","c++","c#","c","sql","mysql","postgresql","mongodb","aws","gcp","azure","docker","kubernetes","terraform",
//   "html","css","sass","tailwind","redux","git","linux","bash","rest","graphql","spark","hadoop","pandas","numpy","scikit","tensorflow","pytorch","ml","ai","data","spark"
// ];

// const SOFT_SKILLS = ["communication","leadership","teamwork","collaboration","problem solving","adaptability","time management","critical thinking","presentation","organizing","mentoring","coaching"];

// function extractTechSkills(text: string) {
//   const t = normalizeText(text);
//   const found = new Set<string>();
//   for (const s of TECH_SKILLS) {
//     if (t.includes(s)) found.add(s);
//   }
//   return Array.from(found);
// }

// function extractSoftSkills(text: string) {
//   const t = normalizeText(text);
//   const found: string[] = [];
//   for (const s of SOFT_SKILLS) {
//     if (t.includes(s)) found.push(s);
//   }
//   return found;
// }

// function detectEducation(text: string) {
//   const t = text.toLowerCase();
//   const hasEducationSection = /\beducation\b|degree\b|bachelor|master|b\.tech|btech|be in|be\b|bsc\b|msc\b|phd\b|college|university/i.test(t);
//   const degree = /b\.?e|btech|bachelor|bsc|m\.?tech|mtech|master|msc|phd/i.exec(t);
//   return { hasEducationSection, degree: degree ? degree[0] : null };
// }

// function extractCgpaOrPercent(text: string) {
//   const t = text;
//   const cgpaMatch = t.match(/(\b[0-9](?:\.[0-9]{1,2})?)\s*(\/\s*10|cgpa\b|gpa\b)/i);
//   if (cgpaMatch) {
//     const num = Number(cgpaMatch[1]);
//     if (!isNaN(num)) return { type: "cgpa", value: Number(num.toFixed(2)) };
//   }
//   const percentMatch = t.match(/(\b[1-9][0-9](?:\.[0-9])?|\b[1-9][0-9](?:\.[0-9]{1,2})?|\b[0-9]{1,2}(?:\.[0-9]{1,2})?)\s*%/);
//   if (percentMatch) {
//     const num = Number(percentMatch[1]);
//     if (!isNaN(num)) return { type: "percent", value: Number(num.toFixed(1)) };
//   }
//   const aggMatch = t.match(/aggregate\W*(\d+(?:\.\d+)?)/i) || t.match(/\bgrade[:\s]*([0-9]+(?:\.[0-9]+)?)/i);
//   if (aggMatch) {
//     const num = Number(aggMatch[1]);
//     if (!isNaN(num)) return { type: "cgpa_or_percent", value: num };
//   }
//   return null;
// }

// function extractYearsExperience(text: string) {
//   const m = text.match(/(\d{1,2})\s*\+?\s*(years|yrs|year)/i);
//   if (m) return Number(m[1]);
//   const ranges = text.match(/(20\d{2})\s*[-–]\s*(20\d{2})/g);
//   if (ranges && ranges.length > 0) {
//     const parts = ranges[0].match(/(20\d{2})\s*[-–]\s*(20\d{2})/);
//     if (parts) {
//       const a = Number(parts[1]), b = Number(parts[2]);
//       if (b > a) return b - a;
//     }
//   }
//   return 0;
// }

// function extractCertificates(text: string) {
//   const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
//   const res: string[] = [];
//   for (const ln of lines) {
//     if (/certificate|certified|certification|certificate in|certified in|coursera|udemy|aws certified|azure certified|google cloud/i.test(ln)) {
//       res.push(ln.replace(/\s{2,}/g, " ").slice(0, 200));
//     }
//   }
//   return Array.from(new Set(res));
// }

// function extractProjects(text: string) {
//   const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
//   const res: string[] = [];
//   for (const ln of lines) {
//     if (/\bproject\b/i.test(ln) || /\bdevelop(ed|ed by)\b/i.test(ln) || /\bbuilt\b/i.test(ln)) {
//       res.push(ln.slice(0, 240));
//     }
//   }
//   return Array.from(new Set(res)).slice(0, 10);
// }

// function detectCommunicationLeadershipTeam(text: string) {
//   const t = normalizeText(text);
//   const comm = /\bcommunication\b|\bpresentation\b|\bpresented\b|\bexcellent communicator\b/.test(t);
//   const lead = /\blead(er|ership)?\b|\bmanaged\b|\bsupervised\b|\bmentor(ed)?\b|\bheaded\b/.test(t);
//   const team = /\bteam\b|\bteamwork\b|\bcollaborat(e|ion)\b|\bworked with a team\b/.test(t);
//   return { communication: comm, leadership: lead, team: team };
// }

// function extractJobKeywords(job: string, topN = 40) {
//   const t = normalizeText(job);
//   const tokens = tokenize(t);
//   const counts: Record<string, number> = {};
//   for (const tok of tokens) counts[tok] = (counts[tok] || 0) + 1;
//   for (const s of TECH_SKILLS) {
//     if (t.includes(s)) counts[s] = (counts[s] || 0) + 5;
//   }
//   const arr = Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).filter(x=>x.length>1).slice(0, topN);
//   return arr;
// }

// function getExtFromFilename(filename?: string, mimeType?: string) {
//   const ext = filename ? path.extname(filename).toLowerCase() : "";
//   if (ext) return ext;
//   if (mimeType === "application/pdf") return ".pdf";
//   if (mimeType?.includes("word")) return ".docx";
//   return "";
// }

// async function extractTextFromBuffer(buffer: Buffer, mimeType?: string, filename?: string) {
//   const ext = (filename ? path.extname(filename).toLowerCase() : "") || (mimeType === "application/pdf" ? ".pdf" : "");
//   try {
//     if (ext === ".pdf" || mimeType === "application/pdf") {
//       const pdfMod: any = await import("pdf-parse");
//       const pdfFn = pdfMod.default ?? pdfMod;
//       const parsed = await pdfFn(buffer);
//       return parsed?.text || "";
//     } else if (ext === ".docx" || mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
//       const res = await mammoth.extractRawText({ buffer });
//       return res.value || "";
//     } else {
//       return buffer.toString("utf-8") || "";
//     }
//   } catch (e) {
//     console.error("extractTextFromBuffer error:", e);
//     return "";
//   }
// }

// /* scoring weights (rebalanced to include semantic) */
// const WEIGHTS = {
//   skillsMatch: 0.18,
//   educationCgpa: 0.20,
//   experience: 0.20,
//   certificates: 0.08,
//   projects: 0.07,
//   softCommLeadTeam: 0.10,
//   sectionCoverage: 0.05,
//   semantic: 0.12
// };

// function computeSkillsMatchScore(jobKeywords: string[], resumeText: string) {
//   if (!jobKeywords || jobKeywords.length === 0) return { score: 0, matched: [], missing: jobKeywords };
//   const r = normalizeText(resumeText);
//   const matched: string[] = [];
//   const missing: string[] = [];
//   for (const k of jobKeywords) {
//     if (k.length <= 1) continue;
//     if (r.includes(k)) matched.push(k);
//     else missing.push(k);
//   }
//   const score = matched.length / jobKeywords.length;
//   return { score, matched, missing };
// }

// function normalizeScore(v: number) {
//   if (!isFinite(v)) return 0;
//   if (v < 0) return 0;
//   if (v > 100) return 100;
//   return Math.round(v);
// }

// /* ----------------- Embedding / Semantic helpers ----------------- */

// async function getEmbeddings(texts: string[]): Promise<number[][]> {
//   const base = process.env.EMBED_SERVICE_URL || "http://127.0.0.1:8001/embed";
//   const res = await fetch(base, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ texts }),
//   });
//   if (!res.ok) {
//     const t = await res.text().catch(() => "");
//     throw new Error(`Embedding service error ${res.status}: ${t}`);
//   }
//   const json = await res.json();
//   if (!json || !Array.isArray(json.embeddings)) throw new Error("Invalid embeddings response");
//   return json.embeddings as number[][];
// }

// function cosineSimilarity(a: number[], b: number[]) {
//   let dot = 0, na = 0, nb = 0;
//   const n = Math.min(a.length, b.length);
//   for (let i = 0; i < n; i++) {
//     dot += a[i] * b[i];
//     na += a[i] * a[i];
//     nb += b[i] * b[i];
//   }
//   if (na === 0 || nb === 0) return 0;
//   return dot / (Math.sqrt(na) * Math.sqrt(nb));
// }

// /* ----------------- Local Recommendation helpers (fallback) ----------------- */

// /**
//  * A lightweight keyword -> course / youtube / project mapping.
//  * Extend this mapping to match your domain/roles.
//  */
// const RECOMMENDATION_MAP: Record<string, { courses?: CourseItem[], youtube?: CourseItem[], projectTemplates?: string[] }> = {
//   "react": {
//     courses: [
//       { title: "React - The Complete Guide (Udemy)", url: "https://www.udemy.com/course/react-the-complete-guide/" },
//       { title: "Free React Tutorial (Full Course) - YouTube", url: "https://www.youtube.com/watch?v=bMknfKXIFA8" }
//     ],
//     youtube: [{ title: "React JS Crash Course", url: "https://www.youtube.com/watch?v=w7ejDZ8SWv8" }],
//     projectTemplates: [
//       "Build a job-board SPA using React + Context/Redux with filters, search and saved jobs.",
//       "Create a portfolio site with dynamic project pages using Next.js and MDX."
//     ]
//   },
//   "node": {
//     courses: [
//       { title: "Node.js, Express, MongoDB & More: The Complete Bootcamp", url: "https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/" }
//     ],
//     youtube: [{ title: "Node.js Crash Course", url: "https://www.youtube.com/watch?v=fBNz5xF-Kx4" }],
//     projectTemplates: [
//       "Create a REST API for a job application tracker with authentication and role-based access.",
//       "Build a microservice for resume parsing and storage (upload, parse, search)."
//     ]
//   },
//   "python": {
//     courses: [
//       { title: "Complete Python Bootcamp", url: "https://www.udemy.com/course/complete-python-bootcamp/" }
//     ],
//     youtube: [{ title: "Python Full Course - FreeCodeCamp", url: "https://www.youtube.com/watch?v=rfscVS0vtbw" }],
//     projectTemplates: [
//       "Build an ETL pipeline to parse resumes, extract features and store structured records.",
//       "Implement an ML model to classify resumes by role using scikit-learn."
//     ]
//   },
//   "machine": {
//     courses: [
//       { title: "Machine Learning by Andrew Ng (Coursera)", url: "https://www.coursera.org/learn/machine-learning" },
//       { title: "Deep Learning Specialization (Coursera)", url: "https://www.coursera.org/specializations/deep-learning" }
//     ],
//     youtube: [{ title: "Machine Learning Full Course - FreeCodeCamp", url: "https://www.youtube.com/watch?v=Gv9_4yMHFhI" }],
//     projectTemplates: [
//       "Train a resume classifier (e.g., software vs data) and a model to score candidate fit.",
//       "Build an NLP pipeline to extract named entities from resumes and job descriptions."
//     ]
//   },
//   "aws": {
//     courses: [
//       { title: "AWS Certified Solutions Architect - Associate", url: "https://www.aws.training/" }
//     ],
//     youtube: [{ title: "AWS Full Course - FreeCodeCamp", url: "https://www.youtube.com/watch?v=ulprqHHWlng" }],
//     projectTemplates: [
//       "Deploy a scalable resume API on AWS (API Gateway + Lambda + S3).",
//       "Create CI/CD pipeline using CodePipeline / GitHub Actions for resume ingestion service."
//     ]
//   },
//   "docker": {
//     courses: [{ title: "Docker Mastery", url: "https://www.udemy.com/course/docker-mastery/" }],
//     youtube: [{ title: "Docker Crash Course", url: "https://www.youtube.com/watch?v=3c-iBn73dDE" }],
//     projectTemplates: [
//       "Containerize a multi-service resume app (frontend + backend + worker) with docker-compose.",
//       "Set up CI that builds Docker images and pushes to a registry."
//     ]
//   },
//   "sql": {
//     courses: [{ title: "Databases and SQL (Coursera)", url: "https://www.coursera.org/learn/databases" }],
//     youtube: [{ title: "SQL Tutorial - Full Course", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" }],
//     projectTemplates: [
//       "Design and implement a relational schema for candidate and job records and run advanced queries.",
//       "Create reporting dashboards that show candidate pipelines and match rates."
//     ]
//   },
//   // fallback general suggestions
//   "default": {
//     courses: [
//       { title: "Algorithms and Data Structures (Coursera)", url: "https://www.coursera.org/specializations/data-structures-algorithms" }
//     ],
//     youtube: [{ title: "CS50 2023 - Full Harvard course", url: "https://www.youtube.com/watch?v=8mAITcNt710" }],
//     projectTemplates: [
//       "Build a small end-to-end application relevant to the job: frontend, backend, DB, tests, and deploy it.",
//       "Implement a project that uses the technologies listed in the JD and add it to README with screenshots and metrics."
//     ]
//   }
// };

// function dedupeByUrl(arr: CourseItem[]) {
//   const seen = new Set<string>();
//   const out: CourseItem[] = [];
//   for (const x of arr) {
//     if (!seen.has(x.url)) { seen.add(x.url); out.push(x); }
//   }
//   return out;
// }
// function uniq<T>(arr: T[]) { return Array.from(new Set(arr)); }

// function recommendFromMissingKeywordsLocal(missing: string[], jobDescription: string): RecommendationBundle {
//   const courses: CourseItem[] = [];
//   const youtube: CourseItem[] = [];
//   const projects: string[] = [];
//   const skills: string[] = [];

//   const usedKeys = new Set<string>();
//   for (const kw of missing.slice(0, 20)) {
//     const k = kw.toLowerCase();
//     let matchedKey = Object.keys(RECOMMENDATION_MAP).find(x => k.includes(x));
//     if (!matchedKey) {
//       for (const key of Object.keys(RECOMMENDATION_MAP)) {
//         if (k === key) matchedKey = key;
//       }
//     }
//     if (matchedKey && !usedKeys.has(matchedKey)) {
//       usedKeys.add(matchedKey);
//       const rec = RECOMMENDATION_MAP[matchedKey];
//       if (rec.courses) for (const c of rec.courses) if (!courses.find(x=>x.url===c.url)) courses.push(c);
//       if (rec.youtube) for (const y of rec.youtube) if (!youtube.find(x=>x.url===y.url)) youtube.push(y);
//       if (rec.projectTemplates) for (const p of rec.projectTemplates) if (!projects.includes(p)) projects.push(p);
//       skills.push(matchedKey);
//     }
//   }

//   if (courses.length === 0) {
//     const jdTokens = extractJobKeywords(jobDescription, 12);
//     for (const t of jdTokens.slice(0,6)) {
//       const key = Object.keys(RECOMMENDATION_MAP).find(x => t.includes(x));
//       if (key) {
//         const r = RECOMMENDATION_MAP[key];
//         if (r.courses) courses.push(...r.courses);
//         if (r.youtube) youtube.push(...(r.youtube || []));
//         if (r.projectTemplates) projects.push(...(r.projectTemplates || []));
//       }
//     }
//   }

//   if (courses.length === 0 && RECOMMENDATION_MAP["default"].courses) courses.push(...(RECOMMENDATION_MAP["default"].courses as CourseItem[]));
//   if (youtube.length === 0 && RECOMMENDATION_MAP["default"].youtube) youtube.push(...(RECOMMENDATION_MAP["default"].youtube as CourseItem[]));
//   if (projects.length === 0 && RECOMMENDATION_MAP["default"].projectTemplates) projects.push(...(RECOMMENDATION_MAP["default"].projectTemplates as string[]));

//   return {
//     courses: dedupeByUrl(courses),
//     youtube: dedupeByUrl(youtube),
//     projects: uniq(projects).slice(0,6),
//     skills: uniq(skills).slice(0,8),
//     notes: []
//   };
// }

// /* ----------------- External Recommendation API call ----------------- */

// /**
//  * tries to POST to external RECOMMEND_API_URL with:
//  * { jobDescription, missingKeywords, resumeProjects }
//  * and expects RecommendationBundle in response.
//  *
//  * returns null on failure.
//  */
// async function fetchRecommendationsFromApi(jobDescription: string, missingKeywords: string[], resumeProjects: string[]): Promise<RecommendationBundle | null> {
//   const base = process.env.RECOMMEND_API_URL;
//   if (!base) return null;

//   try {
//     const controller = new AbortController();
//     const timeout = Number(process.env.RECOMMEND_API_TIMEOUT_MS || 3000);
//     const t = setTimeout(() => controller.abort(), timeout);

//     const payload = { jobDescription, missingKeywords, resumeProjects };
//     const res = await fetch(base, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload),
//       signal: controller.signal
//     });
//     clearTimeout(t);

//     if (!res.ok) {
//       const txt = await res.text().catch(() => "");
//       console.warn("Recommend API returned non-ok:", res.status, txt);
//       return null;
//     }

//     const json = await res.json().catch(() => null);
//     if (!json) return null;

//     // basic validation - ensure arrays present
//     const courses = Array.isArray(json.courses) ? json.courses.map((c: any) => ({ title: String(c.title || ""), url: String(c.url || "") })) : [];
//     const youtube = Array.isArray(json.youtube) ? json.youtube.map((c: any) => ({ title: String(c.title || ""), url: String(c.url || "") })) : [];
//     const projects = Array.isArray(json.projects) ? json.projects.map((p: any) => String(p)) : [];
//     const skills = Array.isArray(json.skills) ? json.skills.map((s: any) => String(s)) : [];
//     const notes = Array.isArray(json.notes) ? json.notes.map((n: any) => String(n)) : [];

//     return { courses, youtube, projects, skills, notes };
//   } catch (err: any) {
//     console.warn("fetchRecommendationsFromApi failed:", String(err?.message || err));
//     return null;
//   }
// }

// /* ----------------- Route handler ----------------- */

// export async function POST(req: Request) {
//   try {
//     const contentType = req.headers.get("content-type") || "";
//     let bodyJson: any = {};
//     let extractedResumeText = "";

//     if (contentType.includes("multipart/form-data")) {
//       const fd = await req.formData();

//       const jobDescription = safeToString(fd.get("jobDescription") ?? fd.get("job") ?? fd.get("description") ?? "");
//       const pastedResumeText = safeToString(fd.get("resumeText") ?? fd.get("text") ?? "");

//       let resumeFile: File | null = null;
//       const iter = (fd as any).entries();
//       let next = iter.next();
//       while (!next.done) {
//         const [k, v] = next.value as [string, FormDataEntryValue];
//         if (v instanceof File) {
//           resumeFile = v as File;
//           break;
//         }
//         next = iter.next();
//       }

//       if (resumeFile && (resumeFile as any).size > 0) {
//         const arrayBuffer = await (resumeFile as File).arrayBuffer();
//         const buffer = Buffer.from(arrayBuffer);
//         const mimeType = (resumeFile as File).type || undefined;
//         const filename = (resumeFile as File).name || undefined;
//         const fromFile = await extractTextFromBuffer(buffer, mimeType, filename);
//         if (fromFile && fromFile.trim().length > 10) extractedResumeText = fromFile;
//         else if (pastedResumeText && pastedResumeText.trim().length > 5) extractedResumeText = pastedResumeText.trim();
//         else extractedResumeText = fromFile || "";
//       } else {
//         extractedResumeText = pastedResumeText || "";
//       }

//       bodyJson = { jobDescription, resumeText: extractedResumeText };
//     } else {
//       bodyJson = await req.json().catch(() => ({}));
//       extractedResumeText = safeToString(bodyJson.resumeText || "");
//     }

//     const resumeText = safeToString(extractedResumeText || bodyJson.resumeText || "");
//     const jobDescription = safeToString(bodyJson.jobDescription || "");

//     if (!jobDescription) return NextResponse.json({ error: "Job description required" }, { status: 400 });
//     if (!resumeText || resumeText.trim().length < 6) return NextResponse.json({ error: "Resume required (paste text or upload file)" }, { status: 400 });

//     const resumeNorm = normalizeText(resumeText);
//     const jdNorm = normalizeText(jobDescription);

//     const jobKeywords = extractJobKeywords(jobDescription, 80);
//     const jdTechSkills = jobKeywords.filter(k => TECH_SKILLS.includes(k));
//     const resumeTechSkills = extractTechSkills(resumeText);
//     const softSkillsFound = extractSoftSkills(resumeText);
//     const certificates = extractCertificates(resumeText);
//     const projects = extractProjects(resumeText);
//     const education = detectEducation(resumeText);
//     const cgpaObj = extractCgpaOrPercent(resumeText);
//     const yearsExp = extractYearsExperience(resumeText);
//     const commLeadTeam = detectCommunicationLeadershipTeam(resumeText);
//     const sections = {
//       skills: /skill[s]?:/i.test(resumeText) || resumeTechSkills.length > 0,
//       experience: /experience|employment|work history|professional experience/i.test(resumeText),
//       education: education.hasEducationSection
//     };
//     const sectionCoverage = (Number(sections.skills) + Number(sections.experience) + Number(sections.education)) / 3;

//     const skillSource = jdTechSkills.length > 0 ? jdTechSkills : jobKeywords.slice(0, 20);
//     const skillMatch = computeSkillsMatchScore(skillSource, resumeText);

//     // Semantic similarity (attempt; if fails fallback to 0)
//     let semanticSim = 0;
//     let semanticDebug: any = null;
//     try {
//       if (jobDescription && jobDescription.trim().length > 10) {
//         const embeds = await getEmbeddings([resumeText, jobDescription]);
//         semanticSim = cosineSimilarity(embeds[0], embeds[1]);
//         semanticDebug = { mode: "resume_vs_jd" };
//       } else {
//         const skillSentences = skillSource.length > 0 ? skillSource.map(s => `Experience with ${s}`) : ["Experience in software engineering"];
//         const texts = [resumeText, ...skillSentences.slice(0, 8)];
//         const embeds = await getEmbeddings(texts);
//         const e0 = embeds[0];
//         const sims = embeds.slice(1).map(e => cosineSimilarity(e0, e));
//         semanticSim = sims.reduce((a,b)=>a+b,0) / (sims.length || 1);
//         semanticDebug = { mode: "resume_vs_skills", sims: sims.slice(0,5) };
//       }
//     } catch (e) {
//       console.warn("Embedding failed:", e);
//       semanticSim = 0;
//       semanticDebug = { error: String(e) };
//     }
//     if (!isFinite(semanticSim) || semanticSim < 0) semanticSim = 0;
//     if (semanticSim > 1) semanticSim = 1;

//     // sub-scores
//     let educationScore = 0;
//     if (education.hasEducationSection) {
//       educationScore = 0.6;
//       if (cgpaObj) {
//         if (cgpaObj.type === "cgpa") {
//           const cg = cgpaObj.value;
//           if (cg >= 8.5) educationScore = 1;
//           else educationScore = Math.max(0.4, cg / 10);
//         } else if (cgpaObj.type === "percent") {
//           const p = cgpaObj.value;
//           if (p >= 85) educationScore = 1;
//           else educationScore = Math.max(0.4, p / 100);
//         } else {
//           const v = cgpaObj.value;
//           if (v > 10) educationScore = Math.min(1, v / 100 + 0.3);
//           else educationScore = Math.min(1, v / 10 + 0.2);
//         }
//       }
//     } else {
//       educationScore = 0;
//     }

//     let expScore = 0;
//     if (yearsExp && yearsExp > 0) {
//       expScore = Math.min(1, yearsExp / 5);
//     } else {
//       expScore = sections.experience ? 0.5 : 0;
//     }

//     const certScore = Math.min(1, certificates.length / 3);
//     const projectScore = Math.min(1, projects.length / 3);
//     const softFound = softSkillsFound.length;
//     const softScoreBase = Math.min(1, (softFound / 4));
//     const extraComm = (commLeadTeam.communication ? 1 : 0) + (commLeadTeam.leadership ? 1 : 0) + (commLeadTeam.team ? 1 : 0);
//     const commLeadTeamScore = Math.min(1, (softScoreBase * 0.6) + (extraComm / 3) * 0.4);
//     const skillsMatchRatio = skillMatch.score;

//     // final
//     const finalScoreFloat =
//       (skillsMatchRatio * 100 * WEIGHTS.skillsMatch) +
//       (educationScore * 100 * WEIGHTS.educationCgpa) +
//       (expScore * 100 * WEIGHTS.experience) +
//       (certScore * 100 * WEIGHTS.certificates) +
//       (projectScore * 100 * WEIGHTS.projects) +
//       (commLeadTeamScore * 100 * WEIGHTS.softCommLeadTeam) +
//       (sectionCoverage * 100 * WEIGHTS.sectionCoverage) +
//       (semanticSim * 100 * WEIGHTS.semantic);

//     const score = normalizeScore(finalScoreFloat);

//     // Recommendations: try external API first, otherwise local fallback
//     const topMissing = skillMatch.missing.slice(0, 12);
//     let recBundle: RecommendationBundle = { courses: [], youtube: [], projects: [], skills: [] };
//     let recNotes: string[] = [];

//     try {
//       const apiRes = await fetchRecommendationsFromApi(jobDescription, topMissing, projects);
//       if (apiRes) {
//         recBundle = { courses: apiRes.courses || [], youtube: apiRes.youtube || [], projects: apiRes.projects || [], skills: apiRes.skills || [] };
//         if (Array.isArray(apiRes.notes)) recNotes = apiRes.notes;
//       } else {
//         // fallback local
//         const local = recommendFromMissingKeywordsLocal(topMissing, jobDescription);
//         recBundle = { courses: local.courses, youtube: local.youtube, projects: local.projects, skills: local.skills };
//         if (Array.isArray(local.notes)) recNotes = local.notes!;
//       }
//     } catch (e) {
//       console.warn("Recommendation generation failed, using local fallback:", e);
//       const local = recommendFromMissingKeywordsLocal(topMissing, jobDescription);
//       recBundle = { courses: local.courses, youtube: local.youtube, projects: local.projects, skills: local.skills };
//       if (Array.isArray(local.notes)) recNotes = local.notes!;
//     }

//     const rec = {
//       courses: recBundle.courses,
//       youtube: recBundle.youtube,
//       projects: recBundle.projects,
//       skills: recBundle.skills,
//       notes: recNotes
//     };

//     // Additional notes based on resume analysis (same logic as before)
//     if (topMissing.length > 0) {
//       rec.notes.push(`Consider adding or highlighting these keywords from the JD: ${topMissing.join(", ")}`);
//     }

//     if (!education.hasEducationSection) {
//       rec.notes.push("Your resume lacks a clear Education section — add degree, institution, and CGPA/percentage if available.");
//     } else if (!cgpaObj) {
//       rec.notes.push("Consider adding CGPA or percentage explicitly near the Education section to improve verification.");
//     } else {
//       if ((cgpaObj.type === "cgpa" && cgpaObj.value < 7.0) || (cgpaObj.type === "percent" && cgpaObj.value < 60)) {
//         rec.notes.push("CGPA/percentage is below typical target — emphasise projects, internships, and practical experience to compensate.");
//       }
//     }

//     if (certificates.length === 0) rec.notes.push("Add relevant certifications (e.g., cloud, data, security) if available.");
//     if (projects.length === 0) rec.notes.push("Add 1-3 concise project descriptions with measurable impact (metrics, technologies, your role).");
//     else rec.projects = Array.from(new Set(rec.projects.concat(projects.slice(0,5))));

//     if (softSkillsFound.length === 0 && !commLeadTeam.communication && !commLeadTeam.leadership) {
//       rec.notes.push("Demonstrate soft skills (communication, leadership, teamwork) with brief examples: e.g., 'Led a team of 4 to...'");
//     } else {
//       rec.skills = Array.from(new Set(rec.skills.concat(softSkillsFound.slice(0,6))));
//     }

//     if (yearsExp === 0) {
//       rec.notes.push("If you have internships or part-time roles, include dates/timelines to demonstrate experience years.");
//     } else {
//       rec.notes.push(`Detected ~${yearsExp} years of experience — ensure dates/roles are clearly shown.`);
//     }

//     const response = {
//       score,
//       breakdown: {
//         skillsMatch: Math.round(skillsMatchRatio * 100),
//         semantic: Math.round((semanticSim || 0) * 100),
//         educationCgpa: Math.round(educationScore * 100),
//         experience: Math.round(expScore * 100),
//         certificates: Math.round(certScore * 100),
//         projects: Math.round(projectScore * 100),
//         softCommLeadTeam: Math.round(commLeadTeamScore * 100),
//         sectionCoverage: Math.round(sectionCoverage * 100)
//       },
//       detected: {
//         resumeSkills: resumeTechSkills,
//         jdKeywords: jobKeywords.slice(0, 40),
//         matchedKeywords: skillMatch.matched,
//         missingKeywords: skillMatch.missing,
//         education,
//         cgpa: cgpaObj,
//         yearsExperience: yearsExp,
//         certificates,
//         projects,
//         softSkills: softSkillsFound,
//         communicationLeadershipTeam: commLeadTeam,
//         extractionPreview: resumeText.slice(0, 1200)
//       },
//       recommendations: rec,
//       debug: {
//         semantic: semanticDebug,
//         recommendationApi: process.env.RECOMMEND_API_URL ? "attempted" : "not-configured"
//       }
//     };

//     return NextResponse.json(response);
//   } catch (err: any) {
//     console.error("ATS route error:", err);
//     return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
//   }
// }


// app/api/ats/route.ts
import { NextResponse } from "next/server";
import path from "path";
import mammoth from "mammoth";

/* ----------------- Types ----------------- */

type CourseItem = { title: string; url: string };
type RecommendationBundle = {
  courses: CourseItem[];
  youtube: CourseItem[];
  projects: string[];
  skills: string[];
  notes?: string[];
};

/* ----------------- Utilities ----------------- */

function safeToString(v: any) {
  if (v === undefined || v === null) return "";
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  try { return JSON.stringify(v); } catch { try { return String(v); } catch { return ""; } }
}

function normalizeText(s: string) {
  return safeToString(s)
    .replace(/\u200B/g, "")
    .replace(/\r\n/g, " ")
    .replace(/\n/g, " ")
    .replace(/[^\w\s%._+-]/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

const STOPWORDS = new Set([
  "the","and","a","an","to","for","with","of","in","on","as","by","is","are","be","or","you","your","our","that","this","at","from","will","we","it","which","these","those","have","has","can","may","should"
]);

function tokenize(text: string) {
  return normalizeText(text)
    .split(" ")
    .map(t => t.trim())
    .filter(Boolean)
    .filter(t => !STOPWORDS.has(t));
}

/* skill lists */
const TECH_SKILLS = [
  "react","reactjs","nextjs","next","vue","angular","javascript","typescript","node","nodejs","express","python","django","flask",
  "java","spring","c++","c#","c","sql","mysql","postgresql","mongodb","aws","gcp","azure","docker","kubernetes","terraform",
  "html","css","sass","tailwind","redux","git","linux","bash","rest","graphql","spark","hadoop","pandas","numpy","scikit","tensorflow","pytorch","ml","ai","data","spark"
];

const SOFT_SKILLS = ["communication","leadership","teamwork","collaboration","problem solving","adaptability","time management","critical thinking","presentation","organizing","mentoring","coaching"];

function extractTechSkills(text: string) {
  const t = normalizeText(text);
  const found = new Set<string>();
  for (const s of TECH_SKILLS) if (t.includes(s)) found.add(s);
  return Array.from(found);
}
function extractSoftSkills(text: string) {
  const t = normalizeText(text);
  const found: string[] = [];
  for (const s of SOFT_SKILLS) if (t.includes(s)) found.push(s);
  return found;
}

function detectEducation(text: string) {
  const t = text.toLowerCase();
  const hasEducationSection = /\beducation\b|degree\b|bachelor|master|b\.tech|btech|be in|be\b|bsc\b|msc\b|phd\b|college|university/i.test(t);
  const degree = /b\.?e|btech|bachelor|bsc|m\.?tech|mtech|master|msc|phd/i.exec(t);
  return { hasEducationSection, degree: degree ? degree[0] : null };
}

function extractCgpaOrPercent(text: string) {
  const t = text;
  const cgpaMatch = t.match(/(\b[0-9](?:\.[0-9]{1,2})?)\s*(\/\s*10|cgpa\b|gpa\b)/i);
  if (cgpaMatch) {
    const num = Number(cgpaMatch[1]);
    if (!isNaN(num)) return { type: "cgpa", value: Number(num.toFixed(2)) };
  }
  const percentMatch = t.match(/(\b[1-9][0-9](?:\.[0-9])?|\b[1-9][0-9](?:\.[0-9]{1,2})?|\b[0-9]{1,2}(?:\.[0-9]{1,2})?)\s*%/);
  if (percentMatch) {
    const num = Number(percentMatch[1]);
    if (!isNaN(num)) return { type: "percent", value: Number(num.toFixed(1)) };
  }
  const aggMatch = t.match(/aggregate\W*(\d+(?:\.\d+)?)/i) || t.match(/\bgrade[:\s]*([0-9]+(?:\.[0-9]+)?)/i);
  if (aggMatch) {
    const num = Number(aggMatch[1]);
    if (!isNaN(num)) return { type: "cgpa_or_percent", value: num };
  }
  return null;
}

function extractYearsExperience(text: string) {
  const m = text.match(/(\d{1,2})\s*\+?\s*(years|yrs|year)/i);
  if (m) return Number(m[1]);
  const ranges = text.match(/(20\d{2})\s*[-–]\s*(20\d{2})/g);
  if (ranges && ranges.length > 0) {
    const parts = ranges[0].match(/(20\d{2})\s*[-–]\s*(20\d{2})/);
    if (parts) {
      const a = Number(parts[1]), b = Number(parts[2]);
      if (b > a) return b - a;
    }
  }
  return 0;
}

function extractCertificates(text: string) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const res: string[] = [];
  for (const ln of lines) {
    if (/certificate|certified|certification|certificate in|certified in|coursera|udemy|aws certified|azure certified|google cloud/i.test(ln)) {
      res.push(ln.replace(/\s{2,}/g, " ").slice(0, 200));
    }
  }
  return Array.from(new Set(res));
}

function extractProjects(text: string) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const res: string[] = [];
  for (const ln of lines) {
    if (/\bproject\b/i.test(ln) || /\bdevelop(ed|ed by)\b/i.test(ln) || /\bbuilt\b/i.test(ln)) {
      res.push(ln.slice(0, 240));
    }
  }
  return Array.from(new Set(res)).slice(0, 10);
}

function detectCommunicationLeadershipTeam(text: string) {
  const t = normalizeText(text);
  const comm = /\bcommunication\b|\bpresentation\b|\bpresented\b|\bexcellent communicator\b/.test(t);
  const lead = /\blead(er|ership)?\b|\bmanaged\b|\bsupervised\b|\bmentor(ed)?\b|\bheaded\b/.test(t);
  const team = /\bteam\b|\bteamwork\b|\bcollaborat(e|ion)\b|\bworked with a team\b/.test(t);
  return { communication: comm, leadership: lead, team: team };
}

function extractJobKeywords(job: string, topN = 40) {
  const t = normalizeText(job);
  const tokens = tokenize(t);
  const counts: Record<string, number> = {};
  for (const tok of tokens) counts[tok] = (counts[tok] || 0) + 1;
  for (const s of TECH_SKILLS) {
    if (t.includes(s)) counts[s] = (counts[s] || 0) + 5;
  }
  const arr = Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).filter(x=>x.length>1).slice(0, topN);
  return arr;
}

function getExtFromFilename(filename?: string, mimeType?: string) {
  const ext = filename ? path.extname(filename).toLowerCase() : "";
  if (ext) return ext;
  if (mimeType === "application/pdf") return ".pdf";
  if (mimeType?.includes("word")) return ".docx";
  return "";
}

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

/* scoring weights (rebalanced to include semantic) */
const WEIGHTS = {
  skillsMatch: 0.18,
  educationCgpa: 0.20,
  experience: 0.20,
  certificates: 0.08,
  projects: 0.07,
  softCommLeadTeam: 0.10,
  sectionCoverage: 0.05,
  semantic: 0.12
};

function computeSkillsMatchScore(jobKeywords: string[], resumeText: string) {
  if (!jobKeywords || jobKeywords.length === 0) return { score: 0, matched: [], missing: jobKeywords };
  const r = normalizeText(resumeText);
  const matched: string[] = [];
  const missing: string[] = [];
  for (const k of jobKeywords) {
    if (k.length <= 1) continue;
    if (r.includes(k)) matched.push(k);
    else missing.push(k);
  }
  const score = matched.length / jobKeywords.length;
  return { score, matched, missing };
}

function normalizeScore(v: number) {
  if (!isFinite(v)) return 0;
  if (v < 0) return 0;
  if (v > 100) return 100;
  return Math.round(v);
}

/* ----------------- Embedding / Semantic helpers ----------------- */

async function getEmbeddings(texts: string[]): Promise<number[][]> {
  const base = process.env.EMBED_SERVICE_URL || "http://127.0.0.1:8001/embed";
  const res = await fetch(base, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texts }),
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`Embedding service error ${res.status}: ${t}`);
  }
  const json = await res.json();
  if (!json || !Array.isArray(json.embeddings)) throw new Error("Invalid embeddings response");
  return json.embeddings as number[][];
}

function cosineSimilarity(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

/* ----------------- Local Recommendation helpers (JD-based) ----------------- */

/**
 * Recommend based on jobDescription tokens only.
 * This avoids recommending things that appear in the resume itself.
 */
const RECOMMENDATION_MAP: Record<string, { courses?: CourseItem[], youtube?: CourseItem[], projectTemplates?: string[] }> = {
  "react": {
    courses: [{ title: "React - The Complete Guide (Udemy)", url: "https://www.udemy.com/course/react-the-complete-guide/" }],
    youtube: [{ title: "React JS Crash Course", url: "https://www.youtube.com/watch?v=w7ejDZ8SWv8" }],
    projectTemplates: ["Build a job-board SPA using React + Context/Redux with filters and saved jobs."]
  },
  "node": {
    courses: [{ title: "Node.js Bootcamp", url: "https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/" }],
    youtube: [{ title: "Node.js Crash Course", url: "https://www.youtube.com/watch?v=fBNz5xF-Kx4" }],
    projectTemplates: ["Create a REST API for a job application tracker with authentication."]
  },
  "python": {
    courses: [{ title: "Complete Python Bootcamp", url: "https://www.udemy.com/course/complete-python-bootcamp/" }],
    youtube: [{ title: "Python Full Course - FreeCodeCamp", url: "https://www.youtube.com/watch?v=rfscVS0vtbw" }],
    projectTemplates: ["Build an ETL pipeline to parse resumes, extract features and store structured records."]
  },
  "machine": {
    courses: [{ title: "Machine Learning by Andrew Ng (Coursera)", url: "https://www.coursera.org/learn/machine-learning" }],
    youtube: [{ title: "Machine Learning Full Course - freeCodeCamp", url: "https://www.youtube.com/watch?v=Gv9_4yMHFhI" }],
    projectTemplates: ["Train a resume classifier (e.g., software vs data) and a model to score candidate fit."]
  },
  "aws": {
    courses: [{ title: "AWS Certified Solutions Architect - Associate", url: "https://www.aws.training/" }],
    youtube: [{ title: "AWS Full Course - freeCodeCamp", url: "https://www.youtube.com/watch?v=ulprqHHWlng" }],
    projectTemplates: ["Deploy a scalable resume API on AWS (API Gateway + Lambda + S3)."]
  },
  "docker": {
    courses: [{ title: "Docker Mastery", url: "https://www.udemy.com/course/docker-mastery/" }],
    youtube: [{ title: "Docker Crash Course", url: "https://www.youtube.com/watch?v=3c-iBn73dDE" }],
    projectTemplates: ["Containerize a multi-service app with docker-compose."]
  },
  "sql": {
    courses: [{ title: "Databases and SQL (Coursera)", url: "https://www.coursera.org/learn/databases" }],
    youtube: [{ title: "SQL Tutorial - Full Course", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" }],
    projectTemplates: ["Design and implement a relational schema for candidate and job records."]
  },
  "default": {
    courses: [{ title: "Algorithms and Data Structures (Coursera)", url: "https://www.coursera.org/specializations/data-structures-algorithms" }],
    youtube: [{ title: "CS50 2023 - Full Harvard course", url: "https://www.youtube.com/watch?v=8mAITcNt710" }],
    projectTemplates: ["Build an end-to-end application relevant to the JD technologies."]
  }
};

function dedupeByUrl(arr: CourseItem[]) {
  const seen = new Set<string>();
  const out: CourseItem[] = [];
  for (const x of arr) {
    if (!seen.has(x.url)) { seen.add(x.url); out.push(x); }
  }
  return out;
}
function uniq<T>(arr: T[]) { return Array.from(new Set(arr)); }

/**
 * Recommend from job description tokens (primary source).
 * This avoids using resume content to form suggestions.
 */
function recommendFromJobDescriptionLocal(jobDescription: string, topN = 12): RecommendationBundle {
  const jdTokens = extractJobKeywords(jobDescription, topN);
  const courses: CourseItem[] = [];
  const youtube: CourseItem[] = [];
  const projects: string[] = [];
  const skills: string[] = [];

  const usedKeys = new Set<string>();
  for (const token of jdTokens) {
    const k = token.toLowerCase();
    // try to match keys by token substring
    const matched = Object.keys(RECOMMENDATION_MAP).find(key => k.includes(key) || key.includes(k));
    if (matched && !usedKeys.has(matched)) {
      usedKeys.add(matched);
      const r = RECOMMENDATION_MAP[matched];
      if (r.courses) for (const c of r.courses) if (!courses.find(x => x.url === c.url)) courses.push(c);
      if (r.youtube) for (const y of r.youtube) if (!youtube.find(x => x.url === y.url)) youtube.push(y);
      if (r.projectTemplates) for (const p of r.projectTemplates) if (!projects.includes(p)) projects.push(p);
      skills.push(matched);
    }
  }

  // fallback: if nothing matched, use default map with top tokens heuristics
  if (courses.length === 0 && RECOMMENDATION_MAP["default"].courses) courses.push(...RECOMMENDATION_MAP["default"].courses);
  if (youtube.length === 0 && RECOMMENDATION_MAP["default"].youtube) youtube.push(...RECOMMENDATION_MAP["default"].youtube);
  if (projects.length === 0 && RECOMMENDATION_MAP["default"].projectTemplates) projects.push(...RECOMMENDATION_MAP["default"].projectTemplates);

  return {
    courses: dedupeByUrl(courses),
    youtube: dedupeByUrl(youtube),
    projects: uniq(projects).slice(0, 6),
    skills: uniq(skills).slice(0, 8),
    notes: []
  };
}

/* ----------------- External Recommendation API call ----------------- */

/**
 * POSTs to external RECOMMEND_API_URL with jobDescription and jobTokens.
 * Expects a RecommendationBundle in response.
 */
async function fetchRecommendationsFromApi(jobDescription: string, jobTokens: string[]): Promise<RecommendationBundle | null> {
  const base = process.env.RECOMMEND_API_URL;
  if (!base) return null;

  try {
    const controller = new AbortController();
    const timeout = Number(process.env.RECOMMEND_API_TIMEOUT_MS || 3000);
    const t = setTimeout(() => controller.abort(), timeout);

    const payload = { jobDescription, jobTokens };
    const res = await fetch(base, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(t);

    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      console.warn("Recommend API returned non-ok:", res.status, txt);
      return null;
    }

    const json = await res.json().catch(() => null);
    if (!json) return null;

    const courses = Array.isArray(json.courses) ? json.courses.map((c: any) => ({ title: String(c.title || ""), url: String(c.url || "") })) : [];
    const youtube = Array.isArray(json.youtube) ? json.youtube.map((c: any) => ({ title: String(c.title || ""), url: String(c.url || "") })) : [];
    const projects = Array.isArray(json.projects) ? json.projects.map((p: any) => String(p)) : [];
    const skills = Array.isArray(json.skills) ? json.skills.map((s: any) => String(s)) : [];
    const notes = Array.isArray(json.notes) ? json.notes.map((n: any) => String(n)) : [];

    return { courses, youtube, projects, skills, notes };
  } catch (err: any) {
    console.warn("fetchRecommendationsFromApi failed:", String(err?.message || err));
    return null;
  }
}

/* ----------------- Route handler ----------------- */

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let bodyJson: any = {};
    let extractedResumeText = "";

    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();

      const jobDescription = safeToString(fd.get("jobDescription") ?? fd.get("job") ?? fd.get("description") ?? "");
      const pastedResumeText = safeToString(fd.get("resumeText") ?? fd.get("text") ?? "");

      let resumeFile: File | null = null;
      const iter = (fd as any).entries();
      let next = iter.next();
      while (!next.done) {
        const [k, v] = next.value as [string, FormDataEntryValue];
        if (v instanceof File) {
          resumeFile = v as File;
          break;
        }
        next = iter.next();
      }

      if (resumeFile && (resumeFile as any).size > 0) {
        const arrayBuffer = await (resumeFile as File).arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const mimeType = (resumeFile as File).type || undefined;
        const filename = (resumeFile as File).name || undefined;
        const fromFile = await extractTextFromBuffer(buffer, mimeType, filename);
        if (fromFile && fromFile.trim().length > 10) extractedResumeText = fromFile;
        else if (pastedResumeText && pastedResumeText.trim().length > 5) extractedResumeText = pastedResumeText.trim();
        else extractedResumeText = fromFile || "";
      } else {
        extractedResumeText = pastedResumeText || "";
      }

      bodyJson = { jobDescription, resumeText: extractedResumeText };
    } else {
      bodyJson = await req.json().catch(() => ({}));
      extractedResumeText = safeToString(bodyJson.resumeText || "");
    }

    const resumeText = safeToString(extractedResumeText || bodyJson.resumeText || "");
    const jobDescription = safeToString(bodyJson.jobDescription || "");

    if (!jobDescription) return NextResponse.json({ error: "Job description required" }, { status: 400 });
    if (!resumeText || resumeText.trim().length < 6) return NextResponse.json({ error: "Resume required (paste text or upload file)" }, { status: 400 });

    const resumeNorm = normalizeText(resumeText);
    const jdNorm = normalizeText(jobDescription);

    // JOB-BASED TOKENS (primary source for recs)
    const jobKeywords = extractJobKeywords(jobDescription, 80); // tokens & high-weighted tech terms
    const jdTechSkills = jobKeywords.filter(k => TECH_SKILLS.includes(k));

    // resume-detected things (used only for scoring / detection, NOT for recs)
    const resumeTechSkills = extractTechSkills(resumeText);
    const softSkillsFound = extractSoftSkills(resumeText);
    const certificates = extractCertificates(resumeText);
    const projects = extractProjects(resumeText); // only for display / optional include
    const education = detectEducation(resumeText);
    const cgpaObj = extractCgpaOrPercent(resumeText);
    const yearsExp = extractYearsExperience(resumeText);
    const commLeadTeam = detectCommunicationLeadershipTeam(resumeText);
    const sections = {
      skills: /skill[s]?:/i.test(resumeText) || resumeTechSkills.length > 0,
      experience: /experience|employment|work history|professional experience/i.test(resumeText),
      education: education.hasEducationSection
    };
    const sectionCoverage = (Number(sections.skills) + Number(sections.experience) + Number(sections.education)) / 3;

    // scoring based on JD keywords vs resume
    const skillSource = jdTechSkills.length > 0 ? jdTechSkills : jobKeywords.slice(0, 20);
    const skillMatch = computeSkillsMatchScore(skillSource, resumeText);

    // Semantic similarity (attempt; if fails fallback to 0)
    let semanticSim = 0;
    let semanticDebug: any = null;
    try {
      if (jobDescription && jobDescription.trim().length > 10 && process.env.EMBED_SERVICE_URL) {
        const embeds = await getEmbeddings([resumeText, jobDescription]);
        semanticSim = cosineSimilarity(embeds[0], embeds[1]);
        semanticDebug = { mode: "resume_vs_jd" };
      } else {
        semanticSim = 0;
      }
    } catch (e) {
      console.warn("Embedding failed:", e);
      semanticSim = 0;
      semanticDebug = { error: String(e) };
    }
    if (!isFinite(semanticSim) || semanticSim < 0) semanticSim = 0;
    if (semanticSim > 1) semanticSim = 1;

    // sub-scores
    let educationScore = 0;
    if (education.hasEducationSection) {
      educationScore = 0.6;
      if (cgpaObj) {
        if (cgpaObj.type === "cgpa") {
          const cg = cgpaObj.value;
          if (cg >= 8.5) educationScore = 1;
          else educationScore = Math.max(0.4, cg / 10);
        } else if (cgpaObj.type === "percent") {
          const p = cgpaObj.value;
          if (p >= 85) educationScore = 1;
          else educationScore = Math.max(0.4, p / 100);
        } else {
          const v = cgpaObj.value;
          if (v > 10) educationScore = Math.min(1, v / 100 + 0.3);
          else educationScore = Math.min(1, v / 10 + 0.2);
        }
      }
    } else {
      educationScore = 0;
    }

    let expScore = 0;
    if (yearsExp && yearsExp > 0) expScore = Math.min(1, yearsExp / 5);
    else expScore = sections.experience ? 0.5 : 0;

    const certScore = Math.min(1, certificates.length / 3);
    const projectScore = Math.min(1, projects.length / 3);
    const softFound = softSkillsFound.length;
    const softScoreBase = Math.min(1, (softFound / 4));
    const extraComm = (commLeadTeam.communication ? 1 : 0) + (commLeadTeam.leadership ? 1 : 0) + (commLeadTeam.team ? 1 : 0);
    const commLeadTeamScore = Math.min(1, (softScoreBase * 0.6) + (extraComm / 3) * 0.4);
    const skillsMatchRatio = skillMatch.score;

    // final score
    const finalScoreFloat =
      (skillsMatchRatio * 100 * WEIGHTS.skillsMatch) +
      (educationScore * 100 * WEIGHTS.educationCgpa) +
      (expScore * 100 * WEIGHTS.experience) +
      (certScore * 100 * WEIGHTS.certificates) +
      (projectScore * 100 * WEIGHTS.projects) +
      (commLeadTeamScore * 100 * WEIGHTS.softCommLeadTeam) +
      (sectionCoverage * 100 * WEIGHTS.sectionCoverage) +
      (semanticSim * 100 * WEIGHTS.semantic);

    const score = normalizeScore(finalScoreFloat);

    /* ----------------- RECOMMENDATIONS (based on JOB DESCRIPTION ONLY) ----------------- */
    // Prepare job tokens to send to external API or use locally
    const jdTokens = jobKeywords.slice(0, 20);

    let recBundle: RecommendationBundle = { courses: [], youtube: [], projects: [], skills: [] };
    let recNotes: string[] = [];

    try {
      // prefer external recommendation API if configured
      const apiRes = await fetchRecommendationsFromApi(jobDescription, jdTokens);
      if (apiRes) {
        recBundle = {
          courses: apiRes.courses || [],
          youtube: apiRes.youtube || [],
          projects: apiRes.projects || [],
          skills: apiRes.skills || []
        };
        if (Array.isArray(apiRes.notes)) recNotes = apiRes.notes;
      } else {
        // local JD-based fallback
        const local = recommendFromJobDescriptionLocal(jobDescription, 20);
        recBundle = { courses: local.courses, youtube: local.youtube, projects: local.projects, skills: local.skills };
        if (Array.isArray(local.notes)) recNotes = local.notes || [];
      }
    } catch (e) {
      console.warn("Recommendation generation failed, using local fallback:", e);
      const local = recommendFromJobDescriptionLocal(jobDescription, 20);
      recBundle = { courses: local.courses, youtube: local.youtube, projects: local.projects, skills: local.skills };
      if (Array.isArray(local.notes)) recNotes = local.notes || [];
    }

    // add automated notes for user improvements (scoring-based)
    if (skillMatch.missing && skillMatch.missing.length > 0) {
      recNotes.push(`Consider highlighting these JD keywords in your resume: ${skillMatch.missing.slice(0, 12).join(", ")}`);
    }
    if (!education.hasEducationSection) recNotes.push("Add a clear Education section (degree, institution, CGPA/percentage).");
    if (projects.length === 0) recNotes.push("Add 1-3 concise project descriptions showing metrics & your role.");
    if (certificates.length === 0) recNotes.push("Add relevant certifications (cloud, data, security) where applicable.");
    if (yearsExp === 0) recNotes.push("Include internships/part-time roles with dates to demonstrate experience.");

    // Final recommendations object (safe shapes)
    const rec = {
      courses: dedupeByUrl(recBundle.courses || []),
      youtube: dedupeByUrl(recBundle.youtube || []),
      projects: uniq(recBundle.projects || []),
      skills: uniq(recBundle.skills || []),
      notes: recNotes
    };

    const response = {
      score,
      breakdown: {
        skillsMatch: Math.round(skillsMatchRatio * 100),
        semantic: Math.round((semanticSim || 0) * 100),
        educationCgpa: Math.round(educationScore * 100),
        experience: Math.round(expScore * 100),
        certificates: Math.round(certScore * 100),
        projects: Math.round(projectScore * 100),
        softCommLeadTeam: Math.round(commLeadTeamScore * 100),
        sectionCoverage: Math.round(sectionCoverage * 100)
      },
      detected: {
        resumeSkills: resumeTechSkills,
        jdKeywords: jobKeywords.slice(0, 40),
        matchedKeywords: skillMatch.matched,
        missingKeywords: skillMatch.missing,
        education,
        cgpa: cgpaObj,
        yearsExperience: yearsExp,
        certificates,
        projects,
        softSkills: softSkillsFound,
        communicationLeadershipTeam: commLeadTeam,
        extractionPreview: resumeText.slice(0, 1200)
      },
      recommendations: rec,
      debug: {
        semantic: semanticDebug,
        recommendationApi: process.env.RECOMMEND_API_URL ? "attempted" : "not-configured"
      }
    };

    return NextResponse.json(response);
  } catch (err: any) {
    console.error("ATS route error:", err);
    return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
  }
}
