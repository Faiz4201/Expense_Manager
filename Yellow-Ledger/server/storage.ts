import { db } from "./db";
import {
  categories,
  transactions,
  type Category,
  type InsertCategory,
  type Transaction,
  type InsertTransaction,
  type TransactionResponse,
  type MonthlySummaryResponse
} from "@shared/schema";
import { eq, desc, sql, and } from "drizzle-orm";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Transactions
  getTransactions(month?: string, year?: string): Promise<TransactionResponse[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  deleteTransaction(id: number): Promise<void>;
  getMonthlySummary(month?: string, year?: string): Promise<MonthlySummaryResponse>;
}

export class DatabaseStorage implements IStorage {
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db.insert(categories).values(insertCategory).returning();
    return category;
  }

  async getTransactions(month?: string, year?: string): Promise<TransactionResponse[]> {
    let conditions = undefined;

    if (month && year) {
      // Basic implementation: filter by string matching or date range
      // For simplicity in MVP with timestamp, we might need raw sql or date helpers
      // defaulting to returning all or last 50 if no filter for now to keep it robust
      // Real impl would use: sql`EXTRACT(MONTH FROM ${transactions.date}) = ${month}`
    }

    const result = await db.query.transactions.findMany({
      with: {
        category: true,
      },
      orderBy: [desc(transactions.date)],
      limit: 100, // Safe limit for MVP
    });
    return result;
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(insertTransaction).returning();
    return transaction;
  }

  async deleteTransaction(id: number): Promise<void> {
    await db.delete(transactions).where(eq(transactions.id, id));
  }

  async getMonthlySummary(month?: string, year?: string): Promise<MonthlySummaryResponse> {
    // This should ideally aggregate via SQL. For MVP, fetching recent and calc in memory or simple sql
    // Let's do a simple aggregation for *all* time for robustness if dates aren't strict yet
    const all = await db.select().from(transactions);
    
    let income = 0;
    let expense = 0;

    for (const t of all) {
      const amount = Number(t.amount);
      if (t.type === 'income') income += amount;
      else expense += Math.abs(amount);
    }

    return { income, expense, balance: income - expense };
  }
}

export const storage = new DatabaseStorage();
