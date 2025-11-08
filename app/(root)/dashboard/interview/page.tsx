// // // app/(root)/dashboard/interview/page.tsx
// // "use client";

// // import React, { useRef, useState } from "react";
// // import PageWrapper from "@/components/common/PageWrapper";
// // import Header from "@/components/layout/Header";

// // export default function InterviewPage() {
// //   const [jobDesc, setJobDesc] = useState("");
// //   const [resumeText, setResumeText] = useState("");
// //   const [resumeFile, setResumeFile] = useState<File | null>(null);

// //   const [extracting, setExtracting] = useState(false);
// //   const [extractMethod, setExtractMethod] = useState<string | null>(null);
// //   const [extractWarning, setExtractWarning] = useState<string | null>(null);

// //   const [areas, setAreas] = useState<string[]>(["technical", "hr"]);
// //   const [companyName, setCompanyName] = useState("");
// //   const [numQuestions, setNumQuestions] = useState(6);

// //   const [loading, setLoading] = useState(false);
// //   const [result, setResult] = useState<any | null>(null);
// //   const fileInputRef = useRef<HTMLInputElement | null>(null);

// //   function toggleArea(area: string) {
// //     setAreas((prev) => (prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]));
// //   }

// //   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
// //     const f = e.target.files && e.target.files[0] ? e.target.files[0] : null;
// //     setResumeFile(f);
// //     setResult(null);
// //     setResumeText(""); // will fill when extracted
// //     setExtractMethod(null);
// //     setExtractWarning(null);
// //     if (f) extractFileText(f);
// //   }

// //   async function extractFileText(file: File, forceCloud = false) {
// //     setExtracting(true);
// //     setExtractMethod(null);
// //     setExtractWarning(null);
// //     try {
// //       const form = new FormData();
// //       form.append("resumeFile", file, file.name);

// //       const url = forceCloud ? "/api/ats/extract?ocr=cloud=true" : "/api/ats/extract";
// //       const res = await fetch(url, { method: "POST", body: form });
// //       let json: any = null;
// //       try {
// //         json = await res.json();
// //       } catch (e) {
// //         json = null;
// //       }

// //       if (!res.ok) {
// //         const msg = json?.warning || json?.error || `Extract failed ${res.status}`;
// //         setExtractWarning(String(msg));
// //         console.error("[extract] error:", msg, json);
// //         return;
// //       }

// //       const extractedText = (json?.text ?? "").trim();
// //       setResumeText(extractedText);
// //       setExtractMethod(json?.method ?? null);
// //       setExtractWarning(json?.warning ?? null);

// //       // if nothing extracted, suggest OCR
// //       if ((!extractedText || extractedText.length < 20) && !forceCloud) {
// //         setExtractWarning(
// //           json?.warning ??
// //             "No selectable text found in file. Try 'Run Cloud OCR' (if available) or re-upload a text-based PDF/DOCX."
// //         );
// //       }
// //     } catch (err) {
// //       console.error("extractFileText error:", err);
// //       setExtractWarning(String((err as Error).message || err));
// //     } finally {
// //       setExtracting(false);
// //     }
// //   }

// //   async function runCloudOCR() {
// //     if (!resumeFile) {
// //       alert("Please upload a file first to run Cloud OCR.");
// //       return;
// //     }
// //     await extractFileText(resumeFile, true);
// //   }

// //   async function submit() {
// //     setLoading(true);
// //     setResult(null);

// //     // client-side validation
// //     if (!jobDesc.trim()) {
// //       alert("Please paste the Job Description.");
// //       setLoading(false);
// //       return;
// //     }
// //     if (!resumeFile && !resumeText.trim()) {
// //       alert("Please upload your resume file OR paste your resume text.");
// //       setLoading(false);
// //       return;
// //     }

// //     try {
// //       const form = new FormData();
// //       form.append("jobDescription", jobDesc);
// //       form.append("companyName", companyName || "");
// //       form.append("numQuestions", String(numQuestions));
// //       areas.forEach((a) => form.append("areas", a));

// //       if (resumeFile) {
// //         form.append("resumeFile", resumeFile, resumeFile.name);
// //         if (resumeText.trim()) form.append("resumeText", resumeText.trim()); // optional fallback
// //       } else {
// //         form.append("resumeText", resumeText.trim());
// //       }

// //       const res = await fetch("/api/interview", { method: "POST", body: form });
// //       const text = await res.text();
// //       let json: any = null;
// //       try {
// //         json = JSON.parse(text);
// //       } catch (_) {
// //         json = null;
// //       }

// //       if (!res.ok) {
// //         console.error("[Interview] server error:", res.status, text);
// //         setResult({ error: json?.error || `Server returned ${res.status}`, raw: text });
// //         setLoading(false);
// //         return;
// //       }

// //       setResult(json ?? text);
// //       window.scrollTo({ top: 600, behavior: "smooth" });
// //     } catch (err) {
// //       console.error("[Interview] fetch error:", err);
// //       setResult({ error: (err as Error).message || String(err) });
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   function removeFile() {
// //     setResumeFile(null);
// //     setResumeText("");
// //     setExtractMethod(null);
// //     setExtractWarning(null);
// //     if (fileInputRef.current) fileInputRef.current.value = "";
// //   }

// //   return (
// //     <PageWrapper>
// //       <Header />
// //       <div className="mx-6 my-10 md:mx-20 lg:mx-36">
// //         <h1 className="text-2xl font-bold">Interview Preparation</h1>
// //         <p className="mt-2 text-gray-600">
// //           Paste job description and resume (or upload resume). Choose areas (Aptitude, Technical, HR, Company-wise).
// //           We'll generate questions, sample answers, tips and suggested videos.
// //         </p>

// //         <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Job Description</label>
// //             <textarea
// //               value={jobDesc}
// //               onChange={(e) => setJobDesc(e.target.value)}
// //               placeholder="Paste Job Description here"
// //               className="mt-1 p-3 border rounded h-48 w-full"
// //             />
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">Resume (paste text or upload file)</label>
// //             <textarea
// //               value={resumeText}
// //               onChange={(e) => setResumeText(e.target.value)}
// //               placeholder="Paste resume text here (if not uploading file). Upload will auto-fill this box."
// //               className="mt-1 p-3 border rounded h-36 w-full"
// //             />

// //             <div className="mt-3 flex items-center gap-3">
// //               <input
// //                 ref={fileInputRef}
// //                 name="resumeFile"
// //                 id="resumeFile"
// //                 type="file"
// //                 accept=".pdf,.docx,.doc,text/plain,image/*"
// //                 onChange={handleFileChange}
// //                 className="mt-1"
// //               />
// //               {resumeFile && (
// //                 <div className="flex items-center gap-3">
// //                   <div className="text-sm text-gray-700 px-2 py-1 border rounded">{resumeFile.name}</div>
// //                   <button type="button" onClick={removeFile} className="text-sm text-red-600 underline">Remove</button>
// //                 </div>
// //               )}
// //               {extracting && <div className="text-sm text-gray-500">Extracting text...</div>}
// //             </div>

// //             {extractMethod && <div className="text-xs text-gray-500 mt-2">Extraction method: {extractMethod}</div>}
// //             {extractWarning && (
// //               <div className="mt-2 text-xs">
// //                 <div className="text-yellow-700">{extractWarning}</div>
// //                 <div className="mt-2 flex items-center gap-2">
// //                   <button
// //                     className="inline-block px-3 py-1 bg-primary-700 text-white rounded text-sm"
// //                     onClick={runCloudOCR}
// //                     disabled={extracting || loading}
// //                   >
// //                     {extracting ? "Running OCR..." : "Run Cloud OCR"}
// //                   </button>

// //                   <button
// //                     className="inline-block px-3 py-1 bg-slate-100 text-slate-800 rounded text-sm"
// //                     onClick={() => {
// //                       if (!resumeFile) return alert("No file uploaded to re-run extraction.");
// //                       extractFileText(resumeFile);
// //                     }}
// //                     disabled={extracting || loading}
// //                   >
// //                     Try Local Extract Again
// //                   </button>
// //                 </div>
// //               </div>
// //             )}

// //             <div className="text-xs text-gray-500 mt-1">Supported: PDF, DOCX, TXT, images. Upload preferred for best analysis.</div>
// //           </div>
// //         </div>

// //         <div className="mt-4 flex flex-wrap items-center gap-4">
// //           <label className="text-sm font-medium">Areas:</label>
// //           <div className="flex items-center gap-3">
// //             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("aptitude")} onChange={()=>toggleArea("aptitude")} />Aptitude</label>
// //             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("technical")} onChange={()=>toggleArea("technical")} />Technical</label>
// //             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("hr")} onChange={()=>toggleArea("hr")} />HR / Behavioral</label>
// //             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("company")} onChange={()=>toggleArea("company")} />Company-wise</label>
// //           </div>

// //           <div className="ml-auto flex items-center gap-3">
// //             <label className="text-sm text-gray-600">Questions / area</label>
// //             <select value={numQuestions} onChange={(e) => setNumQuestions(Number(e.target.value))} className="p-1 border rounded">
// //               <option value={4}>4</option>
// //               <option value={6}>6</option>
// //               <option value={8}>8</option>
// //               <option value={10}>10</option>
// //             </select>
// //           </div>
// //         </div>

// //         <div className="mt-4">
// //           <label className="block text-sm font-medium text-gray-700">Optional: Company name</label>
// //           <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="e.g., Google, Amazon" className="mt-1 p-2 border rounded w-full" />
// //         </div>

// //         <div className="mt-4">
// //           <button onClick={submit} disabled={loading || extracting} className="px-4 py-2 bg-primary-700 text-white rounded">
// //             {loading ? "Preparing..." : "Prepare Interview"}
// //           </button>
// //         </div>

// //         {/* Results */}
// //         {result && (
// //           <div className="mt-6 bg-white p-6 rounded shadow">
// //             {"error" in result ? (
// //               <div className="text-red-600">Error: {result.error}</div>
// //             ) : (
// //               <>
// //                 <h2 className="text-lg font-semibold">Preparation for: <span className="text-primary-700">{result.role}</span></h2>

// //                 <div className="mt-4 space-y-6">
// //                   {Object.entries(result.areas || {}).map(([area, data]: any) => (
// //                     <div key={area} className="border rounded p-4">
// //                       <div className="flex justify-between items-start">
// //                         <h3 className="font-semibold text-lg capitalize">{area}</h3>
// //                         <div className="text-sm text-gray-500">Videos & Questions</div>
// //                       </div>

// //                       <div className="mt-3">
// //                         <strong>Study suggestion:</strong>
// //                         <p className="text-sm text-gray-700 mt-1">{data.suggestion || "Focus on fundamentals, practice, and mock interviews."}</p>
// //                       </div>

// //                       <div className="mt-3">
// //                         <strong>Suggested Videos</strong>
// //                         <div className="mt-2 grid gap-2 grid-cols-1 md:grid-cols-2">
// //                           {(data.videos || []).map((v:any, i:number) => (
// //                             <a key={i} href={v.url} target="_blank" rel="noreferrer" className="p-2 border rounded hover:shadow">
// //                               <div className="font-medium text-sm">{v.title}</div>
// //                               <div className="text-xs text-gray-500">{v.url}</div>
// //                             </a>
// //                           ))}
// //                           {(!data.videos || data.videos.length === 0) && <div className="text-sm text-gray-500">No videos available.</div>}
// //                         </div>
// //                       </div>

// //                       <div className="mt-3">
// //                         <strong>Questions</strong>
// //                         <ul className="mt-2 space-y-2">
// //                           {(data.questions || []).map((q:any, idx:number) => (
// //                             <li key={idx} className="p-2 border rounded">
// //                               <div className="font-medium">{q.q}</div>
// //                               <div className="text-sm text-gray-600 mt-1"><strong>Sample:</strong> {q.sample}</div>
// //                               <div className="text-sm text-gray-500 mt-1"><strong>Tip:</strong> {q.tip}</div>
// //                             </li>
// //                           ))}
// //                         </ul>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         )}
// //       </div>
// //     </PageWrapper>
// //   );
// // }

// "use client";

// import React, { useRef, useState } from "react";
// import PageWrapper from "@/components/common/PageWrapper";
// import Header from "@/components/layout/Header";

// export default function InterviewPage() {
//   const [jobDesc, setJobDesc] = useState("");
//   const [resumeText, setResumeText] = useState("");
//   const [resumeFile, setResumeFile] = useState<File | null>(null);

//   const [extracting, setExtracting] = useState(false);
//   const [extractMethod, setExtractMethod] = useState<string | null>(null);
//   const [extractWarning, setExtractWarning] = useState<string | null>(null);

//   const [areas, setAreas] = useState<string[]>(["technical", "hr"]);
//   const [companyName, setCompanyName] = useState("");
//   const [numQuestions, setNumQuestions] = useState(6);

//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState<any | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   const [videoModalOpen, setVideoModalOpen] = useState(false);
//   const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);

//   const fileInputRef = useRef<HTMLInputElement | null>(null);

//   function toggleArea(area: string) {
//     setAreas((prev) => (prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]));
//   }

//   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
//     const f = e.target.files && e.target.files[0] ? e.target.files[0] : null;
//     setResumeFile(f);
//     setResult(null);
//     setResumeText(""); // will fill when extracted
//     setExtractMethod(null);
//     setExtractWarning(null);
//     if (f) extractFileText(f);
//   }

//   async function extractFileText(file: File, forceCloud = false) {
//     setExtracting(true);
//     setExtractMethod(null);
//     setExtractWarning(null);
//     try {
//       const form = new FormData();
//       form.append("resumeFile", file, file.name);

//       const url = forceCloud ? "/api/ats/extract?ocr=cloud=true" : "/api/ats/extract";
//       const res = await fetch(url, { method: "POST", body: form });
//       let json: any = null;
//       try { json = await res.json(); } catch (e) { json = null; }

//       if (!res.ok) {
//         const msg = json?.warning || json?.error || `Extract failed ${res.status}`;
//         setExtractWarning(String(msg));
//         console.error("[extract] error:", msg, json);
//         return;
//       }

//       const extractedText = (json?.text ?? "").trim();
//       setResumeText(extractedText);
//       setExtractMethod(json?.method ?? null);
//       setExtractWarning(json?.warning ?? null);

//       if ((!extractedText || extractedText.length < 20) && !forceCloud) {
//         setExtractWarning(
//           json?.warning ??
//           "No selectable text found in file. Try 'Run Cloud OCR' (if available) or re-upload a text-based PDF/DOCX."
//         );
//       }
//     } catch (err) {
//       console.error("extractFileText error:", err);
//       setExtractWarning(String((err as Error).message || err));
//     } finally {
//       setExtracting(false);
//     }
//   }

//   async function runCloudOCR() {
//     if (!resumeFile) {
//       alert("Please upload a file first to run Cloud OCR.");
//       return;
//     }
//     await extractFileText(resumeFile, true);
//   }

//   function getYouTubeId(url: string) {
//     try {
//       const u = new URL(url);
//       if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
//       if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
//       return null;
//     } catch {
//       return null;
//     }
//   }

//   function openVideoModal(url: string) {
//     setSelectedVideoUrl(url);
//     setVideoModalOpen(true);
//   }

//   function closeVideoModal() {
//     setSelectedVideoUrl(null);
//     setVideoModalOpen(false);
//   }

//   async function submit() {
//     setLoading(true);
//     setResult(null);
//     setError(null);

//     if (!jobDesc.trim()) {
//       alert("Please paste the Job Description.");
//       setLoading(false);
//       return;
//     }
//     if (!resumeFile && !resumeText.trim()) {
//       alert("Please upload your resume file OR paste your resume text.");
//       setLoading(false);
//       return;
//     }

//     try {
//       const form = new FormData();
//       form.append("jobDescription", jobDesc);
//       form.append("companyName", companyName || "");
//       form.append("numQuestions", String(numQuestions));
//       areas.forEach((a) => form.append("areas", a));

//       if (resumeFile) {
//         form.append("resumeFile", resumeFile, resumeFile.name);
//         if (resumeText.trim()) form.append("resumeText", resumeText.trim());
//       } else {
//         form.append("resumeText", resumeText.trim());
//       }

//       const res = await fetch("/api/interview", { method: "POST", body: form });
//       const text = await res.text();
//       let json: any = null;
//       try { json = JSON.parse(text); } catch (_) { json = null; }

//       if (!res.ok) {
//         console.error("[Interview] server error:", res.status, text);
//         setError(json?.error || `Server returned ${res.status}`);
//         setLoading(false);
//         return;
//       }

//       setResult(json ?? text);
//       window.scrollTo({ top: 600, behavior: "smooth" });
//     } catch (err) {
//       console.error("[Interview] fetch error:", err);
//       setError((err as Error).message || String(err));
//     } finally {
//       setLoading(false);
//     }
//   }

//   function removeFile() {
//     setResumeFile(null);
//     setResumeText("");
//     setExtractMethod(null);
//     setExtractWarning(null);
//     if (fileInputRef.current) fileInputRef.current.value = "";
//   }

//   return (
//     <PageWrapper>
//       <Header />
//       <div className="mx-6 my-10 md:mx-20 lg:mx-36">
//         <h1 className="text-2xl font-bold">Interview Preparation</h1>
//         <p className="mt-2 text-gray-600">
//           Paste job description and resume (or upload resume). Choose areas (Aptitude, Technical, HR, Company-wise).
//           We'll generate questions, sample answers, tips and suggested videos (sourced from YouTube based on the job position in the JD).
//         </p>

//         <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Job Description</label>
//             <textarea
//               value={jobDesc}
//               onChange={(e) => setJobDesc(e.target.value)}
//               placeholder="Paste Job Description here"
//               className="mt-1 p-3 border rounded h-48 w-full"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Resume (paste text or upload file)</label>
//             <textarea
//               value={resumeText}
//               onChange={(e) => setResumeText(e.target.value)}
//               placeholder="Paste resume text here (if not uploading file). Upload will auto-fill this box."
//               className="mt-1 p-3 border rounded h-36 w-full"
//             />

//             <div className="mt-3 flex items-center gap-3">
//               <input
//                 ref={fileInputRef}
//                 name="resumeFile"
//                 id="resumeFile"
//                 type="file"
//                 accept=".pdf,.docx,.doc,text/plain,image/*"
//                 onChange={handleFileChange}
//                 className="mt-1"
//               />
//               {resumeFile && (
//                 <div className="flex items-center gap-3">
//                   <div className="text-sm text-gray-700 px-2 py-1 border rounded">{resumeFile.name}</div>
//                   <button type="button" onClick={removeFile} className="text-sm text-red-600 underline">Remove</button>
//                 </div>
//               )}
//               {extracting && <div className="text-sm text-gray-500">Extracting text...</div>}
//             </div>

//             {extractMethod && <div className="text-xs text-gray-500 mt-2">Extraction method: {extractMethod}</div>}
//             {extractWarning && (
//               <div className="mt-2 text-xs">
//                 <div className="text-yellow-700">{extractWarning}</div>
//                 <div className="mt-2 flex items-center gap-2">
//                   <button
//                     className="inline-block px-3 py-1 bg-primary-700 text-white rounded text-sm"
//                     onClick={runCloudOCR}
//                     disabled={extracting || loading}
//                   >
//                     {extracting ? "Running OCR..." : "Run Cloud OCR"}
//                   </button>

//                   <button
//                     className="inline-block px-3 py-1 bg-slate-100 text-slate-800 rounded text-sm"
//                     onClick={() => {
//                       if (!resumeFile) return alert("No file uploaded to re-run extraction.");
//                       extractFileText(resumeFile);
//                     }}
//                     disabled={extracting || loading}
//                   >
//                     Try Local Extract Again
//                   </button>
//                 </div>
//               </div>
//             )}

//             <div className="text-xs text-gray-500 mt-1">Supported: PDF, DOCX, TXT, images. Upload preferred for best analysis.</div>
//           </div>
//         </div>

//         <div className="mt-4 flex flex-wrap items-center gap-4">
//           <label className="text-sm font-medium">Areas:</label>
//           <div className="flex items-center gap-3">
//             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("aptitude")} onChange={()=>toggleArea("aptitude")} />Aptitude</label>
//             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("technical")} onChange={()=>toggleArea("technical")} />Technical</label>
//             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("hr")} onChange={()=>toggleArea("hr")} />HR / Behavioral</label>
//             <label className="flex items-center"><input className="mr-2" type="checkbox" checked={areas.includes("company")} onChange={()=>toggleArea("company")} />Company-wise</label>
//           </div>

//           <div className="ml-auto flex items-center gap-3">
//             <label className="text-sm text-gray-600">Questions / area</label>
//             <select value={numQuestions} onChange={(e) => setNumQuestions(Number(e.target.value))} className="p-1 border rounded">
//               <option value={4}>4</option>
//               <option value={6}>6</option>
//               <option value={8}>8</option>
//               <option value={10}>10</option>
//             </select>
//           </div>
//         </div>

//         <div className="mt-4">
//           <label className="block text-sm font-medium text-gray-700">Optional: Company name</label>
//           <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="e.g., Google, Amazon" className="mt-1 p-2 border rounded w-full" />
//         </div>

//         <div className="mt-4">
//           <button onClick={submit} disabled={loading || extracting} className="px-4 py-2 bg-primary-700 text-white rounded">
//             {loading ? "Preparing..." : "Prepare Interview"}
//           </button>
//         </div>

//         {error && <div className="mt-4 text-red-600">Error: {error}</div>}

//         {/* Results */}
//         {result && (
//           <div className="mt-6 bg-white p-6 rounded shadow">
//             {"error" in result ? (
//               <div className="text-red-600">Error: {result.error}</div>
//             ) : (
//               <>
//                 <h2 className="text-lg font-semibold">Preparation for: <span className="text-primary-700">{result.role}</span></h2>

//                 <div className="mt-4 space-y-6">
//                   {Object.entries(result.areas || {}).map(([area, data]: any) => (
//                     <div key={area} className="border rounded p-4">
//                       <div className="flex justify-between items-start">
//                         <h3 className="font-semibold text-lg capitalize">{area}</h3>
//                         <div className="text-sm text-gray-500">Videos & Questions</div>
//                       </div>

//                       <div className="mt-3">
//                         <strong>Study suggestion:</strong>
//                         <p className="text-sm text-gray-700 mt-1">{data.suggestion || "Focus on fundamentals, practice, and mock interviews."}</p>
//                       </div>

//                       <div className="mt-3">
//                         <strong>Suggested Videos</strong>
//                         <div className="mt-2 grid gap-3 grid-cols-1 md:grid-cols-3">
//                           {(data.videos || []).map((v:any, i:number) => {
//                             const vid = getYouTubeId(v.url) || '';
//                             const thumb = vid ? `https://img.youtube.com/vi/${vid}/hqdefault.jpg` : undefined;
//                             return (
//                               <div key={i} className="p-2 border rounded hover:shadow cursor-pointer" onClick={() => openVideoModal(v.url)}>
//                                 {thumb ? (
//                                   <img src={thumb} alt={v.title} className="w-full h-36 object-cover rounded" />
//                                 ) : (
//                                   <div className="w-full h-36 bg-gray-100 rounded flex items-center justify-center">No thumbnail</div>
//                                 )}
//                                 <div className="mt-2 font-medium text-sm">{v.title}</div>
//                                 <div className="text-xs text-gray-500 truncate">{v.url}</div>
//                               </div>
//                             );
//                           })}
//                           {(!data.videos || data.videos.length === 0) && <div className="text-sm text-gray-500">No videos available.</div>}
//                         </div>
//                       </div>

//                       <div className="mt-3">
//                         <strong>Questions</strong>
//                         <ul className="mt-2 space-y-2">
//                           {(data.questions || []).map((q:any, idx:number) => (
//                             <li key={idx} className="p-2 border rounded">
//                               <div className="font-medium">{q.q}</div>
//                               <div className="text-sm text-gray-600 mt-1"><strong>Sample:</strong> {q.sample}</div>
//                               <div className="text-sm text-gray-500 mt-1"><strong>Tip:</strong> {q.tip}</div>
//                             </li>
//                           ))}
//                         </ul>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </>
//             )}
//           </div>
//         )}

//         {/* Video modal */}
//         {videoModalOpen && selectedVideoUrl && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
//             <div className="w-[90%] md:w-3/4 lg:w-2/3 bg-white rounded overflow-hidden">
//               <div className="flex justify-between items-center p-3 border-b">
//                 <div className="font-semibold">Video Player</div>
//                 <button className="text-red-600" onClick={closeVideoModal}>Close</button>
//               </div>
//               <div className="p-3">
//                 <div className="aspect-w-16 aspect-h-9">
//                   <iframe
//                     title="video-player"
//                     src={selectedVideoUrl.replace("watch?v=", "embed/")}
//                     allowFullScreen
//                     className="w-full h-96"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </PageWrapper>
//   );
// }

// app/(root)/dashboard/interview/page.tsx
"use client";

import React, { useRef, useState } from "react";
import PageWrapper from "@/components/common/PageWrapper";
import Header from "@/components/layout/Header";

export default function InterviewPage() {
  const [jobDesc, setJobDesc] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [extracting, setExtracting] = useState(false);
  const [extractMethod, setExtractMethod] = useState<string | null>(null);
  const [extractWarning, setExtractWarning] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function getYouTubeId(url: string) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
      if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
      return null;
    } catch {
      return null;
    }
  }

  function openVideoModal(url: string) {
    setSelectedVideoUrl(url);
    setVideoModalOpen(true);
  }

  function closeVideoModal() {
    setSelectedVideoUrl(null);
    setVideoModalOpen(false);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    setResumeFile(f);
    setResult(null);
    setResumeText("");
    setExtractMethod(null);
    setExtractWarning(null);
    if (f) extractFileText(f);
  }

  async function extractFileText(file: File, forceCloud = false) {
    setExtracting(true);
    setExtractMethod(null);
    setExtractWarning(null);
    try {
      const form = new FormData();
      form.append("resumeFile", file, file.name);

      const url = forceCloud ? "/api/ats/extract?ocr=cloud=true" : "/api/ats/extract";
      const res = await fetch(url, { method: "POST", body: form });
      let json: any = null;
      try { json = await res.json(); } catch (e) { json = null; }

      if (!res.ok) {
        const msg = json?.warning || json?.error || `Extract failed ${res.status}`;
        setExtractWarning(String(msg));
        return;
      }

      const extractedText = (json?.text ?? "").trim();
      setResumeText(extractedText);
      setExtractMethod(json?.method ?? null);
      setExtractWarning(json?.warning ?? null);

      if ((!extractedText || extractedText.length < 20) && !forceCloud) {
        setExtractWarning(
          json?.warning ??
            "No selectable text found in file. Try 'Run Cloud OCR' (if available) or re-upload a text-based PDF/DOCX."
        );
      }
    } catch (err) {
      console.error("extractFileText error:", err);
      setExtractWarning(String((err as Error).message || err));
    } finally {
      setExtracting(false);
    }
  }

  async function runCloudOCR() {
    if (!resumeFile) {
      alert("Please upload a file first to run Cloud OCR.");
      return;
    }
    await extractFileText(resumeFile, true);
  }

  function removeFile() {
    setResumeFile(null);
    setResumeText("");
    setExtractMethod(null);
    setExtractWarning(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function submit() {
    setLoading(true);
    setResult(null);
    setError(null);

    if (!jobDesc.trim()) {
      alert("Please paste the Job Description.");
      setLoading(false);
      return;
    }
    if (!resumeFile && !resumeText.trim()) {
      alert("Please upload your resume file OR paste your resume text.");
      setLoading(false);
      return;
    }

    try {
      const form = new FormData();
      form.append("jobDescription", jobDesc);
      if (resumeFile) {
        form.append("resumeFile", resumeFile, resumeFile.name);
        if (resumeText.trim()) form.append("resumeText", resumeText.trim());
      } else {
        form.append("resumeText", resumeText.trim());
      }

      const res = await fetch("/api/interview", { method: "POST", body: form });
      const text = await res.text();
      let json: any = null;
      try { json = JSON.parse(text); } catch (_) { json = null; }

      if (!res.ok) {
        setError(json?.error || `Server error ${res.status}`);
        setLoading(false);
        return;
      }

      setResult(json ?? text);
      window.scrollTo({ top: 600, behavior: "smooth" });
    } catch (err) {
      console.error("[Interview] fetch error:", err);
      setError((err as Error).message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageWrapper>
      <Header />
      <div className="mx-6 my-10 md:mx-20 lg:mx-36">
        <h1 className="text-2xl font-bold">Interview Preparation</h1>
        <p className="mt-2 text-gray-600">
          Paste job description (must mention the job position) and resume (or upload). Suggestions (videos & courses)
          will be based on the job position found inside the Job Description.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Job Description</label>
            <textarea
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              placeholder="Paste Job Description here (e.g. '1. Software Engineer — Google')"
              className="mt-1 p-3 border rounded h-48 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Resume (paste text or upload file)</label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste resume text here (if not uploading file). Upload will auto-fill this box."
              className="mt-1 p-3 border rounded h-36 w-full"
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
                  <button type="button" onClick={removeFile} className="text-sm text-red-600 underline">Remove</button>
                </div>
              )}
              {extracting && <div className="text-sm text-gray-500">Extracting text...</div>}
            </div>

            {extractMethod && <div className="text-xs text-gray-500 mt-2">Extraction method: {extractMethod}</div>}
            {extractWarning && (
              <div className="mt-2 text-xs">
                <div className="text-yellow-700">{extractWarning}</div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    className="inline-block px-3 py-1 bg-primary-700 text-white rounded text-sm"
                    onClick={runCloudOCR}
                    disabled={extracting || loading}
                  >
                    {extracting ? "Running OCR..." : "Run Cloud OCR"}
                  </button>

                  <button
                    className="inline-block px-3 py-1 bg-slate-100 text-slate-800 rounded text-sm"
                    onClick={() => {
                      if (!resumeFile) return alert("No file uploaded to re-run extraction.");
                      extractFileText(resumeFile);
                    }}
                    disabled={extracting || loading}
                  >
                    Try Local Extract Again
                  </button>
                </div>
              </div>
            )}

            <div className="text-xs text-gray-500 mt-1">Supported: PDF, DOCX, TXT, images. Upload preferred for best analysis.</div>
          </div>
        </div>

        <div className="mt-4">
          <button onClick={submit} disabled={loading || extracting} className="px-4 py-2 bg-primary-700 text-white rounded">
            {loading ? "Preparing..." : "Prepare Interview"}
          </button>

          <button onClick={() => { setJobDesc(""); setResumeText(""); setResumeFile(null); setResult(null); setError(null); if (fileInputRef.current) fileInputRef.current.value = ""; }} className="ml-3 px-4 py-2 border rounded">
            Reset
          </button>
        </div>

        {error && <div className="mt-4 text-red-600">Error: {error}</div>}

        {result && (
          <div className="mt-6 bg-white p-6 rounded shadow">
            {"error" in result ? (
              <div className="text-red-600">Error: {result.error}</div>
            ) : (
              <>
                <h2 className="text-lg font-semibold">Position detected: <span className="text-primary-700">{result.positionDetected || "—"}</span></h2>
                <div className="text-xs text-gray-500 mt-1">Positions extracted from JD: {(result.rawPositionsExtracted || []).join(" | ")}</div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded">
                    <h3 className="font-semibold">Suggested Courses</h3>
                    <ul className="mt-2 list-disc ml-5">
                      {(result.courses || []).map((c: any, idx: number) =>
                        <li key={idx}><a href={c.url} target="_blank" rel="noreferrer" className="text-primary-600 underline">{c.title}</a></li>
                      )}
                      {(result.courses || []).length === 0 && <li className="text-sm text-gray-500">No course suggestions</li>}
                    </ul>
                  </div>

                  <div className="p-4 border rounded">
                    <h3 className="font-semibold">Quick Questions</h3>
                    <ul className="mt-2 space-y-2">
                      {(result.questions || []).map((q: any, i: number) => (
                        <li key={i} className="text-sm">
                          <div className="font-medium">{q.q}</div>
                          <div className="text-xs text-gray-600">Sample: {q.sample}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold">YouTube Videos</h3>
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {(result.videos || []).map((v: any, i: number) => {
                      const vid = getYouTubeId(v.url) || "";
                      const thumb = v.thumbnail || (vid ? `https://img.youtube.com/vi/${vid}/hqdefault.jpg` : undefined);
                      return (
                        <div key={i} className="p-2 border rounded hover:shadow cursor-pointer" onClick={() => openVideoModal(v.url)}>
                          {thumb ? <img src={thumb} alt={v.title} className="w-full h-36 object-cover rounded" /> : <div className="w-full h-36 bg-gray-100 rounded flex items-center justify-center">No thumbnail</div>}
                          <div className="mt-2 font-medium text-sm">{v.title}</div>
                          <div className="text-xs text-gray-500 truncate">{v.url}</div>
                        </div>
                      );
                    })}
                    {(!result.videos || result.videos.length === 0) && <div className="text-sm text-gray-500">No videos found for this position.</div>}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {videoModalOpen && selectedVideoUrl && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
            <div className="w-[95%] md:w-3/4 lg:w-2/3 bg-white rounded overflow-hidden">
              <div className="flex justify-between items-center p-3 border-b">
                <div className="font-semibold">Video Player</div>
                <button className="text-red-600" onClick={closeVideoModal}>Close</button>
              </div>
              <div className="p-3">
                <div className="aspect-w-16 aspect-h-9">
                  <iframe
                    title="video-player"
                    src={selectedVideoUrl.replace("watch?v=", "embed/")}
                    allowFullScreen
                    className="w-full h-96"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
