import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const packages = pgTable("packages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  version: text("version").notNull(),
  source: text("source", { enum: ["github", "npm", "url"] }).notNull(),
  repo: text("repo").notNull(),
  file: text("file").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Package = typeof packages.$inferSelect;
export type NewPackage = typeof packages.$inferInsert;
