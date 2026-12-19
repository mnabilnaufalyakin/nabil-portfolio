import { contactSchema } from "@/lib/contact-schema";

const maxBytes = 10 * 1024;
const windowMs = 10 * 60 * 1000;
// Best-effort on serverless: each warm instance has its own counters.
const attempts = new Map<string, number[]>();

function limited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter(time => now - time < windowMs);
  if (recent.length >= 5) return true;

  // Bound memory and keep the least recently active IP first.
  attempts.delete(ip);
  if (attempts.size >= 10000) {
    const oldest = attempts.keys().next().value;
    if (oldest) attempts.delete(oldest);
  }
  attempts.set(ip, [...recent, now]);
  return false;
}

function failure(status: number) {
  return Response.json({ ok: false }, { status });
}

export async function POST(request: Request) {
  if (limited(request)) return failure(429);
  const type = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (type !== "application/json") return failure(415);
  if (Number(request.headers.get("content-length")) > maxBytes) return failure(413);
  if (!request.body) return failure(400);

  let input: unknown;
  const reader = request.body.getReader();
  try {
    const buffer = new Uint8Array(maxBytes);
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > maxBytes) {
        void reader.cancel().catch(() => {});
        return failure(413);
      }
      buffer.set(value, length);
      length += value.length;
    }
    const json = new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, length));
    input = JSON.parse(json);
  } catch {
    return failure(400);
  } finally {
    reader.releaseLock();
  }

  const result = contactSchema.safeParse(input);
  if (!result.success) return failure(400);
  const data = result.data;
  if (data.website) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";
  if (!key || !to) return failure(503);

  const name = data.name.replace(/[\r\n]+/g, " ");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Portfolio: ${name}`,
        text: `Nama: ${name}\nEmail: ${data.email}\n\nPesan:\n${data.message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return failure(502);
    return Response.json({ ok: true });
  } catch {
    return failure(502);
  }
}
