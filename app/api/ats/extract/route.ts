//corected version
// app/api/ats/extract/route.ts
import { NextResponse } from "next/server";
import mammoth from "mammoth";

/* =====================================================
   PDF TEXT EXTRACTION (TEXT-BASED PDFs)
===================================================== */
async function extractPdfText(buffer: Buffer): Promise<string> {
  try {
    const mod: any = await import("pdf-parse");
    const pdfParse = mod.default || mod;
    const data = await pdfParse(buffer);
    return (data?.text || "").trim();
  } catch (err) {
    console.error("PDF parse failed:", err);
    return "";
  }
}

/* =====================================================
   DOCX EXTRACTION
===================================================== */
async function extractDocxText(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return (result?.value || "").trim();
  } catch (err) {
    console.error("DOCX parse failed:", err);
    return "";
  }
}

/* =====================================================
   OCR EXTRACTION (FULL – NOTHING SKIPPED)
===================================================== */
async function extractWithOCR(buffer: Buffer, filename: string): Promise<string> {
  const apiKey = process.env.OCR_SPACE_API_KEY;
  if (!apiKey) {
    throw new Error("OCR_SPACE_API_KEY not configured");
  }

  // Buffer → Uint8Array → Blob (FIXED)
  const uint8 = new Uint8Array(buffer);
  const blob = new Blob([uint8]);

  const form = new FormData();
  form.append("apikey", apiKey);
  form.append("file", blob, filename);
  form.append("OCREngine", "2");                 // Best accuracy
  form.append("isOverlayRequired", "true");      // IMPORTANT
  form.append("scale", "true");
  form.append("detectOrientation", "true");

  const res = await fetch("https://api.ocr.space/parse/image", {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const raw = await res.text();
    throw new Error(`OCR.Space error ${res.status}: ${raw}`);
  }

  const json = await res.json();

  let fullText = "";

  /* ---------- ParsedText (ALL PAGES) ---------- */
  if (Array.isArray(json?.ParsedResults)) {
    for (const page of json.ParsedResults) {
      if (page?.ParsedText) {
        fullText += page.ParsedText + "\n";
      }
    }
  }

  /* ---------- TextOverlay (CRITICAL – TABLES, COLUMNS) ---------- */
  if (Array.isArray(json?.ParsedResults)) {
    for (const page of json.ParsedResults) {
      const lines = page?.TextOverlay?.Lines;
      if (!Array.isArray(lines)) continue;

      for (const line of lines) {
        if (!Array.isArray(line.Words)) continue;
        const lineText = line.Words
          .map((w: any) => w.WordText)
          .join(" ");
        fullText += lineText + "\n";
      }
    }
  }

  /* ---------- CLEANUP ---------- */
  fullText = fullText
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+/g, " ")
    .trim();

  if (!fullText || fullText.length < 50) {
    throw new Error("OCR returned insufficient text");
  }

  return fullText;
}

/* =====================================================
   ROUTE HANDLER
===================================================== */
export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    /* ---------- PASTED TEXT (HIGHEST PRIORITY) ---------- */
    const pastedText = String(formData.get("resumeText") || "").trim();
    if (pastedText.length > 50) {
      return NextResponse.json({
        text: pastedText,
        method: "paste",
      });
    }

    /* ---------- FILE ---------- */
    const file = formData.get("resumeFile");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No resume file or pasted text provided" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = file.name.toLowerCase();

    let extractedText = "";
    let method = "";

    /* ---------- PDF ---------- */
    if (filename.endsWith(".pdf")) {
      extractedText = await extractPdfText(buffer);
      method = "pdf-parse";

      // Fallback to OCR if PDF text is weak
      if (extractedText.length < 100) {
        extractedText = await extractWithOCR(buffer, file.name);
        method = "ocr.space";
      }
    }

    /* ---------- DOCX ---------- */
    else if (filename.endsWith(".docx")) {
      extractedText = await extractDocxText(buffer);
      method = "mammoth";
    }

    /* ---------- IMAGE ---------- */
    else if (file.type.startsWith("image/")) {
      extractedText = await extractWithOCR(buffer, file.name);
      method = "ocr.space";
    }

    /* ---------- UNSUPPORTED ---------- */
    else {
      return NextResponse.json(
        { error: "Unsupported file format" },
        { status: 400 }
      );
    }

    if (!extractedText || extractedText.length < 50) {
      return NextResponse.json(
        { error: "Failed to extract full resume text" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      text: extractedText,
      method,
    });

  } catch (err: any) {
    console.error("OCR EXTRACTION ERROR:", err);
    return NextResponse.json(
      { error: err.message || "Resume extraction failed" },
      { status: 500 }
    );
  }
}



