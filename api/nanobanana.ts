// pages/api/nanobanana.ts
import { Buffer } from "buffer";

export const config = { api: { bodyParser: false } };

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end("Method Not Allowed");
  }
  try {
    const upstream = await fetch("https://api.nanobanana.ai/generate", {
      method: "POST",
      body: req as any, // Vercel pass-through stream
    });
    res.status(upstream.status);
    upstream.headers.forEach((v, k) => res.setHeader(k, v));
    const buf = Buffer.from(await (upstream as any).arrayBuffer());
    res.end(buf);
  } catch (e: any) {
    res.status(500).json({ error: e?.message || "proxy failed" });
  }
}