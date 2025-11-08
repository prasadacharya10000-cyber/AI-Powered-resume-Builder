// app/api/ats/extract/route.ts
import { NextResponse } from "next/server";
import path from "path";
import mammoth from "mammoth";

/**
 * Resume extractor + optional cloud OCR (OCR.Space)
 * - POST multipart/form-data with a file (any key, prefer resumeFile)
 * - OR POST multipart/form-data with resumeText field (paste)
 * - Query param: ?ocr=cloud  or ?ocr=true  -> force cloud OCR (if key available)
 * - Returns: { text: string, method: string, warning?: string }
 */

async function tryPdfParse(buffer: Buffer) {
  try {
    const pdfParseMod: any = await import("pdf-parse");
    const pdfFn = pdfParseMod.default ?? pdfParseMod;
    const parsed = await pdfFn(buffer);
    const text = parsed?.text ? String(parsed.text).trim() : "";
    return text || "";
  } catch (err) {
    console.warn("tryPdfParse failed:", (err as any)?.message ?? err);
    return "";
  }
}

async function tryMammoth(buffer: Buffer) {
  try {
    const res = await mammoth.extractRawText({ buffer });
    return (res?.value ?? "").toString().trim();
  } catch (err) {
    console.warn("tryMammoth failed:", (err as any)?.message ?? err);
    return "";
  }
}

function getExtFromFilename(filename?: string, mimeType?: string) {
  const ext = filename ? path.extname(filename).toLowerCase() : "";
  if (ext) return ext;
  if (mimeType === "application/pdf") return ".pdf";
  if (mimeType?.includes("word")) return ".docx";
  return "";
}

async function callOcrSpace(buffer: Buffer, filename?: string) {
  const apiKey = process.env.OCR_SPACE_API_KEY;
  if (!apiKey) throw new Error("OCR_SPACE_API_KEY not set");

  const uint8 = new Uint8Array(buffer);
  const form = new FormData();
  const blob = new Blob([uint8]);
  form.append("file", blob as any, filename || "file.pdf");
  form.append("isOverlayRequired", "false");
  form.append("OCREngine", "2");
  form.append("apikey", apiKey);

  const res = await fetch("https://api.ocr.space/parse/image", {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const raw = await res.text().catch(() => "");
    throw new Error(`OCR.Space responded ${res.status}: ${raw}`);
  }

  const json = await res.json();
  if (!json || !json.ParsedResults || json.ParsedResults.length === 0) {
    return { text: "", raw: json };
  }
  const text = json.ParsedResults.map((p: any) => p.ParsedText || "").join("\n\n").trim();
  return { text, raw: json };
}

export async function POST(req: Request) {
  try {
    const url = new URL(req.url);
    const ocrRequested =
      url.searchParams.get("ocr") === "cloud" ||
      url.searchParams.get("ocr") === "true" ||
      url.searchParams.get("ocr") === "cloud=true";

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        { text: "", method: "none", warning: "Expected multipart/form-data (file upload or pasted text)." },
        { status: 400 }
      );
    }

    const fd = await req.formData();

    // If caller provided pasted text in the form, capture it
    const pastedTextVal = fd.get("resumeText") ?? fd.get("text") ?? "";
    const pastedText = typeof pastedTextVal === "string" ? pastedTextVal.trim() : "";

    // Locate first File entry (if any)
    const iter = (fd as any).entries();
    let next = iter.next();
    let file: File | null = null;
    while (!next.done) {
      const [k, v] = next.value as [string, FormDataEntryValue];
      if (v instanceof File) {
        file = v as File;
        break;
      }
      next = iter.next();
    }

    // If no file but pasted text exists -> return pasted text right away (paste-only flow)
    if ((!file || (file as File).size === 0) && pastedText && pastedText.length > 0) {
      return NextResponse.json({ text: pastedText, method: "paste", warning: null });
    }

    if (!file) {
      return NextResponse.json({ text: "", method: "none", warning: "No file uploaded and no pasted text found" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const mimeType = (file as File).type || undefined;
    const filename = (file as File).name || undefined;
    const ext = getExtFromFilename(filename, mimeType);

    let text = "";
    let method = "none";
    let warning: string | null = null;

    // Try local extraction based on extension/mime
    if (ext === ".pdf" || mimeType === "application/pdf" || filename?.toLowerCase().endsWith(".pdf")) {
      const p1 = await tryPdfParse(buffer);
      if (p1 && p1.length > 20) {
        text = p1;
        method = "pdf-parse";
      }

      if (!text || text.length < 20) {
        warning = "No selectable text found in PDF. The file may be a scanned image PDF — cloud OCR recommended.";
        method = "none";
      }
    } else if (ext === ".docx" || mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      const docx = await tryMammoth(buffer);
      if (docx && docx.length > 10) {
        text = docx;
        method = "mammoth";
      } else {
        method = "none";
        warning = "DOCX extraction returned empty text.";
      }
    } else {
      try {
        const txt = buffer.toString("utf-8").trim();
        if (txt && txt.length > 0) {
          text = txt;
          method = "plain";
        } else {
          method = "none";
          warning = "Empty or unsupported file.";
        }
      } catch (err) {
        method = "none";
        warning = "Could not decode file as text.";
      }
    }

    // If file extraction failed (little/no text) but the user pasted text, use pasted text as fallback
    if ((!text || text.trim().length < 10) && pastedText && pastedText.length > 5) {
      text = pastedText;
      method = method === "none" ? "paste-fallback" : `${method}+paste-fallback`;
      warning = null;
    }

    const ocrKey = process.env.OCR_SPACE_API_KEY;
    const shouldAttemptOcrSpace = ocrRequested || ((!text || text.length < 20) && !!ocrKey);

    if (shouldAttemptOcrSpace) {
      if (!ocrKey) {
        if (!text || text.length < 20) {
          return NextResponse.json({
            text: text || "",
            method: method || "none",
            warning:
              "No selectable text found. To extract text from scanned PDFs enable cloud OCR (set OCR_SPACE_API_KEY in server), or paste resume text manually.",
          });
        }
      } else {
        try {
          const ocrRes = await callOcrSpace(buffer, filename);
          const ocrText = (ocrRes && ocrRes.text) ? String(ocrRes.text).trim() : "";
          if (ocrText && ocrText.length > 20) {
            return NextResponse.json({ text: ocrText, method: "ocr.space", warning: null });
          } else {
            // If cloud OCR returned little, but we have a pasted fallback, return that
            if (pastedText && pastedText.length > 5) {
              return NextResponse.json({ text: pastedText, method: "ocr.space+paste-fallback", warning: "Cloud OCR returned little text; using pasted text fallback." });
            }
            return NextResponse.json({ text: ocrText || "", method: "ocr.space", warning: "Cloud OCR ran but returned little text." });
          }
        } catch (err: any) {
          console.error("OCR.Space error:", err);
          // If OCR failed but we have a pasted fallback, return that
          if (pastedText && pastedText.length > 5) {
            return NextResponse.json({ text: pastedText, method: "ocr.space-error+paste-fallback", warning: "Cloud OCR failed; using pasted text fallback." });
          }
          if (text && text.length > 0) {
            return NextResponse.json({ text, method, warning: "Cloud OCR attempted and failed; returning local extracted text." });
          }
          return NextResponse.json({ text: "", method: "ocr.space-error", warning: `Cloud OCR failed: ${String(err?.message || err)}` }, { status: 500 });
        }
      }
    }

    return NextResponse.json({
      text: text || "",
      method: method || "none",
      warning: (text && text.length > 0) ? null : (warning || "No selectable text found. Re-upload with a text-based PDF/DOCX or paste resume text manually."),
    });
  } catch (err: any) {
    console.error("extract route unexpected error:", err);
    return NextResponse.json({ text: "", method: "none", warning: String(err?.message || err) }, { status: 500 });
  }
}
