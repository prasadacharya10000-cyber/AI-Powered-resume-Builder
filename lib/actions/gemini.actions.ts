// "use server";
// import {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } from "@google/generative-ai";

// /**
//  * Make sure this env variable exists in .env.local
//  * GEMINI_API_KEY=your_api_key_here
//  */
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);


// const model = genAI.getGenerativeModel({
//   model: "gemini-2.5-flash",
// });
// /**
//  * Utility function to safely call Gemini
//  */
// async function callGemini(prompt: string) {
//   try {
//     const model = genAI.getGenerativeModel({
//       model: "gemini-2.5-flash"
//     });

//     const result = await model.generateContent(prompt);
//     const response = await result.response;

//     return response.text();
//   } catch (error: any) {
//     console.error("Gemini API Error:", error);
//     throw new Error("AI generation failed");
//   }
// }

// /* -------------------------------------------------
//    1. Generate Resume Summary
// --------------------------------------------------*/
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

// /* -------------------------------------------------
//    2. ATS Keyword Suggestions
// --------------------------------------------------*/
// export async function generateATSKeywords(
//   resumeText: string,
//   jobDescription: string
// ) {
//   const prompt = `
// You are an ATS system.

// Analyze the resume and job description.
// Resume:
// ${resumeText}

// Job Description:
// ${jobDescription}

// Return:
// 1. Missing keywords
// 2. Weak keywords
// 3. Suggested keywords to improve ATS score

// Format as bullet points.
// `;

//   return await callGemini(prompt);
// }

// /* -------------------------------------------------
//    3. Interview Question Generator
// --------------------------------------------------*/
// export async function generateInterviewQuestions(
//   role: string,
//   skills: string[],
//   level: "fresher" | "experienced"
// ) {
//   const prompt = `
// Generate interview questions for a ${level} ${role}.
// Skills: ${skills.join(", ")}

// Requirements:
// - 5 technical questions
// - 3 behavioral questions
// - 2 scenario-based questions
// - Clear and concise
// `;

//   return await callGemini(prompt);
// }

// /* -------------------------------------------------
//    4. Skill Recommendation & Learning Path
// --------------------------------------------------*/
// export async function generateSkillRecommendations(
//   missingSkills: string[],
//   targetRole: string
// ) {
//   const prompt = `
// A candidate is applying for ${targetRole}.
// Missing skills: ${missingSkills.join(", ")}

// Suggest:
// - Skills to learn
// - Learning order (step-by-step)
// - Short explanation for each skill

// No links, just text.
// `;

//   return await callGemini(prompt);
// }

// /* -------------------------------------------------
//    5. Resume Improvement Suggestions
// --------------------------------------------------*/
// export async function generateResumeImprovements(
//   resumeText: string
// ) {
//   const prompt = `
// Analyze the following resume content and suggest improvements.

// Resume:
// ${resumeText}

// Return:
// - Formatting improvements
// - Content improvements
// - ATS optimization tips

// Keep it concise and professional.
// `;

//   return await callGemini(prompt);
// }

"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

/* -------------------------------------------------
   Gemini Client Setup
-------------------------------------------------- */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

const generationConfig = {
  temperature: 0.9,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 4096,
  responseMimeType: "application/json",
};

/* -------------------------------------------------
   Internal Helper (SAFE)
-------------------------------------------------- */
async function askGemini(prompt: string) {
  try {
    const chat = model.startChat({
      generationConfig,
      history: [],
    });

    const result = await chat.sendMessage(prompt);
    const text = result.response.text();

    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("AI generation failed");
  }
}

/* =================================================
   1. RESUME SUMMARY (3 LEVELS)
================================================== */
export async function generateSummary(jobTitle?: string) {
  const prompt = jobTitle
    ? `
You are a professional resume writer.

Job Title: ${jobTitle}

Generate resume summaries for THREE experience levels:
1. Senior
2. Mid Level
3. Fresher

Rules:
- 3–4 lines each
- Resume friendly
- Professional tone
- JSON ARRAY ONLY

Format:
[
  { "experience_level": "Senior", "summary": "..." },
  { "experience_level": "Mid Level", "summary": "..." },
  { "experience_level": "Fresher", "summary": "..." }
]
`
    : `
Create resume summaries without a job title.

Generate THREE personality-based summaries:
1. Active
2. Average
3. Beginner

Rules:
- 3–4 lines each
- JSON ARRAY ONLY

Format:
[
  { "experience_level": "Active", "summary": "..." },
  { "experience_level": "Average", "summary": "..." },
  { "experience_level": "Beginner", "summary": "..." }
]
`;

  return await askGemini(prompt);
}

/* =================================================
   2. EDUCATION DESCRIPTION (3 LEVELS)
================================================== */
export async function generateEducationDescription(educationInfo: string) {
  const prompt = `
Education: ${educationInfo}

Generate THREE education descriptions:
1. High Activity
2. Medium Activity
3. Low Activity

Rules:
- 3–4 lines
- First-person perspective
- Resume appropriate
- Mention good academic performance subtly
- JSON ARRAY ONLY

Format:
[
  { "activity_level": "High Activity", "description": "..." },
  { "activity_level": "Medium Activity", "description": "..." },
  { "activity_level": "Low Activity", "description": "..." }
]
`;

  return await askGemini(prompt);
}

/* =================================================
   3. EXPERIENCE DESCRIPTION (3 LEVELS)
================================================== */
export async function generateExperienceDescription(experienceInfo: string) {
  const prompt = `
Experience: ${experienceInfo}

Generate THREE work summaries:
1. High Activity
2. Medium Activity
3. Low Activity

Rules:
- 3–4 lines
- First-person
- Resume friendly
- Allowed HTML: <b>, <i>, <ul>, <li>
- JSON ARRAY ONLY

Format:
[
  { "activity_level": "High Activity", "description": "..." },
  { "activity_level": "Medium Activity", "description": "..." },
  { "activity_level": "Low Activity", "description": "..." }
]
`;

  return await askGemini(prompt);
}

/* =================================================
   4. GENERIC SECTION GENERATOR
   (Awards, Projects, Internships, Certificates,
    Organizations, Achievements)
================================================== */
export async function generateAISectionDescription(promptInput: string) {
  const prompt = `
${promptInput}

Generate THREE resume-ready descriptions:
1. High Impact
2. Medium Impact
3. Basic Impact

Rules:
- 2–4 lines each
- Professional resume tone
- No emojis
- JSON ARRAY ONLY

Format:
[
  { "level": "High Impact", "description": "..." },
  { "level": "Medium Impact", "description": "..." },
  { "level": "Basic Impact", "description": "..." }
]
`;

  const result = await askGemini(prompt);

  // Many of your forms expect a SINGLE STRING
  // We return the BEST (High Impact) by default
  return result?.[0]?.description ?? "";
}

/* =================================================
   5. ATS KEYWORD ANALYSIS
================================================== */
export async function generateATSKeywords(
  resumeText: string,
  jobDescription: string
) {
  const prompt = `
You are an ATS system.

Resume:
${resumeText}

Job Description:
${jobDescription}

Return JSON ONLY:

{
  "missing_keywords": [],
  "weak_keywords": [],
  "suggested_keywords": []
}
`;

  return await askGemini(prompt);
}

/* =================================================
   6. INTERVIEW QUESTIONS
================================================== */
export async function generateInterviewQuestions(
  role: string,
  skills: string[],
  level: "fresher" | "experienced"
) {
  const prompt = `
Generate interview questions.

Role: ${role}
Level: ${level}
Skills: ${skills.join(", ")}

Return JSON ONLY:

{
  "technical": [],
  "behavioral": [],
  "scenario_based": []
}
`;

  return await askGemini(prompt);
}

/* =================================================
   7. SKILL RECOMMENDATIONS
================================================== */
export async function generateSkillRecommendations(
  missingSkills: string[],
  targetRole: string
) {
  const prompt = `
Target Role: ${targetRole}
Missing Skills: ${missingSkills.join(", ")}

Return JSON ONLY:
[
  {
    "skill": "",
    "order": 1,
    "reason": ""
  }
]
`;

  return await askGemini(prompt);
}

/* =================================================
   8. RESUME IMPROVEMENT SUGGESTIONS
================================================== */
export async function generateResumeImprovements(resumeText: string) {
  const prompt = `
Analyze resume below and return JSON ONLY:

{
  "formatting": [],
  "content": [],
  "ats_tips": []
}

Resume:
${resumeText}
`;

  return await askGemini(prompt);
}
