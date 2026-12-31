import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const destinations = pgTable("destinations", {
  code: varchar("code", { length: 2 }).primaryKey(),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  visaType: text("visa_type").notNull(),
  validity: text("validity").notNull(),
  fee: integer("fee").notNull(),
  etaHours: integer("eta_hours").notNull(),
  docs: text("docs").notNull(),
  position: integer("position").notNull(),
});

export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  ref: varchar("ref", { length: 16 }).notNull().unique(),
  passport: varchar("passport", { length: 2 }).notNull(),
  destination: varchar("destination", { length: 2 }).notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  travelers: integer("travelers").notNull().default(1),
  fee: integer("fee").notNull(),
  status: text("status").notNull().default("received"),
  etaAt: timestamp("eta_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
