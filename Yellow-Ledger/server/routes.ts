import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Categories
  app.get(api.categories.list.path, async (req, res) => {
    const categories = await storage.getCategories();
    res.json(categories);
  });

  app.post(api.categories.create.path, async (req, res) => {
    try {
      const input = api.categories.create.input.parse(req.body);
      const category = await storage.createCategory(input);
      res.status(201).json(category);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Transactions
  app.get(api.transactions.list.path, async (req, res) => {
    const transactions = await storage.getTransactions();
    res.json(transactions);
  });

  app.post(api.transactions.create.path, async (req, res) => {
    try {
      // Coerce amount to string/number if needed, schema handles it
      const input = api.transactions.create.input.parse(req.body);
      const transaction = await storage.createTransaction(input);
      res.status(201).json(transaction);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.transactions.delete.path, async (req, res) => {
    await storage.deleteTransaction(Number(req.params.id));
    res.status(204).send();
  });

  app.get(api.transactions.summary.path, async (req, res) => {
    const summary = await storage.getMonthlySummary();
    res.json(summary);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const categories = await storage.getCategories();
  if (categories.length === 0) {
    const defaultCats = [
      { name: "Food", icon: "Utensils", color: "#FF6B6B", type: "expense" as const },
      { name: "Transport", icon: "Bus", color: "#4ECDC4", type: "expense" as const },
      { name: "Shopping", icon: "ShoppingBag", color: "#45B7D1", type: "expense" as const },
      { name: "Salary", icon: "DollarSign", color: "#2ECC71", type: "income" as const },
      { name: "Entertainment", icon: "Film", color: "#9B59B6", type: "expense" as const },
    ];
    
    const createdCats = [];
    for (const c of defaultCats) {
      createdCats.push(await storage.createCategory(c));
    }

    // Add some dummy transactions
    await storage.createTransaction({
      amount: "15.50",
      type: "expense",
      categoryId: createdCats[0].id, // Food
      note: "Lunch",
      date: new Date(),
    });
    await storage.createTransaction({
      amount: "5000.00",
      type: "income",
      categoryId: createdCats[3].id, // Salary
      note: "Monthly Salary",
      date: new Date(),
    });
     await storage.createTransaction({
      amount: "2.50",
      type: "expense",
      categoryId: createdCats[1].id, // Transport
      note: "Bus ticket",
      date: new Date(),
    });
  }
}
