// // app/api/resumes/route.ts
// import { NextResponse } from "next/server";

// /**
//  * Simple in-memory mock for /api/resumes
//  * - GET  /api/resumes?userId=...  => list
//  * - GET  /api/resumes?id=...      => single by id
//  * - POST /api/resumes             => create (JSON body)
//  * - DELETE /api/resumes?id=...    => delete by id
//  *
//  * NOTE: This is a development mock. Replace storage logic with real DB calls for production.
//  */

// type ResumeRecord = {
//   id: string;
//   ownerId?: string | null;
//   title?: string | null;
//   content?: string | null;
//   meta?: Record<string, any> | null;
//   createdAt: string;
//   updatedAt: string;
// };

// declare global {
//   // store on globalThis so HMR won't wipe it on every module reload
//   // eslint-disable-next-line no-var
//   var __RESUMES: ResumeRecord[] | undefined;
// }

// function ensureStorage(): ResumeRecord[] {
//   if (!globalThis.__RESUMES) {
//     globalThis.__RESUMES = [
//       // example seed (optional)
//       {
//         id: "sample-1",
//         ownerId: "user_demo",
//         title: "Sample Resume (Demo)",
//         content: "This is a demo resume content. Replace with real resumes.",
//         meta: { demo: true },
//         createdAt: new Date().toISOString(),
//         updatedAt: new Date().toISOString(),
//       },
//     ];
//   }
//   return globalThis.__RESUMES!;
// }

// function makeId(prefix = "") {
//   const r = Math.random().toString(36).slice(2, 10);
//   return `${prefix}${r}`;
// }

// export async function GET(req: Request) {
//   try {
//     const storage = ensureStorage();
//     const url = new URL(req.url);
//     const userId = url.searchParams.get("userId");
//     const id = url.searchParams.get("id");

//     if (id) {
//       const found = storage.find((r) => r.id === id);
//       if (!found) return NextResponse.json({ error: "Not found" }, { status: 404 });
//       return NextResponse.json(found);
//     }

//     let list = storage.slice();
//     if (userId) {
//       list = list.filter((r) => String(r.ownerId) === String(userId));
//     }

//     // Return lightweight list
//     const summary = list.map((r) => ({
//       id: r.id,
//       ownerId: r.ownerId,
//       title: r.title,
//       createdAt: r.createdAt,
//       updatedAt: r.updatedAt,
//     }));

//     return NextResponse.json({ total: summary.length, results: summary });
//   } catch (err: any) {
//     console.error("GET /api/resumes error:", err);
//     return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
//   }
// }

// export async function POST(req: Request) {
//   try {
//     const storage = ensureStorage();
//     let body: any = null;

//     const contentType = req.headers.get("content-type") || "";
//     if (contentType.includes("application/json")) {
//       body = await req.json().catch(() => ({}));
//     } else if (contentType.includes("multipart/form-data")) {
//       const fd = await req.formData();
//       // prefer JSON fields in form
//       body = {};
//       for (const [k, v] of fd.entries()) {
//         if (typeof v === "string") body[k] = v;
//       }
//     } else {
//       // attempt to parse as text -> JSON
//       const text = await req.text().catch(() => "");
//       try { body = text ? JSON.parse(text) : {}; } catch { body = {}; }
//     }

//     const ownerId = body.ownerId ?? body.userId ?? null;
//     const title = typeof body.title === "string" ? body.title : body.name ?? null;
//     const content = body.content ?? body.resume ?? body.data ?? null;
//     const meta = body.meta ?? null;

//     const now = new Date().toISOString();
//     const newRecord: ResumeRecord = {
//       id: makeId("res_"),
//       ownerId,
//       title,
//       content,
//       meta,
//       createdAt: now,
//       updatedAt: now,
//     };

//     storage.push(newRecord);

//     return NextResponse.json({ ok: true, resume: newRecord }, { status: 201 });
//   } catch (err: any) {
//     console.error("POST /api/resumes error:", err);
//     return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
//   }
// }

// export async function DELETE(req: Request) {
//   try {
//     const storage = ensureStorage();
//     const url = new URL(req.url);
//     const id = url.searchParams.get("id");
//     if (!id) return NextResponse.json({ error: "id query param required" }, { status: 400 });

//     const idx = storage.findIndex((r) => r.id === id);
//     if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

//     const removed = storage.splice(idx, 1)[0];
//     return NextResponse.json({ ok: true, removed });
//   } catch (err: any) {
//     console.error("DELETE /api/resumes error:", err);
//     return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
//   }
// }

// /* optional: support other methods */
// export const runtime = "nodejs";
