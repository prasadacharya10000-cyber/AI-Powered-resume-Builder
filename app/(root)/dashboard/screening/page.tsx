// // app/(root)/dashboard/screening/page.tsx
// "use client";
// import React, { useRef, useState } from "react";
// import PageWrapper from "@/components/common/PageWrapper";
// import Header from "@/components/layout/Header";

// export default function ScreeningPage() {
//   const [jobDesc, setJobDesc] = useState("");
//   const [files, setFiles] = useState<File[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState<any | null>(null);
//   const fileRef = useRef<HTMLInputElement | null>(null);

//   function onFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
//     const selected = e.target.files ? Array.from(e.target.files) : [];
//     setFiles(prev => [...prev, ...selected]);
//   }

//   function removeFile(idx: number) {
//     setFiles(f => f.filter((_,i)=>i!==idx));
//   }

//   async function submit() {
//     if (!jobDesc.trim()) { alert("Please paste the Job Description."); return; }
//     if (files.length === 0) { alert("Please upload one or more resume files."); return; }

//     setLoading(true);
//     setResult(null);
//     try {
//       const form = new FormData();
//       form.append("jobDescription", jobDesc);
//       files.forEach((f) => form.append("resumeFiles", f)); // server will detect all Files regardless of key
//       // also append under common keys just in case
//       files.forEach((f) => form.append("resumeFile", f, f.name));

//       const res = await fetch("/api/screen", { method: "POST", body: form });
//       const json = await res.json();
//       setResult(json);
//       window.scrollTo({ top: 600, behavior: "smooth" });
//     } catch (err) {
//       setResult({ error: (err as Error).message });
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <PageWrapper>
//       <Header />
//       <div className="mx-6 my-10 md:mx-20 lg:mx-36">
//         <h1 className="text-3xl font-bold">Resume Screening & Ranking</h1>
//         <p className="mt-2 text-gray-600">
//           Paste the job description and upload many resumes (you may add unlimited files). The system ranks resumes by relevance and explains why each was shortlisted.
//         </p>

//         <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Job Description</label>
//             <textarea value={jobDesc} onChange={(e)=>setJobDesc(e.target.value)} placeholder="Paste Job Description here" className="mt-1 p-4 border rounded h-56 w-full" />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Upload Resumes (multiple)</label>
//             <input ref={fileRef} type="file" multiple accept=".pdf,.docx,.doc,.txt" onChange={onFilesSelected} className="mt-1" />
//             <div className="mt-3 space-y-2">
//               {files.length===0 ? <div className="text-sm text-gray-500">No files selected</div> :
//                 files.map((f, i) => (
//                   <div key={i} className="flex items-center justify-between p-2 border rounded">
//                     <div>
//                       <div className="font-medium">{f.name}</div>
//                       <div className="text-xs text-gray-500">{Math.round(f.size/1024)} KB</div>
//                     </div>
//                     <button className="text-xs text-red-600" onClick={()=>removeFile(i)}>Remove</button>
//                   </div>
//                 ))
//               }
//             </div>
//             <div className="text-xs text-gray-500 mt-2">Tip: Use DOCX / text-based PDFs for best extraction. Scanned PDFs will require OCR (cloud).</div>
//           </div>
//         </div>

//         <div className="mt-6 flex gap-3">
//           <button onClick={submit} disabled={loading} className="px-4 py-2 bg-primary-700 text-white rounded shadow">
//             {loading ? "Ranking..." : "Run Screening & Rank Resumes"}
//           </button>
//           <button onClick={()=>{ setJobDesc(""); setFiles([]); setResult(null); if(fileRef.current) fileRef.current.value=""; }} className="px-4 py-2 border rounded">Reset</button>
//         </div>

//         {/* Results */}
//         {result && (
//           <div className="mt-8">
//             {"error" in result ? (
//               <div className="text-red-600">Error: {result.error}</div>
//             ) : (
//               <>
//                 <h2 className="text-xl font-semibold">Results — {result.total} resumes</h2>
//                 <div className="mt-4 space-y-4">
//                   {result.results.map((r:any) => (
//                     <div key={r.rank} className="p-4 border rounded shadow-sm bg-white">
//                       <div className="flex items-start justify-between">
//                         <div>
//                           <div className="text-lg font-semibold">{r.name}</div>
//                           <div className="text-sm text-gray-500">Method: {r.method}</div>
//                         </div>
//                         <div className="text-right">
//                           <div className="text-2xl font-bold text-primary-700">{r.score}</div>
//                           <div className="text-sm text-gray-500">Rank #{r.rank}</div>
//                         </div>
//                       </div>

//                       <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                           <div className="text-sm font-semibold">Why shortlisted / ranking reason</div>
//                           <div className="text-sm text-gray-700 mt-1">{r.reason}</div>

//                           <div className="mt-2 text-sm">
//                             <strong>Matched keywords:</strong> {(r.explanation.matchedKeywords || []).slice(0,10).join(", ") || "—"}
//                           </div>

//                           <div className="mt-2 text-sm">
//                             <strong>Skill overlap:</strong> {(r.explanation.resSkills || []).slice(0,8).join(", ") || "—"}
//                           </div>
//                         </div>

//                         <div>
//                           <div className="text-sm font-semibold">Preview</div>
//                           <pre className="mt-1 text-xs text-gray-700 whitespace-pre-wrap max-h-48 overflow-auto p-2 border rounded bg-slate-50">{r.preview}</pre>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </PageWrapper>
//   );
// }


"use client";
import React, { useRef, useState } from "react";
import PageWrapper from "@/components/common/PageWrapper";
import Header from "@/components/layout/Header";

export default function ScreeningPage() {
  const [jobDesc, setJobDesc] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // NOTE: this replaces selection (not append) so screening always uses ONLY the files currently selected.
  function onFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    // Replace previous selection — this ensures only current uploads are screened.
    setFiles(selected);
    setResult(null);
  }

  function removeFile(idx: number) {
    setFiles((f) => f.filter((_, i) => i !== idx));
    setResult(null);
  }

  async function submit() {
    if (!jobDesc.trim()) {
      alert("Please paste the Job Description.");
      return;
    }
    if (files.length === 0) {
      alert("Please upload one or more resume files.");
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const form = new FormData();
      form.append("jobDescription", jobDesc);

      // Append each file individually under consistent key names.
      // Server reads all File entries from the formData, regardless of key name.
      files.forEach((f) => form.append("resumeFile", f, f.name));

      const res = await fetch("/api/screen", { method: "POST", body: form });
      const json = await res.json();
      setResult(json);
      // scroll to results
      window.scrollTo({ top: 600, behavior: "smooth" });
    } catch (err) {
      setResult({ error: (err as Error).message });
    } finally {
      setLoading(false);
    }
  }

  function resetAll() {
    setJobDesc("");
    setFiles([]);
    setResult(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <PageWrapper>
      <Header />
      <div className="mx-6 my-10 md:mx-20 lg:mx-36">
        <h1 className="text-3xl font-bold">Resume Screening & Ranking</h1>
        <p className="mt-2 text-gray-600">
          Paste the job description and upload the resumes you want screened right now. Only the files you upload in this request will be
          processed — previous runs or previously uploaded files will not be included.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Job Description</label>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              placeholder="Paste Job Description here"
              className="mt-1 p-4 border rounded h-56 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Upload Resumes (select files)</label>
            <input ref={fileRef} type="file" multiple accept=".pdf,.docx,.doc,.txt" onChange={onFilesSelected} className="mt-1" />
            <div className="mt-3 space-y-2">
              {files.length === 0 ? (
                <div className="text-sm text-gray-500">No files selected</div>
              ) : (
                files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <div className="font-medium">{f.name}</div>
                      <div className="text-xs text-gray-500">{Math.round(f.size / 1024)} KB</div>
                    </div>
                    <button
                      type="button"
                      className="text-xs text-red-600"
                      onClick={() => {
                        removeFile(i);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="text-xs text-gray-500 mt-2">Tip: use DOCX / text-based PDFs for best extraction. Scanned PDFs may need OCR (cloud).</div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={submit} disabled={loading} className="px-4 py-2 bg-primary-700 text-white rounded shadow">
            {loading ? "Ranking..." : `Run Screening & Rank ${files.length} resume${files.length !== 1 ? "s" : ""}`}
          </button>
          <button onClick={resetAll} className="px-4 py-2 border rounded">
            Reset
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="mt-8">
            {"error" in result ? (
              <div className="text-red-600">Error: {result.error}</div>
            ) : (
              <>
                <h2 className="text-xl font-semibold">Results — {result.total} resume{result.total !== 1 ? "s" : ""}</h2>
                <div className="mt-4 space-y-4">
                  {result.results.map((r: any) => (
                    <div key={r.rank} className="p-4 border rounded shadow-sm bg-white">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-lg font-semibold">{r.name}</div>
                          <div className="text-sm text-gray-500">Method: {r.method}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-700">{r.score}</div>
                          <div className="text-sm text-gray-500">Rank #{r.rank}</div>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-semibold">Why shortlisted / ranking reason</div>
                          <div className="text-sm text-gray-700 mt-1">{r.reason}</div>

                          <div className="mt-2 text-sm">
                            <strong>Matched keywords:</strong> {(r.explanation.matchedKeywords || []).slice(0, 10).join(", ") || "—"}
                          </div>

                          <div className="mt-2 text-sm">
                            <strong>Skill overlap:</strong> {(r.explanation.resSkills || []).slice(0, 8).join(", ") || "—"}
                          </div>
                        </div>

                        <div>
                          <div className="text-sm font-semibold">Preview</div>
                          <pre className="mt-1 text-xs text-gray-700 whitespace-pre-wrap max-h-48 overflow-auto p-2 border rounded bg-slate-50">
                            {r.preview}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
