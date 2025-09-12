import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const presentations = pgTable("presentations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  originalHtml: text("original_html").notNull(),
  optimizedHtml: text("optimized_html"),
  metadata: json("metadata"), // stores responsive breakpoints, fonts, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const slides = pgTable("slides", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  presentationId: varchar("presentation_id").notNull(),
  slideIndex: text("slide_index").notNull(),
  content: text("content").notNull(),
  mobileOptimized: text("mobile_optimized"),
  tabletOptimized: text("tablet_optimized"),
  desktopOptimized: text("desktop_optimized"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPresentationSchema = createInsertSchema(presentations).pick({
  name: true,
  originalHtml: true,
  optimizedHtml: true,
  metadata: true,
});

export const insertSlideSchema = createInsertSchema(slides).pick({
  presentationId: true,
  slideIndex: true,
  content: true,
  mobileOptimized: true,
  tabletOptimized: true,
  desktopOptimized: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Presentation = typeof presentations.$inferSelect;
export type InsertPresentation = z.infer<typeof insertPresentationSchema>;
export type Slide = typeof slides.$inferSelect;
export type InsertSlide = z.infer<typeof insertSlideSchema>;

// Frontend-only types for responsive editing
export type DeviceBreakpoint = 'mobile' | 'tablet' | 'desktop';
export type ExportFormat = 'pdf' | 'pptx' | 'html';

export interface ResponsiveAdjustment {
  elementId: string;
  property: string;
  mobileValue?: string;
  tabletValue?: string;
  desktopValue?: string;
}
