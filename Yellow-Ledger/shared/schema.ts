import { pgTable, text, serial, integer, boolean, timestamp, numeric } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  icon: text("icon").notNull(), // Lucide icon name
  color: text("color").notNull().default("#000000"),
  type: text("type", { enum: ["income", "expense"] }).notNull().default("expense"),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  amount: numeric("amount").notNull(), // Store as string to preserve precision, handle conversion in app
  date: timestamp("date").notNull().defaultNow(),
  categoryId: integer("category_id").references(() => categories.id).notNull(),
  note: text("note"),
  type: text("type", { enum: ["income", "expense"] }).notNull(),
});

// === RELATIONS ===

export const transactionsRelations = relations(transactions, ({ one }) => ({
  category: one(categories, {
    fields: [transactions.categoryId],
    references: [categories.id],
  }),
}));

// === BASE SCHEMAS ===

export const insertCategorySchema = createInsertSchema(categories).omit({ id: true });
export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true });

// === EXPLICIT API CONTRACT TYPES ===

export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

// Request types
export type CreateCategoryRequest = InsertCategory;
export type CreateTransactionRequest = InsertTransaction;

// Response types
export type CategoryResponse = Category;
export type TransactionResponse = Transaction & { category?: Category };
export type TransactionsListResponse = TransactionResponse[];

export type MonthlySummaryResponse = {
  income: number;
  expense: number;
  balance: number;
};
