/**
 * lib/utils/text.ts
 * Defensive text utilities: normalize, tokenize, tf, cosine, simple NER & skills.
 * This version coerces inputs to strings and logs helpful diagnostics if non-strings are provided.
 */

export const STOP_WORDS = new Set([
  "a","an","the","and","or","for","to","of","in","on","with","is",
  "are","was","were","be","by","as","at","from","that","this","it",
  "these","those","i","you","we","they","he","she","them","his",
  "her","my","our","your","have","has","had","will","shall","can",
  "should","would","may","might","must","not","but","if","then",
  "else","when","while","also","there","their","been","than","so",
  "do","does","did"
]);

/** Coerce value to string safely. Logs if value is not string/number/boolean. */
function safeString(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (value == null) return "";
  // If it's a Buffer, ArrayBuffer, or Uint8Array, decode UTF-8
  if (typeof Buffer !== "undefined" && Buffer.isBuffer(value)) {
    try { return value.toString("utf-8"); } catch { return ""; }
  }
  if (value instanceof ArrayBuffer) {
    try { return Buffer.from(value).toString("utf-8"); } catch { return ""; }
  }
  if (value instanceof Uint8Array) {
    try { return Buffer.from(value).toString("utf-8"); } catch { return ""; }
  }
  // For objects/arrays, convert to JSON (useful for debugging)
  try {
    console.warn("safeString: coerced non-primitive to JSON string. Caller likely passed wrong type.", { type: typeof value });
    return JSON.stringify(value);
  } catch (e) {
    return "";
  }
}

/**
 * Normalize text to a cleaned lowercase string.
 * This function is defensive: it coerces inputs and will not throw if a non-string is passed.
 */
export function normalizeText(text: unknown): string {
  const s = safeString(text);
  // keep # + - . inside tokens, remove other punctuation, collapse whitespace
  return s
    .replace(/\r?\n|\r/g, " ")
    .replace(/\t/g, " ")
    .replace(/[^\w\s#\+\-\.]/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Tokenize safely (accepts any input) */
export function tokenize(text: unknown): string[] {
  const clean = normalizeText(text);
  return clean
    .split(" ")
    .map(t => t.trim())
    .filter(Boolean)
    .filter(t => t.length > 1 && !STOP_WORDS.has(t));
}

/** Term Frequency */
export function termFrequency(tokens: string[]): Record<string, number> {
  const tf: Record<string, number> = {};
  for (const t of tokens) tf[t] = (tf[t] || 0) + 1;
  return tf;
}

/** Top keywords by frequency */
export function topKeywordsFromText(text: unknown, top = 30): string[] {
  const tokens = tokenize(text);
  const tf = termFrequency(tokens);
  return Object.entries(tf)
    .sort((a,b) => b[1]-a[1])
    .slice(0, top)
    .map(([k]) => k);
}

/** Merge texts safely */
export function mergeTexts(...parts: unknown[]) {
  return normalizeText(parts.map(p => safeString(p)).join(" "));
}

/** Debug helper */
export function debugKeywords(text: unknown, top = 20) {
  const keys = topKeywordsFromText(text, top);
  console.log("Top Keywords:", keys);
}

/** TF vector */
export function tfVector(tokens: string[]) {
  const v: Record<string, number> = {};
  for (const t of tokens) v[t] = (v[t] || 0) + 1;
  return v;
}

/** Cosine similarity */
export function cosineSimilarity(v1: Record<string, number>, v2: Record<string, number>) {
  let dot = 0, mag1 = 0, mag2 = 0;
  for (const k in v1) {
    dot += (v1[k] || 0) * (v2[k] || 0);
    mag1 += Math.pow(v1[k] || 0, 2);
  }
  for (const k in v2) mag2 += Math.pow(v2[k] || 0, 2);
  if (mag1 === 0 || mag2 === 0) return 0;
  return dot / (Math.sqrt(mag1) * Math.sqrt(mag2));
}

/* NER-ish helpers */
export function extractContact(text: unknown) {
  const s = normalizeText(text);
  const EMAIL_RE = /[a-zA-Z0-9._%+-]{2,}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const PHONE_RE = /(\+?\d{1,3}[-.\s]?)?(?:\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,4}/g;
  const LINK_RE = /(https?:\/\/[^\s,;]+)/g;
  const emails = Array.from(new Set((s.match(EMAIL_RE) || []).map(e=>e.trim())));
  const phones = Array.from(new Set((s.match(PHONE_RE) || []).map(p=>p.trim()))).filter(p => p.replace(/\D/g,'').length >= 7);
  const links = Array.from(new Set((s.match(LINK_RE) || []).map(l=>l.trim())));
  return { emails, phones, links, primaryEmail: emails[0]||null, primaryPhone: phones[0]||null };
}

/* Skills */
export const COMMON_SKILLS = [
  "react","reactjs","javascript","typescript","node","nodejs","express","java","spring","python","django","flask",
  "c++","c#","c","sql","mysql","postgresql","mongodb","aws","gcp","azure","docker","kubernetes","terraform",
  "html","css","sass","tailwind","nextjs","next","redux","git","linux","bash","rest","graphql","spark","hadoop",
  "pandas","numpy","scikit","tensorflow","pytorch","ml","machine","data","cloud","devops","ci","cd","android","ios","marketing","product","pm"
];

export function extractSkillTokens(text: unknown) {
  const s = normalizeText(text);
  const found = new Set<string>();
  for (const skill of COMMON_SKILLS) if (s.includes(skill)) found.add(skill);
  return Array.from(found);
}

/** Extract approximate years */
export function extractYears(text: unknown) {
  const s = safeString(text);
  const m = s.match(/(\d+)\s*\+?\s*(years|yrs|year)/i);
  if (m) return Number(m[1]);
  return null;
}
