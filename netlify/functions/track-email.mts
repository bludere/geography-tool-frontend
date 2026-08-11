import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { emailEvents } from "../../db/schema.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let email: string | undefined;
  try {
    const body = await req.json();
    email = body?.email;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return Response.json({ error: "A valid email is required" }, { status: 400 });
  }

  await db.insert(emailEvents).values({ email: email.trim().toLowerCase() });

  return Response.json({ ok: true });
};

export const config: Config = {
  path: "/api/track-email",
};
