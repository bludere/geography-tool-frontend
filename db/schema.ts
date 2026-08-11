import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const emailEvents = pgTable("email_events", {
  id: serial().primaryKey(),
  email: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
