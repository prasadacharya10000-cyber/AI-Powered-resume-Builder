// // app/api/screen/route.ts
// import { NextResponse } from "next/server";
// import path from "path";
// import mammoth from "mammoth";
// import { normalizeText, tokenize, topKeywordsFromText, tfVector, cosineSimilarity, extractContact, extractSkillTokens, extractYears } from "@/lib/utils/text";

// /* ---------- extraction helpers (re-used) ---------- */

// async function tryPdfParse(buffer: Buffer) {
//   try {
//     const pdfParseMod: any = await import("pdf-parse");
//     const pdfFn = pdfParseMod.default ?? pdfParseMod;
//     const parsed = await pdfFn(buffer);
//     return (parsed?.text || "").toString().trim();
//   } catch (e) {
//     return "";
//   }
// }

// async function tryPdfJs(buffer: Buffer) {
//   try {
//     const pdfjsLib: any = await import("pdfjs-dist/legacy/build/pdf");
//     const uint8 = new Uint8Array(buffer);
//     const loadingTask = pdfjsLib.getDocument({ data: uint8 });
//     const doc = await loadingTask.promise;
//     let fullText = "";
//     const numPages = doc.numPages || 0;
//     for (let i = 1; i <= numPages; i++) {
//       try {
//         const page = await doc.getPage(i);
//         const content = await page.getTextContent();
//         const pageText = content.items.map((it: any) => it.str || "").join(" ");
//         if (pageText && pageText.trim()) fullText += pageText + "\n\n";
//       } catch (perr) {}
//     }
//     return (fullText || "").trim();
//   } catch (e) {
//     return "";
//   }
// }

// async function tryMammoth(buffer: Buffer) {
//   try {
//     const res = await mammoth.extractRawText({ buffer });
//     return (res?.value || "").toString().trim();
//   } catch (e) {
//     return "";
//   }
// }

// /* OCR.Space fallback (server-side safe) */
// async function callOcrSpace(buffer: Buffer, filename?: string) {
//   const API_KEY = process.env.OCR_SPACE_API_KEY;
//   if (!API_KEY) throw new Error("OCR_SPACE_API_KEY not set");
//   const uint8 = new Uint8Array(buffer);
//   const blob = new Blob([uint8]);
//   const fd = new FormData();
//   fd.append("file", blob as any, filename || "file.pdf");
//   fd.append("apikey", API_KEY);
//   fd.append("OCREngine", "2");
//   const res = await fetch("https://api.ocr.space/parse/image", { method: "POST", body: fd });
//   const json = await res.json();
//   if (!json || !json.ParsedResults || json.ParsedResults.length === 0) return "";
//   return json.ParsedResults.map((p:any)=>p.ParsedText||"").join("\n\n").trim();
// }

// /* try extracting text from a file buffer */
// async function extractTextFromBuffer(buffer: Buffer, mimeType?: string, filename?: string) {
//   const ext = (filename ? path.extname(filename).toLowerCase() : "") || (mimeType === "application/pdf" ? ".pdf" : "");
//   if (ext === ".pdf" || mimeType === "application/pdf" || (filename||"").toLowerCase().endsWith(".pdf")) {
//     const p1 = await tryPdfParse(buffer);
//     if (p1 && p1.length > 20) return { text: p1, method: "pdf-parse" };
//     const p2 = await tryPdfJs(buffer);
//     if (p2 && p2.length > 20) return { text: p2, method: "pdfjs-dist" };
//     // fallback try OCR if key exists
//     if (process.env.OCR_SPACE_API_KEY) {
//       const ocr = await callOcrSpace(buffer, filename);
//       if (ocr && ocr.length > 20) return { text: ocr, method: "ocr.space" };
//     }
//     return { text: "", method: "none" };
//   } else if (ext === ".docx" || mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
//     const docx = await tryMammoth(buffer);
//     if (docx && docx.length > 10) return { text: docx, method: "mammoth" };
//     return { text: "", method: "none" };
//   } else {
//     try {
//       const txt = buffer.toString("utf-8").trim();
//       if (txt && txt.length > 0) return { text: txt, method: "plain" };
//     } catch (e) {}
//     // fallback OCR?
//     if (process.env.OCR_SPACE_API_KEY) {
//       const ocr = await callOcrSpace(buffer, filename);
//       if (ocr && ocr.length > 20) return { text: ocr, method: "ocr.space" };
//     }
//     return { text: "", method: "none" };
//   }
// }

// /* ---------- Scoring model ---------- 
//    Weighted combination of:
//     - keyword match ratio (JD keywords found in resume)
//     - skill overlap ratio (common skills)
//     - cosine similarity between jobdesc and resume (tf vectors)
//     - seniority match (years)
//     - section presence (skills/experience/education)
// */
// function scoreResumeAgainstJD(jobDesc: string, resumeText: string) {
//   const jdTokens = tokenize(jobDesc);
//   const resTokens = tokenize(resumeText);

//   const jdTop = topKeywordsFromText(jobDesc, 50);
//   const jdTopSet = new Set(jdTop);

//   // keyword match
//   const matchedKeywords: string[] = [];
//   for (const k of jdTop) {
//     if (resumeText.toLowerCase().includes(k)) matchedKeywords.push(k);
//   }
//   const keywordRatio = jdTop.length ? matchedKeywords.length / jdTop.length : 0;

//   // skill overlap
//   const jdSkills = extractSkillTokens(jobDesc);
//   const resSkills = extractSkillTokens(resumeText);
//   const skillOverlap = jdSkills.length ? (resSkills.filter(s=>jdSkills.includes(s)).length / jdSkills.length) : (resSkills.length>0? Math.min(1, resSkills.length/6) : 0);

//   // cosine similarity (tf)
//   const v1 = tfVector(jdTokens);
//   const v2 = tfVector(resTokens);
//   const cosSim = cosineSimilarity(v1, v2);

//   // years / seniority
//   const jdYears = extractYears(jobDesc) || 0;
//   const resYears = extractYears(resumeText) || 0;
//   let seniorityScore = 0;
//   if (jdYears === 0) seniorityScore = 1;
//   else seniorityScore = Math.max(0, Math.min(1, resYears / jdYears));

//   // sections detection (simple)
//   const hasSkills = /skill[s]?:/i.test(resumeText) || extractSkillTokens(resumeText).length > 0;
//   const hasExperience = /experience|employment|work history|professional experience/i.test(resumeText);
//   const hasEducation = /education|degree|bachelor|master|phd|college/i.test(resumeText);
//   const sectionsScore = (Number(hasSkills) + Number(hasExperience) + Number(hasEducation)) / 3;

//   // final weighted score (0..100)
//   const weights = { keyword: 0.45, skill: 0.2, cos: 0.15, seniority: 0.1, sections: 0.1 };
//   const final = Math.round(
//     (keywordRatio * 100 * weights.keyword) +
//     (skillOverlap * 100 * weights.skill) +
//     (cosSim * 100 * weights.cos) +
//     (seniorityScore * 100 * weights.seniority) +
//     (sectionsScore * 100 * weights.sections)
//   );

//   // Explanation pieces
//   const explanation = {
//     keywordRatio,
//     matchedKeywords,
//     totalKeywords: jdTop.length,
//     jdSkills,
//     resSkills,
//     skillOverlap,
//     cosSim,
//     seniorityScore,
//     jdYears,
//     resYears,
//     sections: { hasSkills, hasExperience, hasEducation }
//   };

//   return { score: final, explanation };
// }

// /* ---------- Route handler ---------- */

// export async function POST(req: Request) {
//   try {
//     const contentType = req.headers.get("content-type") || "";
//     let bodyJson: any = {};
//     let filesData: Array<{ name: string, text: string, method: string }> = [];

//     if (contentType.includes("multipart/form-data")) {
//       const fd = await req.formData();
//       const jobDescription = fd.get("jobDescription")?.toString() || "";
//       // collect all files from formData
//       const files: File[] = [];
//       const iter = (fd as any).entries();
//       let next = iter.next();
//       while (!next.done) {
//         const [k, v] = next.value as [string, FormDataEntryValue];
//         if (v instanceof File) files.push(v as File);
//         next = iter.next();
//       }

//       // fallback: if no 'files' found, attempt file under 'files[]' etc already covered
//       // parse files
//       for (const f of files) {
//         const arrayBuffer = await f.arrayBuffer();
//         const buffer = Buffer.from(arrayBuffer);
//         const mime = (f as File).type || undefined;
//         const filename = (f as File).name || undefined;
//         const extracted = await extractTextFromBuffer(buffer, mime, filename);
//         filesData.push({ name: filename || "file", text: (extracted.text||extracted) || "", method: extracted.method || "extracted" });
//       }

//       bodyJson.jobDescription = jobDescription;
//     } else {
//       bodyJson = await req.json().catch(()=>({}));
//     }

//     const jobDescription = (bodyJson.jobDescription || "").toString();
//     if (!jobDescription) return NextResponse.json({ error: "Job description required" }, { status: 400 });
//     if (filesData.length === 0) return NextResponse.json({ error: "No resume files uploaded" }, { status: 400 });

//     // Score each resume
//     const scored = filesData.map(fd => {
//       const txt = fd.text || "";
//       const parsedTxt = normalizeText(txt);
//       const res = scoreResumeAgainstJD(jobDescription, parsedTxt);
//       return {
//         name: fd.name,
//         method: fd.method,
//         score: res.score,
//         explanation: res.explanation,
//         preview: (txt || "").slice(0, 800)
//       };
//     });

//     // sort descending by score
//     scored.sort((a,b)=>b.score - a.score);

//     // Add ranking position and "why shortlisted" human-friendly reason
//     const results = scored.map((s, idx) => {
//       const reason = [
//         `Matched ${s.explanation.matchedKeywords.length}/${s.explanation.totalKeywords} JD keywords`,
//         s.explanation.resSkills && s.explanation.resSkills.length ? `Skills matched: ${s.explanation.resSkills.slice(0,6).join(", ")}` : null,
//         `Cosine similarity: ${(s.explanation.cosSim||0).toFixed(2)}`,
//         s.explanation.jdYears ? `Seniority match: ${Math.round((s.explanation.seniorityScore||0)*100)}%` : null
//       ].filter(Boolean).join("; ");
//       return { rank: idx+1, ...s, reason };
//     });

//     return NextResponse.json({ total: results.length, results });
//   } catch (err:any) {
//     console.error("screen route error:", err);
//     return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
//   }
// }


// app/api/screen/route.ts
import { NextResponse } from "next/server";
import path from "path";
import mammoth from "mammoth";
import {
  normalizeText,
  tokenize,
  topKeywordsFromText,
  tfVector,
  cosineSimilarity,
  extractSkillTokens,
  extractYears,
} from "@/lib/utils/text";

/* ---------- small utility: safeToString ---------- */
function safeToString(v: any) {
  if (v === undefined || v === null) return "";
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  try {
    return JSON.stringify(v);
  } catch {
    try {
      return String(v);
    } catch {
      return "";
    }
  }
}

/* ---------- extraction helpers (robust) ---------- */

async function tryPdfParse(buffer: Buffer) {
  try {
    const pdfParseMod: any = await import("pdf-parse");
    const pdfFn = pdfParseMod.default ?? pdfParseMod;
    const parsed = await pdfFn(buffer);
    const txt = (parsed?.text || "").toString().trim();
    if (txt && txt.length > 8) return txt;
    return "";
  } catch (e) {
    console.warn("tryPdfParse failed:", (e as any)?.message ?? e);
    return "";
  }
}

async function tryPdfJsExtract(buffer: Buffer) {
  try {
    // import pdfjs-dist dynamically (legacy build for Node)
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf");
    // Some environments require setting workerSrc - but server-side Node usage typically works without it.
    const loadingTask = pdfjs.getDocument({ data: buffer });
    const pdf = await loadingTask.promise;
    const maxPages = pdf.numPages || 0;
    const pageTexts: string[] = [];
    for (let i = 1; i <= maxPages; i++) {
      try {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items?.map((it: any) => (it.str || "")).join(" ") || "";
        if (pageText && pageText.trim().length > 0) pageTexts.push(pageText.trim());
      } catch (pe) {
        // ignore page-level failures
        console.warn(`pdfjs page ${i} extraction failed:`, (pe as any)?.message ?? pe);
      }
    }
    const joined = pageTexts.join("\n\n").trim();
    return joined || "";
  } catch (e) {
    console.warn("tryPdfJsExtract failed:", (e as any)?.message ?? e);
    return "";
  }
}

async function tryMammoth(buffer: Buffer) {
  try {
    const res = await mammoth.extractRawText({ buffer });
    return (res?.value || "").toString().trim();
  } catch (err) {
    console.warn("tryMammoth failed:", (err as any)?.message ?? err);
    return "";
  }
}

/* OCR.Space fallback (server-side safe) */
async function callOcrSpace(buffer: Buffer, filename?: string) {
  const API_KEY = process.env.OCR_SPACE_API_KEY;
  if (!API_KEY) throw new Error("OCR_SPACE_API_KEY not set");
  const uint8 = new Uint8Array(buffer);
  const blob = new Blob([uint8]);
  const fd = new FormData();
  fd.append("file", blob as any, filename || "file.pdf");
  fd.append("apikey", API_KEY);
  fd.append("OCREngine", "2");
  fd.append("isOverlayRequired", "false");
  const res = await fetch("https://api.ocr.space/parse/image", { method: "POST", body: fd });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`OCR.Space responded ${res.status}: ${text}`);
  }
  const json = await res.json().catch(() => null);
  if (!json || !json.ParsedResults || json.ParsedResults.length === 0) return "";
  return json.ParsedResults.map((p: any) => p.ParsedText || "").join("\n\n").trim();
}

/* try extracting text from a file buffer (robust chain) */
async function extractTextFromBuffer(buffer: Buffer, mimeType?: string, filename?: string) {
  const ext = (filename ? path.extname(filename).toLowerCase() : "") || (mimeType === "application/pdf" ? ".pdf" : "");
  // Prefer pdf parsing chain for PDFs
  if (ext === ".pdf" || mimeType === "application/pdf" || (filename || "").toLowerCase().endsWith(".pdf")) {
    // 1) try pdf-parse
    const p1 = await tryPdfParse(buffer);
    if (p1 && p1.length > 20) return { text: p1, method: "pdf-parse" };

    // 2) try pdfjs as alternate parser
    const p2 = await tryPdfJsExtract(buffer);
    if (p2 && p2.length > 20) return { text: p2, method: "pdfjs" };

    // 3) try OCR.Space if API key present
    if (process.env.OCR_SPACE_API_KEY) {
      try {
        const ocr = await callOcrSpace(buffer, filename);
        if (ocr && ocr.length > 20) return { text: ocr, method: "ocr.space" };
      } catch (e) {
        console.warn("OCR.Space attempt failed:", (e as any)?.message ?? e);
      }
    }

    // nothing found
    return { text: "", method: "none" };
  } else if (ext === ".docx" || mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const docx = await tryMammoth(buffer);
    if (docx && docx.length > 10) return { text: docx, method: "mammoth" };
    // fallback: treat as binary -> no text
    return { text: "", method: "none" };
  } else {
    // try decode as UTF-8 plain text
    try {
      const txt = buffer.toString("utf-8").trim();
      if (txt && txt.length > 0) return { text: txt, method: "plain" };
    } catch (e) {
      console.warn("plain text decode failed:", (e as any)?.message ?? e);
    }
    // if OCR key present, try OCR as last resort
    if (process.env.OCR_SPACE_API_KEY) {
      try {
        const ocr = await callOcrSpace(buffer, filename);
        if (ocr && ocr.length > 20) return { text: ocr, method: "ocr.space" };
      } catch (e) {
        console.warn("OCR.Space attempt failed:", (e as any)?.message ?? e);
      }
    }
    return { text: "", method: "none" };
  }
}

/* ---------- Scoring (unchanged) ---------- */
function scoreResumeAgainstJD(jobDesc: string, resumeText: string) {
  const jdTokens = tokenize(jobDesc || "");
  const resTokens = tokenize(resumeText || "");
  const jdTop = topKeywordsFromText(jobDesc || "", 50);

  // keyword match
  const matchedKeywords: string[] = [];
  for (const k of jdTop) {
    if ((resumeText || "").toLowerCase().includes(k)) matchedKeywords.push(k);
  }
  const keywordRatio = jdTop.length ? matchedKeywords.length / jdTop.length : 0;

  // skills
  const jdSkills = extractSkillTokens(jobDesc || "");
  const resSkills = extractSkillTokens(resumeText || "");
  const skillOverlap = jdSkills.length ? resSkills.filter((s) => jdSkills.includes(s)).length / jdSkills.length : resSkills.length > 0 ? Math.min(1, resSkills.length / 6) : 0;

  // cosine similarity
  const v1 = tfVector(jdTokens);
  const v2 = tfVector(resTokens);
  const cosSim = cosineSimilarity(v1, v2);

  // years / seniority
  const jdYears = extractYears(jobDesc || "") || 0;
  const resYears = extractYears(resumeText || "") || 0;
  let seniorityScore = 0;
  if (jdYears === 0) seniorityScore = 1;
  else seniorityScore = Math.max(0, Math.min(1, resYears / jdYears));

  // sections detection
  const hasSkills = /skill[s]?:/i.test(resumeText || "") || extractSkillTokens(resumeText || "").length > 0;
  const hasExperience = /experience|employment|work history|professional experience/i.test(resumeText || "");
  const hasEducation = /education|degree|bachelor|master|phd|college/i.test(resumeText || "");
  const sectionsScore = (Number(hasSkills) + Number(hasExperience) + Number(hasEducation)) / 3;

  const weights = { keyword: 0.45, skill: 0.2, cos: 0.15, seniority: 0.1, sections: 0.1 };
  const final = Math.round(
    (keywordRatio * 100 * weights.keyword) +
      (skillOverlap * 100 * weights.skill) +
      (cosSim * 100 * weights.cos) +
      (seniorityScore * 100 * weights.seniority) +
      (sectionsScore * 100 * weights.sections)
  );

  const explanation = {
    keywordRatio,
    matchedKeywords,
    totalKeywords: jdTop.length,
    jdSkills,
    resSkills,
    skillOverlap,
    cosSim,
    seniorityScore,
    jdYears,
    resYears,
    sections: { hasSkills, hasExperience, hasEducation },
  };

  return { score: final, explanation };
}

/* ---------- Route handler ---------- */
export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let bodyJson: any = {};
    const filesData: Array<{ name: string; text: string; method: string }> = [];

    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();
      const jobDescription = safeToString(fd.get("jobDescription") ?? fd.get("job") ?? fd.get("description") ?? "");

      // collect *only* File entries from this multipart request
      const files: File[] = [];
      const iter = (fd as any).entries();
      let next = iter.next();
      while (!next.done) {
        const [k, v] = next.value as [string, FormDataEntryValue];
        if (v instanceof File) files.push(v as File);
        next = iter.next();
      }

      // process files uploaded in this request only
      for (const f of files) {
        const arrayBuffer = await f.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const mime = safeToString((f as File).type || "");
        const filename = safeToString((f as File).name || "");
        try {
          const extracted = await extractTextFromBuffer(buffer, mime || undefined, filename || undefined);
          const text = safeToString((extracted as any).text ?? "");
          const method = safeToString((extracted as any).method ?? "extracted");
          filesData.push({ name: filename || "file", text, method });
        } catch (e) {
          console.warn("file extraction error for", filename, (e as any)?.message ?? e);
          filesData.push({ name: filename || "file", text: "", method: "error" });
        }
      }

      bodyJson.jobDescription = jobDescription;
    } else {
      bodyJson = await req.json().catch(() => ({}));
    }

    const jobDescription = safeToString(bodyJson.jobDescription || "");
    if (!jobDescription) return NextResponse.json({ error: "Job description required" }, { status: 400 });
    if (filesData.length === 0) return NextResponse.json({ error: "No resume files uploaded (or extraction failed). If PDFs are scanned, set OCR_SPACE_API_KEY to enable cloud OCR." }, { status: 400 });

    // Score only the uploaded files
    const scored = filesData.map((fd) => {
      const txt = safeToString(fd.text);
      const parsedTxt = normalizeText(txt);
      const res = scoreResumeAgainstJD(jobDescription, parsedTxt);
      return {
        name: safeToString(fd.name),
        method: safeToString(fd.method),
        score: res.score,
        explanation: res.explanation,
        preview: safeToString(txt).slice(0, 1000),
      };
    });

    // sort descending by score
    scored.sort((a, b) => b.score - a.score);

    // Build results with rank + friendly reason
    const results = scored.map((s, idx) => {
      const matchedCount = Number(s.explanation.matchedKeywords?.length ?? 0);
      const totalKeywords = Number(s.explanation.totalKeywords ?? 0);
      const skillsMatched = Array.isArray(s.explanation.resSkills) ? s.explanation.resSkills : s.explanation.resSkills ?? [];
      const reasonParts: string[] = [
        `Matched ${matchedCount}/${totalKeywords} JD keywords`,
        Array.isArray(skillsMatched) && skillsMatched.length ? `Skills matched: ${skillsMatched.slice(0, 6).join(", ")}` : null,
        `Cosine similarity: ${(s.explanation.cosSim ?? 0).toFixed(2)}`,
        s.explanation.jdYears ? `Seniority match: ${Math.round((s.explanation.seniorityScore ?? 0) * 100)}%` : null,
      ].filter(Boolean) as string[];

      const reason = reasonParts.join("; ");
      return { rank: idx + 1, ...s, reason };
    });

    return NextResponse.json({ total: results.length, results });
  } catch (err: any) {
    console.error("screen route error:", err);
    return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
  }
}
