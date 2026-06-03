import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const demandsTable = pgTable("demands", {
  id: serial("id").primaryKey(),
  crop: text("crop").notNull(),
  quantity: integer("quantity").notNull(),
  deliveryWindow: integer("delivery_window").notNull(),
  region: text("region").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDemandSchema = createInsertSchema(demandsTable).omit({
  id: true,
  createdAt: true,
});

export type InsertDemand = z.infer<typeof insertDemandSchema>;
export type Demand = typeof demandsTable.$inferSelect;
