// lib/api/verifyCgpa.ts
export async function verifyCgpaApi({ usn, name, cgpa, resumeId }: { usn: string; name: string; cgpa: string | number; resumeId?: string }) {
  const res = await fetch("/api/verify-cgpa", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usn, name, cgpa, resumeId }),
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, ok: res.ok, body: json };
}
