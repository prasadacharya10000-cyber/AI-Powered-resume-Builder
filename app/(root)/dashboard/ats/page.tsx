// corect code 
"use client";

import React, { useRef, useState } from "react";
import PageWrapper from "@/components/common/PageWrapper";
import Header from "@/components/layout/Header";

/* ================= SAFE JSON ================= */
async function safeJson(res: Response) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { error: "Invalid server response", raw: text };
  }
}

export default function ATSPage() {
  const [jobDesc, setJobDesc] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [extracting, setExtracting] = useState(false);
  const [extractMethod, setExtractMethod] = useState<string | null>(null);
  const [extractWarning, setExtractWarning] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const fileRef = useRef<HTMLInputElement | null>(null);

  /* ================= FILE UPLOAD ================= */
  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] || null;

    setResumeFile(file);
    setResumeText("");
    setResult(null);
    setExtractMethod(null);
    setExtractWarning(null);

    if (!file) return;

    setExtracting(true);
    try {
      const fd = new FormData();
      fd.append("resumeFile", file, file.name);

      const res = await fetch("/api/ats/extract", {
        method: "POST",
        body: fd,
      });

      const json = await safeJson(res);

      if (!res.ok) {
        setExtractWarning(json?.error || "Resume extraction failed");
        return;
      }

      setExtractMethod(json?.method || null);

      if (json?.text) {
        setResumeText(json.text);
      } else {
        setExtractWarning("No readable text found in resume.");
      }
    } catch (err: any) {
      setExtractWarning(err.message || "Extraction error");
    } finally {
      setExtracting(false);
    }
  }

  function resetAll() {
    setJobDesc("");
    setResumeText("");
    setResumeFile(null);
    setResult(null);
    setExtractMethod(null);
    setExtractWarning(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  /* ================= SUBMIT ================= */
  async function analyzeATS() {
    if (!jobDesc.trim()) {
      alert("Please paste Job Description");
      return;
    }

    if (!resumeText.trim()) {
      alert("Please upload or paste resume");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const fd = new FormData();
      fd.append("jobDescription", jobDesc);
      fd.append("resumeText", resumeText);
      if (resumeFile) fd.append("resumeFile", resumeFile);

      const res = await fetch("/api/ats", {
        method: "POST",
        body: fd,
      });

      const json = await safeJson(res);

      if (!res.ok) {
        setResult({ error: json?.error || "ATS analysis failed" });
        return;
      }

      setResult(json);
      window.scrollTo({ top: 600, behavior: "smooth" });
    } catch (err: any) {
      setResult({ error: err.message || "Unexpected error" });
    } finally {
      setLoading(false);
    }
  }

  /* ================= UI ================= */
  return (
    <PageWrapper>
      <Header />

      <div className="mx-6 my-10 md:mx-20 lg:mx-36 space-y-6">
        <h1 className="text-2xl font-bold">ATS Score Analyzer</h1>

        

        {/* INPUTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="font-medium">Job Description</label>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              className="mt-2 w-full h-52 p-3 border rounded"
              placeholder="Paste Job Description here"
            />
          </div>

          <div>
            <label className="font-medium">Resume</label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="mt-2 w-full h-32 p-3 border rounded"
              placeholder="Auto-filled after upload or paste manually"
            />

            <div className="mt-3 flex items-center gap-3">
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.docx,image/*"
                onChange={handleFileChange}
              />
              {resumeFile && (
                <span className="text-sm border px-2 py-1 rounded">
                  {resumeFile.name}
                </span>
              )}
            </div>

            {extracting && (
              <div className="text-sm text-gray-500 mt-2">
                Extracting resume text…
              </div>
            )}

            {extractMethod && (
              <div className="text-xs text-gray-500 mt-1">
                Extraction method: {extractMethod}
              </div>
            )}

            {extractWarning && (
              <div className="text-xs text-yellow-700 mt-1">
                {extractWarning}
              </div>
            )}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            onClick={analyzeATS}
            disabled={loading || extracting}
            className="px-5 py-2 bg-primary-700 text-white rounded"
          >
            {loading ? "Analyzing…" : "Analyze ATS Score"}
          </button>

          <button onClick={resetAll} className="px-5 py-2 border rounded">
            Reset
          </button>
        </div>

        {/* RESULTS */}
        {result && (
          <div className="bg-white p-6 rounded shadow space-y-6">
            {"error" in result ? (
              <div className="text-red-600">{result.error}</div>
            ) : (
              <>
                <h2 className="text-xl font-semibold">
                  ATS Score:{" "}
                  <span className="text-primary-700">
                    {result.score}/100
                  </span>
                </h2>

                {/* EDUCATION */}
                <div className="text-sm">
                  <strong>Education:</strong>{" "}
                  {result.detected.education || "—"}
                  <br />
                  <strong>CGPA:</strong>{" "}
                  {result.detected.cgpa ?? "—"}
                  <br />
                  <strong>Experience:</strong>{" "}
                  {result.detected.experience} years
                </div>

                {/* DETECTED SKILLS (RESUME ONLY) */}
                <div>
                  <h3 className="font-semibold">Detected Skills (Resume)</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {result.detected.resumeSkills.map(
                      (s: string, i: number) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm"
                        >
                          {s}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* MISSING SKILLS (JD − RESUME) */}
                <div>
                  <h3 className="font-semibold">
                    Missing Skills (Required by Job)
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {result.detected.missingSkills.length === 0 ? (
                      <span className="text-green-600">
                        No missing skills 🎉
                      </span>
                    ) : (
                      result.detected.missingSkills.map(
                        (s: string, i: number) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm"
                          >
                            {s}
                          </span>
                        )
                      )
                    )}
                  </div>
                </div>

                {/* RECOMMENDATIONS (ONLY FOR MISSING SKILLS) */}
                {result.recommendations.length > 0 && (
                  <div>
                    <h3 className="font-semibold">Recommendations</h3>

                    {result.recommendations.map((r: any, i: number) => (
                      <div
                        key={i}
                        className="mt-3 border rounded p-3 space-y-2"
                      >
                        <strong>{r.skill}</strong>

                        <ul className="list-disc ml-5 text-sm">
                          {r.courses.map((c: any, idx: number) => (
                            <li key={idx}>
                              <a
                                href={c.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-primary-600 underline"
                              >
                                {c.title}
                              </a>
                            </li>
                          ))}
                        </ul>

                        <div className="text-sm">
                          <a
                            href={r.youtube.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-red-600 underline"
                          >
                            {r.youtube.title}
                          </a>
                        </div>

                        <div className="text-sm">
                          <strong>Project idea:</strong> {r.project}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}


