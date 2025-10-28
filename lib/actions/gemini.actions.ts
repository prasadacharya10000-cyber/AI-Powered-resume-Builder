// "use server";

// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// const model = genAI.getGenerativeModel({
//   model: "gemini-2.0-flash",
// });

// const generationConfig = {
//   temperature: 1,
//   topP: 0.95,
//   topK: 64,
//   maxOutputTokens: 8192,
//   // responseMimeType: "text/plain",
//   responseMimeType: "application/json",
// };

// async function askGemini(prompt: string) {
//   const chatSession = model.startChat({
//     generationConfig,
//     history: [],
//   });

//   const result = await chatSession.sendMessage(prompt);

//   return result.response.text();
// }

// export async function generateSummary(jobTitle: string) {
//   const prompt =
//     jobTitle && jobTitle !== ""
//       ? `Given the job title '${jobTitle}', provide a summary for three experience levels: Senior, Mid Level, and Fresher. Each summary should be 3-4 lines long and include the experience level and the corresponding summary in JSON format. The output should be an array of objects, each containing 'experience_level' and 'summary' fields. Ensure the summaries are tailored to each experience level.`
//       : `Create a 3-4 line summary about myself for my resume, emphasizing my personality, social skills, and interests outside of work. The output should be an array of JSON objects, each containing 'experience_level' and 'summary' fields representing Active, Average, and Lazy personality traits. Use example hobbies if needed but do not insert placeholders for me to fill in.`;

//   const result = await askGemini(prompt);

//   return JSON.parse(result);
// }

// export async function generateEducationDescription(educationInfo: string) {
//   const prompt = `Based on my education at ${educationInfo}, provide personal descriptions for three levels of curriculum activities: High Activity, Medium Activity, and Low Activity. Each description should be 3-4 lines long and written from my perspective, reflecting on past experiences. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. Please include a subtle hint about my good (but not the best) results.`;

//   const result = await askGemini(prompt);

//   return JSON.parse(result);
// }

// export async function generateExperienceDescription(experienceInfo: string) {
//   const prompt = `Given that I have experience working as ${experienceInfo}, provide a summary of three levels of activities I performed in that position, preferably as a list: High Activity, Medium Activity, and Low Activity. Each summary should be 3-4 lines long and written from my perspective, reflecting on my past experiences in that workplace. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. You can include <b>, <i>, <u>, <s>, <blockquote>, <ul>, <ol>, and <li> to further enhance the descriptions. Use example work samples if needed, but do not insert placeholders for me to fill in.`;

//   const result = await askGemini(prompt);

//   return JSON.parse(result);
// }


// "use server";

// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// const model = genAI.getGenerativeModel({
//   model: "gemini-2.0-flash",
// });

// const generationConfig = {
//   temperature: 1,
//   topP: 0.95,
//   topK: 64,
//   maxOutputTokens: 8192,
//   // responseMimeType: "text/plain",
//   responseMimeType: "application/json",
// };

// async function askGemini(prompt: string) {
//   const chatSession = model.startChat({
//     generationConfig,
//     history: [],
//   });

//   const result = await chatSession.sendMessage(prompt);

//   return result.response.text();
// }

// /* ------------------ Existing section-specific generators ------------------ */

// export async function generateSummary(jobTitle: string) {
//   const prompt =
//     jobTitle && jobTitle !== ""
//       ? `Given the job title '${jobTitle}', provide a summary for three experience levels: Senior, Mid Level, and Fresher. Each summary should be 3-4 lines long and include the experience level and the corresponding summary in JSON format. The output should be an array of objects, each containing 'experience_level' and 'summary' fields. Ensure the summaries are tailored to each experience level.`
//       : `Create a 3-4 line summary about myself for my resume, emphasizing my personality, social skills, and interests outside of work. The output should be an array of JSON objects, each containing 'experience_level' and 'summary' fields representing Active, Average, and Lazy personality traits. Use example hobbies if needed but do not insert placeholders for me to fill in.`;

//   const result = await askGemini(prompt);
//   return JSON.parse(result);
// }

// export async function generateEducationDescription(educationInfo: string) {
//   const prompt = `Based on my education at ${educationInfo}, provide personal descriptions for three levels of curriculum activities: High Activity, Medium Activity, and Low Activity. Each description should be 3-4 lines long and written from my perspective, reflecting on past experiences. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. Please include a subtle hint about my good (but not the best) results.`;

//   const result = await askGemini(prompt);
//   return JSON.parse(result);
// }

// export async function generateExperienceDescription(experienceInfo: string) {
//   const prompt = `Given that I have experience working as ${experienceInfo}, provide a summary of three levels of activities I performed in that position, preferably as a list: High Activity, Medium Activity, and Low Activity. Each summary should be 3-4 lines long and written from my perspective, reflecting on my past experiences in that workplace. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. You can include <b>, <i>, <u>, <s>, <blockquote>, <ul>, <ol>, and <li> to further enhance the descriptions. Use example work samples if needed, but do not insert placeholders for me to fill in.`;

//   const result = await askGemini(prompt);
//   return JSON.parse(result);
// }

// /* ------------------- NEW general-purpose AI generator ------------------- */
// /* You’ll use this for Projects, Internships, Certificates, Awards, etc. */

// export async function generateAISectionDescription(prompt: string) {
//   try {
//     // use a fast and general model for short text
//     const model = genAI.getGenerativeModel({ model: "gemini-pro" });

//     const result = await model.generateContent(
//       `Write a concise, professional 3–5 line summary for a resume section based on the following details:
// ${prompt}
// Format it in plain text without headings or placeholders.`
//     );

//     const text = result.response.text();
//     return text;
//   } catch (error: any) {
//     console.error("AI generation failed:", error);
//     throw new Error("AI text generation failed.");
//   }
// }


// "use server";

// import {
//   GoogleGenerativeAI,
// } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// const defaultModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// const generationConfig = {
//   temperature: 1,
//   topP: 0.95,
//   topK: 64,
//   maxOutputTokens: 8192,
//   responseMimeType: "application/json",
// };

// async function askGemini(prompt: string, model = defaultModel) {
//   const chatSession = model.startChat({
//     generationConfig,
//     history: [],
//   });

//   const result = await chatSession.sendMessage(prompt);
//   return result.response.text();
// }

// export async function generateSummary(jobTitle: string) {
//   const prompt =
//     jobTitle && jobTitle !== ""
//       ? `Given the job title '${jobTitle}', provide a summary for three experience levels: Senior, Mid Level, and Fresher. Each summary should be 3-4 lines long and include the experience level and the corresponding summary in JSON format. The output should be an array of objects, each containing 'experience_level' and 'summary' fields. Ensure the summaries are tailored to each experience level.`
//       : `Create a 3-4 line summary about myself for my resume, emphasizing my personality, social skills, and interests outside of work. The output should be an array of JSON objects, each containing 'experience_level' and 'summary' fields representing Active, Average, and Lazy personality traits. Use example hobbies if needed but do not insert placeholders for me to fill in.`;

//   const result = await askGemini(prompt);
//   return JSON.parse(result);
// }

// export async function generateEducationDescription(educationInfo: string) {
//   const prompt = `Based on my education at ${educationInfo}, provide personal descriptions for three levels of curriculum activities: High Activity, Medium Activity, and Low Activity. Each description should be 3-4 lines long and written from my perspective, reflecting on past experiences. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. Please include a subtle hint about my good (but not the best) results.`;

//   const result = await askGemini(prompt);
//   return JSON.parse(result);
// }

// export async function generateExperienceDescription(experienceInfo: string) {
//   const prompt = `Given that I have experience working as ${experienceInfo}, provide a summary of three levels of activities I performed in that position, preferably as a list: High Activity, Medium Activity, and Low Activity. Each summary should be 3-4 lines long and written from my perspective, reflecting on my past experiences in that workplace. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. You can include <b>, <i>, <u>, <s>, <blockquote>, <ul>, <ol>, and <li> to further enhance the descriptions. Use example work samples if needed, but do not insert placeholders for me to fill in.`;

//   const result = await askGemini(prompt);
//   return JSON.parse(result);
// }

// /**
//  * Generic single-text generator to produce 3-5 line, resume-ready description
//  * Usage: await generateAISectionDescription("Experience as X at Y");
//  */
// export async function generateAISectionDescription(promptText: string) {
//   try {
//     // you can switch model name here if you have access to "gemini-pro"
//     const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
//     const finalPrompt = `Write a concise, professional 3-5 line summary suitable for a resume:\n\n${promptText}\n\nKeep it achievement oriented, 3-5 short lines.`;
//     const result = await askGemini(finalPrompt, model);
//     // result could be string (plain text) - return raw
//     return result;
//   } catch (error: any) {
//     console.error("AI generation failed:", error);
//     throw new Error("AI text generation failed.");
//   }
// }



// "use server";

// import {
//   GoogleGenerativeAI,
// } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// export async function generateAISectionDescription(prompt: string) {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // or "gemini-pro" if available
//     const chat = model.startChat({
//       generationConfig: {
//         temperature: 0.9,
//         topP: 0.95,
//         maxOutputTokens: 512,
//         responseMimeType: "text/plain",
//       },
//       history: [],
//     });

//     const systemPrompt = `Write a concise professional 3-5 line resume-ready summary for the following:\n\n${prompt}\n\nReturn plain text without JSON.`;
//     const result = await chat.sendMessage(systemPrompt);
//     const text = result.response.text();
//     return text;
//   } catch (err: any) {
//     console.error("AI generation failed:", err);
//     throw new Error("AI generation failed");
//   }
// }

// // lib/actions/gemini.actions.ts
// "use server";

// import { GoogleGenerativeAI } from "@google/generative-ai";
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// export async function generateAISectionDescription(prompt: string) {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-pro" });
//     const result = await model.generateContent(
//       `Write a concise, professional 3–5 line summary suitable for a resume:\n${prompt}`
//     );
//     return result.response.text();
//   } catch (error: any) {
//     console.error("AI generation failed:", error);
//     throw new Error("AI text generation failed.");
//   }
// }

// // ✅ Add back the function your ExperienceForm expects
// export async function generateExperienceDescription(experienceInfo: string) {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-pro" });
//     const prompt = `Given that I worked as ${experienceInfo}, provide a 3–5 line resume summary describing key responsibilities and achievements in a professional tone.`;
//     const result = await model.generateContent(prompt);
//     return JSON.parse(
//       JSON.stringify([
//         {
//           activity_level: "Professional Summary",
//           description: result.response.text(),
//         },
//       ])
//     );
//   } catch (error: any) {
//     console.error("Error generating experience description:", error);
//     throw new Error("Failed to generate experience description.");
//   }
// }



// lib/actions/gemini.actions.ts




// "use server";

// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// /**
//  * Internal helper: send prompt to Gemini chat model and return plain text response.
//  */
// async function askGeminiPlain(prompt: string, modelName = "gemini-2.0-flash") {
//   try {
//     const model = genAI.getGenerativeModel({ model: modelName });
//     const chat = model.startChat({
//       generationConfig: {
//         temperature: 0.9,
//         topP: 0.95,
//         topK: 40,
//         maxOutputTokens: 512,
//         responseMimeType: "text/plain",
//       },
//       history: [],
//     });

//     const result = await chat.sendMessage(prompt);
//     return result.response.text();
//   } catch (err: any) {
//     console.error("askGeminiPlain error:", err);
//     throw new Error("AI generation failed");
//   }
// }

// /**
//  * Internal helper: ask model to return JSON. Returns parsed JSON or throws.
//  * If JSON parse fails, the raw text is returned as a fallback in an object wrapper by callers.
//  */
// async function askGeminiJSON(prompt: string, modelName = "gemini-2.0-flash") {
//   try {
//     const model = genAI.getGenerativeModel({ model: modelName });
//     const chat = model.startChat({
//       generationConfig: {
//         temperature: 0.9,
//         topP: 0.95,
//         topK: 40,
//         maxOutputTokens: 1024,
//         responseMimeType: "application/json",
//       },
//       history: [],
//     });

//     const result = await chat.sendMessage(prompt);

//     // result.response.text() sometimes returns JSON text; try parse
//     const txt = result.response.text();

//     // Attempt JSON.parse
//     try {
//       return JSON.parse(txt);
//     } catch (jsonErr) {
//       // Some model outputs may include stray text before/after JSON — try to extract JSON substring
//       const firstCurly = txt.indexOf("{");
//       const firstBracket = txt.indexOf("[");
//       let start = -1;
//       if (firstBracket >= 0 && (firstBracket < firstCurly || firstCurly < 0)) {
//         start = firstBracket;
//       } else if (firstCurly >= 0) {
//         start = firstCurly;
//       }

//       if (start >= 0) {
//         const lastBracket = txt.lastIndexOf("]");
//         const lastCurly = txt.lastIndexOf("}");
//         const end = Math.max(lastBracket, lastCurly);
//         if (end > start) {
//           const jsonSubstring = txt.substring(start, end + 1);
//           try {
//             return JSON.parse(jsonSubstring);
//           } catch (e) {
//             // fall through to fallback
//             console.warn("Could not extract JSON substring from AI output", e);
//           }
//         }
//       }

//       // If we get here, parsing failed. Throw a descriptive error so callers can fallback to plain text.
//       throw new Error("AI returned non-JSON content");
//     }
//   } catch (err: any) {
//     console.error("askGeminiJSON error:", err);
//     throw err;
//   }
// }

// /**
//  * Generic plain-text generator for any resume section.
//  * Returns plain string.
//  */
// export async function generateAISectionDescription(prompt: string) {
//   const systemPrompt = `Write a concise, professional 3-5 line resume-ready summary for the following:
// ${prompt}

// Return plain text, do not include JSON or meta commentary.`;
//   return await askGeminiPlain(systemPrompt, "gemini-2.0-flash");
// }

// /**
//  * Generic JSON suggestion generator.
//  * Attempts to return an array of { activity_level, description } objects.
//  * If AI doesn't return valid JSON, falls back to a single-item array with the raw text.
//  */
// async function generateSuggestionsArray(prompt: string) {
//   const jsonPrompt = `Produce an array of JSON objects (no additional text) with keys:
// - "activity_level" (e.g. "High Activity", "Medium Activity", "Low Activity" or "Professional Summary")
// - "description" (3-5 lines, resume-appropriate).

// Context / instruction:
// ${prompt}

// Return only valid JSON array, for example:
// [
//   { "activity_level": "High Activity", "description": "..." },
//   { "activity_level": "Medium Activity", "description": "..." }
// ]`;

//   try {
//     const parsed = await askGeminiJSON(jsonPrompt, "gemini-2.0-flash");
//     // Ensure it's an array
//     if (Array.isArray(parsed)) return parsed;
//     // If not array, wrap into array if possible
//     if (typeof parsed === "object" && parsed !== null) return [parsed];
//     // otherwise fallback by throwing to be handled
//     throw new Error("Parsed AI JSON is not an array");
//   } catch (err) {
//     // fallback: get plain text and return a single-item array
//     console.warn("generateSuggestionsArray: falling back to plain text due to:", err);
//     const text = await generateAISectionDescription(prompt);
//     return [{ activity_level: "Generated", description: text }];
//   }
// }

// /* ---------------------------
//    Section-specific wrappers
//    --------------------------- */

// /** Experience -> returns array of { activity_level, description } */
// export async function generateExperienceDescription(experienceInfo: string) {
//   const prompt = `Given that I worked as ${experienceInfo}, provide three levels of activity (High, Medium, Low) or a single professional summary. Each item should be 3-5 lines, written from first-person perspective and suitable for a resume.`;
//   return await generateSuggestionsArray(prompt);
// }

// /** Education -> returns array of { activity_level, description } */
// export async function generateEducationDescription(educationInfo: string) {
//   const prompt = `Based on my education at ${educationInfo}, provide descriptions for three levels of curriculum involvement: High Activity, Medium Activity, and Low Activity. Each description should be 3-4 lines long and written from my perspective, reflecting on projects, extracurriculars, or coursework.`;
//   return await generateSuggestionsArray(prompt);
// }

// /** Projects -> returns array of { activity_level, description } (or single summary) */
// export async function generateProjectDescription(projectInfo: string) {
//   const prompt = `For the project described as "${projectInfo}", provide 2-3 resume-ready bullet-style descriptions or activity levels (concise 2-4 lines each) emphasizing impact, tech stack, and result.`;
//   return await generateSuggestionsArray(prompt);
// }

// /** Internships -> returns array */
// export async function generateInternshipDescription(internshipInfo: string) {
//   const prompt = `Given an internship experience: ${internshipInfo}. Provide three levels of activity (High/Medium/Low) or a concise professional summary. Each item should be 2-4 lines, describing responsibilities and measurable outcomes where possible.`;
//   return await generateSuggestionsArray(prompt);
// }

// /** Awards -> returns array */
// export async function generateAwardDescription(awardInfo: string) {
//   const prompt = `Given this award/achievement: ${awardInfo}, produce 1-2 concise descriptions (1-3 lines) suitable for a resume, highlighting significance and any measurable outcome.`;
//   return await generateSuggestionsArray(prompt);
// }

// /** Organizations (volunteering/roles) -> returns array */
// export async function generateOrganizationDescription(orgInfo: string) {
//   const prompt = `For this organization / role: ${orgInfo}, generate 2-3 resume-ready descriptions focusing on responsibilities, leadership, and impact (2-4 lines each).`;
//   return await generateSuggestionsArray(prompt);
// }

// /** Certificates -> returns array */
// export async function generateCertificateDescription(certInfo: string) {
//   const prompt = `For the certificate/training: ${certInfo}, write 1-2 concise resume-ready lines describing the certificate, skills acquired, and relevance.`;
//   return await generateSuggestionsArray(prompt);
// }

// lib/actions/gemini.actions.ts
// "use server";

// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// /**
//  * Helper: run a chat on a model and return plain text response
//  */
// async function runChatAndGetText(prompt: string, modelName = "gemini-2.0-flash") {
//   const model = genAI.getGenerativeModel({ model: modelName });
//   const chat = model.startChat({
//     generationConfig: {
//       temperature: 0.9,
//       topP: 0.95,
//       topK: 40,
//       maxOutputTokens: 1024,
//       // ask for plain text by default; some prompts request JSON explicitly
//       responseMimeType: "text/plain",
//     },
//     history: [],
//   });

//   const result = await chat.sendMessage(prompt);
//   return result.response.text();
// }

// /**
//  * Helper: try to ask Gemini for JSON (requesting application/json as mime type).
//  * If the model doesn't strictly return valid JSON, we still return the raw text so callers may fallback.
//  */
// async function runChatAndGetJSONText(prompt: string, modelName = "gemini-2.0-flash") {
//   const model = genAI.getGenerativeModel({ model: modelName });
//   const chat = model.startChat({
//     generationConfig: {
//       temperature: 0.9,
//       topP: 0.95,
//       topK: 40,
//       maxOutputTokens: 2048,
//       responseMimeType: "application/json",
//     },
//     history: [],
//   });

//   const result = await chat.sendMessage(prompt);
//   // response.text() may still be stringified JSON or plain text
//   return result.response.text();
// }

// function safeParseJSON<T = any>(text: string): T | null {
//   if (!text || typeof text !== "string") return null;
//   try {
//     // Some responses may wrap JSON in backticks or markdown; try to extract first JSON block
//     const trimmed = text.trim();

//     // attempt direct parse
//     return JSON.parse(trimmed) as T;
//   } catch {
//     // try to locate first `{` or `[` and parse substring
//     const firstBrace = text.indexOf("{");
//     const firstBracket = text.indexOf("[");
//     const start = firstBracket >= 0 ? firstBracket : firstBrace >= 0 ? firstBrace : -1;
//     if (start === -1) return null;

//     // find matching end by searching for last `}` or `]`
//     const lastBrace = text.lastIndexOf("}");
//     const lastBracket = text.lastIndexOf("]");
//     const end = lastBracket > lastBrace ? lastBracket : lastBrace;
//     if (end === -1) return null;

//     const candidate = text.slice(start, end + 1);
//     try {
//       return JSON.parse(candidate) as T;
//     } catch {
//       return null;
//     }
//   }
// }

// /**
//  * Generic plain-text generator (for fallback or one-off prompts)
//  */
// export async function generateAISectionDescription(prompt: string) {
//   try {
//     const text = await runChatAndGetText(
//       `Write a concise, professional 3-5 line resume-ready summary for the following:\n\n${prompt}\n\nReturn plain text without JSON.`
//     );
//     return text;
//   } catch (err: any) {
//     console.error("generateAISectionDescription failed:", err);
//     throw new Error("AI generation failed");
//   }
// }

// /**
//  * generateSummary(jobTitle)
//  * Returns an array of { experience_level, summary }
//  */
// export async function generateSummary(jobTitle: string) {
//   const prompt =
//     jobTitle && jobTitle.trim() !== ""
//       ? `Given the job title "${jobTitle}", provide a short professional summary for three experience levels: Senior, Mid Level, and Fresher. Each summary should be 3-4 lines long, in a resume tone. Return an array of JSON objects like:
// [
//   { "experience_level": "Senior", "summary": "..." },
//   { "experience_level": "Mid Level", "summary": "..." },
//   { "experience_level": "Fresher", "summary": "..." }
// ]`
//       : `Write 3 short professional summaries (3–4 lines each) suitable for a resume, representing different personality types: Active, Balanced, and Easygoing. Return an array of JSON objects like:
// [
//   { "experience_level": "Active", "summary": "..." },
//   { "experience_level": "Balanced", "summary": "..." },
//   { "experience_level": "Easygoing", "summary": "..." }
// ]`;

//   try {
//     const raw = await runChatAndGetJSONText(prompt, "gemini-2.0-flash");
//     const parsed = safeParseJSON<any>(raw);
//     if (Array.isArray(parsed)) return parsed;
//     // fallback: if not parseable, produce a single-item array with plain text
//     const fallbackText = (await generateAISectionDescription(jobTitle || prompt)) || "";
//     return [{ experience_level: "Generated", summary: fallbackText }];
//   } catch (err) {
//     console.warn("generateSummary fallback due to error:", err);
//     const fallbackText = (await generateAISectionDescription(jobTitle || prompt)) || "";
//     return [{ experience_level: "Generated", summary: fallbackText }];
//   }
// }

// /**
//  * generateEducationDescription(educationInfo)
//  * Returns array of { activity_level, description }
//  */
// export async function generateEducationDescription(educationInfo: string) {
//   const prompt = `Based on my education at ${educationInfo}, provide personal descriptions for three levels of curriculum activities: High Activity, Medium Activity, and Low Activity. Each description should be 3-4 lines long and written from my perspective, reflecting on past experiences. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. Please include a subtle hint about my good (but not the best) results. Example output:
// [
//   { "activity_level": "High Activity", "description": "..." },
//   { "activity_level": "Medium Activity", "description": "..." },
//   { "activity_level": "Low Activity", "description": "..." }
// ]`;

//   try {
//     const raw = await runChatAndGetJSONText(prompt, "gemini-2.0-flash");
//     const parsed = safeParseJSON<any>(raw);
//     if (Array.isArray(parsed)) return parsed;
//     const fallback = await generateAISectionDescription(`Education: ${educationInfo}`);
//     return [
//       { activity_level: "Generated", description: fallback },
//     ];
//   } catch (err) {
//     console.warn("generateEducationDescription fallback:", err);
//     const fallback = await generateAISectionDescription(`Education: ${educationInfo}`);
//     return [{ activity_level: "Generated", description: fallback }];
//   }
// }

// /**
//  * generateExperienceDescription(experienceInfo)
//  * Returns array of { activity_level, description }
//  */
// export async function generateExperienceDescription(experienceInfo: string) {
//   const prompt = `Given that I have experience working as ${experienceInfo}, provide a summary of three levels of activities I performed in that position: High Activity, Medium Activity, and Low Activity. Each summary should be 3-4 lines long and written from my perspective, reflecting on my past experiences in that workplace. Return an array of JSON objects each with 'activity_level' and 'description'. Example:
// [
//   { "activity_level": "High Activity", "description": "..." },
//   { "activity_level": "Medium Activity", "description": "..." },
//   { "activity_level": "Low Activity", "description": "..." }
// ]`;

//   try {
//     const raw = await runChatAndGetJSONText(prompt, "gemini-2.0-flash");
//     const parsed = safeParseJSON<any>(raw);
//     if (Array.isArray(parsed)) return parsed;

//     // fallback: return the plain text as one item
//     const fallbackText = await generateAISectionDescription(`Experience: ${experienceInfo}`);
//     return [{ activity_level: "Generated", description: fallbackText }];
//   } catch (err) {
//     console.warn("generateExperienceDescription fallback:", err);
//     const fallbackText = await generateAISectionDescription(`Experience: ${experienceInfo}`);
//     return [{ activity_level: "Generated", description: fallbackText }];
//   }
// }

// lib/actions/gemini.actions.ts
"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is not set — AI functions will fail at runtime.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

/**
 * Run a chat configured for plain text output
 */
async function runChatAndGetText(prompt: string, modelName = "gemini-2.0-flash") {
  const model = genAI.getGenerativeModel({ model: modelName });
  const chat = model.startChat({
    generationConfig: {
      temperature: 0.9,
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 1024,
      responseMimeType: "text/plain",
    },
    history: [],
  });

  const result = await chat.sendMessage(prompt);
  return result.response.text();
}

/**
 * Run a chat configured to request JSON (application/json). Returns raw text
 * since some model responses may not be strictly valid JSON.
 */
async function runChatAndGetJSONText(prompt: string, modelName = "gemini-2.0-flash") {
  const model = genAI.getGenerativeModel({ model: modelName });
  const chat = model.startChat({
    generationConfig: {
      temperature: 0.9,
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 2048,
      responseMimeType: "application/json",
    },
    history: [],
  });

  const result = await chat.sendMessage(prompt);
  return result.response.text();
}

/**
 * Try to extract/parse JSON from model output robustly.
 * Returns parsed object or null if parsing fails.
 */
function safeParseJSON<T = any>(text: string): T | null {
  if (!text || typeof text !== "string") return null;
  try {
    return JSON.parse(text.trim()) as T;
  } catch {
    // fallback: attempt to find first JSON block
    const firstBrace = text.indexOf("{");
    const firstBracket = text.indexOf("[");
    const start = firstBracket >= 0 ? firstBracket : firstBrace >= 0 ? firstBrace : -1;
    if (start === -1) return null;

    const lastBrace = text.lastIndexOf("}");
    const lastBracket = text.lastIndexOf("]");
    const end = lastBracket > lastBrace ? lastBracket : lastBrace;
    if (end === -1) return null;

    const candidate = text.slice(start, end + 1);
    try {
      return JSON.parse(candidate) as T;
    } catch {
      return null;
    }
  }
}

/**
 * Plain text generator for short resume-ready summaries.
 * Returns a string (3-5 lines recommended).
 */
export async function generateAISectionDescription(prompt: string) {
  try {
    const text = await runChatAndGetText(
      `Write a concise, professional 3-5 line resume-ready summary for the following:\n\n${prompt}\n\nReturn plain text without JSON.`
    );
    return text;
  } catch (err: any) {
    console.error("generateAISectionDescription failed:", err);
    throw new Error("AI generation failed");
  }
}

/**
 * generateSummary(jobTitle)
 * Attempts to return array of { experience_level, summary } parsed from JSON.
 * Falls back to a single-item array holding plain text.
 */
export async function generateSummary(jobTitle: string) {
  const prompt =
    jobTitle && jobTitle.trim() !== ""
      ? `Given the job title "${jobTitle}", provide a short professional summary for three experience levels: Senior, Mid Level, and Fresher. Each summary should be 3-4 lines long, in a resume tone. Return an array of JSON objects like:
[
  { "experience_level": "Senior", "summary": "..." },
  { "experience_level": "Mid Level", "summary": "..." },
  { "experience_level": "Fresher", "summary": "..." }
]`
      : `Write 3 short professional summaries (3–4 lines each) suitable for a resume, representing different personality types: Active, Balanced, and Easygoing. Return an array of JSON objects like:
[
  { "experience_level": "Active", "summary": "..." },
  { "experience_level": "Balanced", "summary": "..." },
  { "experience_level": "Easygoing", "summary": "..." }
]`;

  try {
    const raw = await runChatAndGetJSONText(prompt, "gemini-2.0-flash");
    const parsed = safeParseJSON<any>(raw);
    if (Array.isArray(parsed)) return parsed;
    // fallback: use plain text generator and return single-item array
    const fallbackText = (await generateAISectionDescription(jobTitle || prompt)) || "";
    return [{ experience_level: "Generated", summary: fallbackText }];
  } catch (err) {
    console.warn("generateSummary fallback due to error:", err);
    const fallbackText = (await generateAISectionDescription(jobTitle || prompt)) || "";
    return [{ experience_level: "Generated", summary: fallbackText }];
  }
}

/**
 * generateEducationDescription(educationInfo)
 * Tries to return array of { activity_level, description } parsed from JSON.
 * Falls back to a one-item array with plain text if parsing fails.
 */
export async function generateEducationDescription(educationInfo: string) {
  const prompt = `Based on my education at ${educationInfo}, provide personal descriptions for three levels of curriculum activities: High Activity, Medium Activity, and Low Activity. Each description should be 3-4 lines long and written from my perspective, reflecting on past experiences. The output should be an array of JSON objects, each containing 'activity_level' and 'description' fields. Example output:
[
  { "activity_level": "High Activity", "description": "..." },
  { "activity_level": "Medium Activity", "description": "..." },
  { "activity_level": "Low Activity", "description": "..." }
]`;

  try {
    const raw = await runChatAndGetJSONText(prompt, "gemini-2.0-flash");
    const parsed = safeParseJSON<any>(raw);
    if (Array.isArray(parsed)) return parsed;
    const fallback = await generateAISectionDescription(`Education: ${educationInfo}`);
    return [{ activity_level: "Generated", description: fallback }];
  } catch (err) {
    console.warn("generateEducationDescription fallback:", err);
    const fallback = await generateAISectionDescription(`Education: ${educationInfo}`);
    return [{ activity_level: "Generated", description: fallback }];
  }
}

/**
 * generateExperienceDescription(experienceInfo)
 * Tries to return array of { activity_level, description } parsed from JSON.
 * Falls back to a one-item array with plain text if parsing fails.
 */
export async function generateExperienceDescription(experienceInfo: string) {
  const prompt = `Given that I have experience working as ${experienceInfo}, provide a summary of three levels of activities I performed in that position: High Activity, Medium Activity, and Low Activity. Each summary should be 3-4 lines long and written from my perspective, reflecting on my past experiences in that workplace. Return an array of JSON objects each with 'activity_level' and 'description'. Example:
[
  { "activity_level": "High Activity", "description": "..." },
  { "activity_level": "Medium Activity", "description": "..." },
  { "activity_level": "Low Activity", "description": "..." }
]`;

  try {
    const raw = await runChatAndGetJSONText(prompt, "gemini-2.0-flash");
    const parsed = safeParseJSON<any>(raw);
    if (Array.isArray(parsed)) return parsed;
    const fallbackText = await generateAISectionDescription(`Experience: ${experienceInfo}`);
    return [{ activity_level: "Generated", description: fallbackText }];
  } catch (err) {
    console.warn("generateExperienceDescription fallback:", err);
    const fallbackText = await generateAISectionDescription(`Experience: ${experienceInfo}`);
    return [{ activity_level: "Generated", description: fallbackText }];
  }
}
