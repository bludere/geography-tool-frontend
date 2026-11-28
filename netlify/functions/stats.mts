import type { Config } from "@netlify/functions";
import { sql } from "drizzle-orm";
import { db } from "../../db/index.js";
import { emailEvents } from "../../db/schema.js";

export default async (req: Request) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  const [row] = await db
    .select({
      totalUses: sql<number>`count(*)`,
      totalUsers: sql<number>`count(distinct ${emailEvents.email})`,
    })
    .from(emailEvents);

  return Response.json({
    totalUsers: Number(row?.totalUsers ?? 0),
    totalUses: Number(row?.totalUses ?? 0),
  });
};

export const config: Config = {
  path: "/api/stats",
};
