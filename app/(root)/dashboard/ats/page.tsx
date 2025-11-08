// app/(root)/dashboard/ats/page.tsx
"use client";

import React, { useRef, useState } from "react";
import PageWrapper from "@/components/common/PageWrapper";
import Header from "@/components/layout/Header";

export default function ATSPage() {
  const [jobDesc, setJobDesc] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [extracting, setExtracting] = useState(false);
  const [extractMethod, setExtractMethod] = useState<string | null>(null);
  const [extractWarning, setExtractWarning] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    setResumeFile(f);
    setResult(null);
    setResumeText("");
    setExtractMethod(null);
    setExtractWarning(null);

    if (f) {
      await attemptExtractionWithAutoOCR(f);
    }
  }

  function removeFile() {
    setResumeFile(null);
    setResumeText("");
    setExtractMethod(null);
    setExtractWarning(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function isPdfFile(file: File) {
    const name = file.name || "";
    const t = file.type || "";
    return name.toLowerCase().endsWith(".pdf") || t === "application/pdf";
  }

  async function safeParseJson(res: Response) {
    try {
      const t = await res.text();
      return t ? JSON.parse(t) : null;
    } catch {
      return null;
    }
  }

  async function attemptExtractionWithAutoOCR(file: File) {
    setExtracting(true);
    setExtractMethod(null);
    setExtractWarning(null);

    try {
      const form = new FormData();
      form.append("resumeFile", file, file.name);

      const res = await fetch("/api/ats/extract", { method: "POST", body: form });
      const json = await safeParseJson(res);

      if (!res.ok) {
        const warn = json?.warning || json?.error || `Extraction error ${res.status}`;
        setExtractWarning(String(warn));
        if (isPdfFile(file)) {
          await runCloudOCRForFile(file);
        }
        return;
      }

      const extractedText = (json?.text || "").trim();
      const method = json?.method ?? null;
      const warning = json?.warning ?? null;

      setExtractMethod(method);
      setExtractWarning(warning ?? null);

      if (extractedText && extractedText.length > 10) {
        setResumeText(extractedText);
        return;
      }

      if ((method === "none" || !extractedText) && isPdfFile(file)) {
        await runCloudOCRForFile(file);
      } else if (!extractedText) {
        setExtractWarning(warning || "No text extracted from file. Try re-uploading or paste resume text manually.");
      }
    } catch (err) {
      console.error("attemptExtraction error:", err);
      setExtractWarning(String((err as Error).message || err));
    } finally {
      setExtracting(false);
    }
  }

  async function runCloudOCRForFile(file: File) {
    setExtracting(true);
    setExtractMethod(null);
    setExtractWarning("Running cloud OCR... this may take a few seconds.");

    try {
      const form = new FormData();
      form.append("resumeFile", file, file.name);

      const res = await fetch("/api/ats/extract?ocr=cloud=true", { method: "POST", body: form });
      const json = await safeParseJson(res);

      if (!res.ok) {
        const msg = json?.warning || json?.error || `Cloud OCR failed ${res.status}`;
        setExtractWarning(String(msg));
        return;
      }

      const extractedText = (json?.text || "").trim();
      const method = json?.method ?? "ocr.space";
      const warning = json?.warning ?? null;

      setExtractMethod(method);
      setExtractWarning(warning ?? null);

      if (extractedText && extractedText.length > 10) {
        setResumeText(extractedText);
        return;
      } else {
        setExtractWarning(warning || "Cloud OCR ran but returned little text. The document may be non-standard or encrypted.");
      }
    } catch (err) {
      console.error("runCloudOCRForFile error:", err);
      setExtractWarning(String((err as Error).message || err));
    } finally {
      setExtracting(false);
    }
  }

  async function submit() {
    setLoading(true);
    setResult(null);

    if (!jobDesc.trim()) {
      alert("Please paste the Job Description.");
      setLoading(false);
      return;
    }

    if (!resumeFile && !resumeText.trim()) {
      alert("Please upload your resume or paste your resume text.");
      setLoading(false);
      return;
    }

    if (!resumeFile && resumeText.trim().length < 6) {
      const ok = confirm("Pasted resume text looks very short. Continue anyway?");
      if (!ok) { setLoading(false); return; }
    }

    try {
      const form = new FormData();
      form.append("jobDescription", jobDesc);

      const trimmed = resumeText.trim();
      if (trimmed) form.append("resumeText", trimmed);

      if (resumeFile) {
        form.append("resumeFile", resumeFile, resumeFile.name);
      }

      const res = await fetch("/api/ats", { method: "POST", body: form });
      const text = await res.text();
      let json: any = null;
      try { json = JSON.parse(text); } catch (_) { json = null; }

      if (!res.ok) {
        setResult({ error: json?.error || `Server error ${res.status}`, raw: text });
        setLoading(false);
        return;
      }

      setResult(json ?? text);
      window.scrollTo({ top: 600, behavior: "smooth" });
    } catch (err) {
      console.error("[ATS] fetch error:", err);
      setResult({ error: (err as Error).message || String(err) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageWrapper>
      <Header />
      <div className="mx-6 my-10 md:mx-20 lg:mx-36">
        <h1 className="text-2xl font-bold">ATS Optimization</h1>
        <p className="mt-2 text-gray-600">
          Paste the Job Description and upload (or paste) your resume. Uploaded resumes are auto-extracted;
          scanned PDFs will be OCRed automatically (cloud OCR).
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Job Description</label>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              placeholder="Paste Job Description here"
              className="mt-1 p-3 border rounded h-48 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Resume (paste text or upload file)</label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste resume text here (upload will auto-fill this box)."
              className="mt-1 p-3 border rounded h-28 w-full"
            />

            <div className="mt-3 flex items-center gap-3">
              <input
                ref={fileInputRef}
                name="resumeFile"
                id="resumeFile"
                type="file"
                accept=".pdf,.docx,.doc,text/plain,image/*"
                onChange={handleFileChange}
                className="mt-1"
              />

              {resumeFile && (
                <div className="flex items-center gap-3">
                  <div className="text-sm text-gray-700 px-2 py-1 border rounded">{resumeFile.name}</div>
                  <button type="button" onClick={removeFile} className="text-sm text-red-600 underline">
                    Remove file
                  </button>
                </div>
              )}

              {extracting && <div className="text-sm text-gray-500">Extracting text...</div>}
            </div>

            {extractMethod && (
              <div className="text-xs text-gray-500 mt-2">Extraction method: {extractMethod}</div>
            )}

            {extractWarning && (
              <div className="mt-2 text-xs">
                <div className="text-yellow-700">{extractWarning}</div>

                <div className="mt-2 flex items-center gap-2">
                  <button
                    className="inline-block px-3 py-1 bg-primary-700 text-white rounded text-sm"
                    onClick={async () => {
                      if (!resumeFile) { alert("Upload a file first."); return; }
                      await runCloudOCRForFile(resumeFile);
                    }}
                    disabled={extracting || loading}
                  >
                    {extracting ? "Running OCR..." : "Run Cloud OCR (manually)"}
                  </button>

                  <button
                    className="inline-block px-3 py-1 bg-slate-100 text-slate-800 rounded text-sm"
                    onClick={() => {
                      if (!resumeFile) { alert("Upload a file first."); return; }
                      attemptExtractionWithAutoOCR(resumeFile);
                    }}
                    disabled={extracting || loading}
                  >
                    Retry Extraction
                  </button>
                </div>
              </div>
            )}

            <div className="text-xs text-gray-500 mt-1">Supported: PDF, DOCX, TXT, and images. Cloud OCR uses your OCR_SPACE_API_KEY on server.</div>
          </div>
        </div>

        <div className="mt-4">
          <button onClick={submit} disabled={loading || extracting} className="px-4 py-2 bg-primary-700 text-white rounded">
            {loading ? "Analyzing..." : "Analyze ATS Score"}
          </button>

          <button onClick={() => { setJobDesc(""); setResumeText(""); setResumeFile(null); setResult(null); if (fileInputRef.current) fileInputRef.current.value = ""; }} className="ml-3 px-4 py-2 border rounded">
            Reset
          </button>
        </div>

        {result && (
          <div className="mt-6 bg-white p-6 rounded shadow">
            {"error" in result ? (
              <div className="text-red-600">Error: {result.error}</div>
            ) : (
              <>
                <h2 className="text-lg font-semibold">ATS Score: <span className="text-primary-700">{result.score ?? "—"}/100</span></h2>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded">
                    <h3 className="font-semibold">Score breakdown</h3>
                    <ul className="mt-2 text-sm space-y-2">
                      <li>Keyword match: <strong>{Math.round((result.breakdown?.skillsMatch ?? 0))}%</strong></li>
                      <li>Semantic similarity: <strong>{Math.round((result.breakdown?.semantic ?? 0))}%</strong></li>
                      <li>Education & CGPA: <strong>{Math.round((result.breakdown?.educationCgpa ?? 0))}%</strong></li>
                      <li>Experience: <strong>{Math.round((result.breakdown?.experience ?? 0))}%</strong></li>
                      <li>Certificates: <strong>{Math.round((result.breakdown?.certificates ?? 0))}%</strong></li>
                      <li>Projects: <strong>{Math.round((result.breakdown?.projects ?? 0))}%</strong></li>
                      <li>Soft skills & leadership: <strong>{Math.round((result.breakdown?.softCommLeadTeam ?? 0))}%</strong></li>
                    </ul>
                  </div>

                  <div className="p-4 border rounded">
                    <h3 className="font-semibold">Extraction preview</h3>
                    <p className="text-sm text-gray-700 mt-2 whitespace-pre-wrap max-h-60 overflow-auto">{result.detected?.extractionPreview || "No preview available."}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="font-semibold">Detected highlights</h3>
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 border rounded">
                      <strong>Detected skills:</strong>
                      <div className="mt-2 text-sm">{(result.detected?.resumeSkills || []).join(", ") || "—"}</div>
                    </div>
                    <div className="p-3 border rounded">
                      <strong>Certificates:</strong>
                      <div className="mt-2 text-sm">{(result.detected?.certificates || []).slice(0,5).map((c:any,i:number)=><div key={i}>{c}</div>) || "—"}</div>
                    </div>
                    <div className="p-3 border rounded">
                      <strong>Projects:</strong>
                      <div className="mt-2 text-sm">{(result.detected?.projects || []).slice(0,5).map((p:any,i:number)=><div key={i}>{p}</div>) || "—"}</div>
                    </div>
                    <div className="p-3 border rounded">
                      <strong>Education / CGPA:</strong>
                      <div className="mt-2 text-sm">{result.detected?.education?.degree || "Degree: —"} <br /> CGPA/Percent: {result.detected?.cgpa ? JSON.stringify(result.detected.cgpa) : "—"}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="font-semibold">Missing / recommended keywords</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(result.detected?.missingKeywords || []).length === 0 ? (
                      <div className="text-sm text-gray-600">No missing keywords — great!</div>
                    ) : (
                      (result.detected?.missingKeywords || []).slice(0,20).map((k: string, i: number) => (
                        <div key={i} className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">{k}</div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="font-semibold">Recommendations</h3>
                  <div className="mt-2 space-y-4 text-sm">
                    {/* Courses */}
                    {(result.recommendations?.courses || []).length > 0 && (
                      <div>
                        <strong>Courses:</strong>
                        <ul className="mt-1 list-disc ml-5">
                          {result.recommendations.courses.map((c:any, idx:number) => (
                            <li key={idx}><a href={c.url} target="_blank" rel="noreferrer" className="text-primary-600 underline">{c.title}</a></li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* YouTube */}
                    {(result.recommendations?.youtube || []).length > 0 && (
                      <div>
                        <strong>YouTube tutorials/playlists:</strong>
                        <ul className="mt-1 list-disc ml-5">
                          {result.recommendations.youtube.map((y:any, idx:number) => (
                            <li key={idx}><a href={y.url} target="_blank" rel="noreferrer" className="text-primary-600 underline">{y.title}</a></li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Projects */}
                    {(result.recommendations?.projects || []).length > 0 && (
                      <div>
                        <strong>Project ideas (build & include in resume):</strong>
                        <ul className="mt-1 list-disc ml-5">
                          {result.recommendations.projects.map((p:string, idx:number) => <li key={idx}>{p}</li>)}
                        </ul>
                      </div>
                    )}

                    {/* Skills */}
                    {(result.recommendations?.skills || []).length > 0 && (
                      <div>
                        <strong>Skills to add:</strong>
                        <div className="mt-1 flex flex-wrap gap-2">
                          {result.recommendations.skills.map((s:string, idx:number) => <div key={idx} className="px-2 py-1 bg-slate-100 rounded text-sm">{s}</div>)}
                        </div>
                      </div>
                    )}

                    {/* Notes */}
                    {(result.recommendations?.notes || []).length > 0 && (
                      <div>
                        <strong>Notes:</strong>
                        <ul className="mt-1 list-disc ml-5">
                          {result.recommendations.notes.map((n:string, idx:number) => <li key={idx}>{n}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
