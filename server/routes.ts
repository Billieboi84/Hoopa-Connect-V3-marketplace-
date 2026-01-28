import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // Products Routes
  app.get(api.products.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const search = req.query.search as string | undefined;
    const products = await storage.getProducts({ category, search });
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const id = Number(req.params.id);
    const product = await storage.getProduct(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  app.post(api.products.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.products.create.input.parse(req.body);
      const product = await storage.createProduct({
        ...input,
        sellerId: req.user.claims.sub,
      });
      res.status(201).json(product);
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

  app.put(api.products.update.path, isAuthenticated, async (req: any, res) => {
    const id = Number(req.params.id);
    const product = await storage.getProduct(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    
    if (product.sellerId !== req.user.claims.sub) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    try {
      const input = api.products.update.input.parse(req.body);
      const updated = await storage.updateProduct(id, input);
      res.json(updated);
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

  app.delete(api.products.delete.path, isAuthenticated, async (req: any, res) => {
    const id = Number(req.params.id);
    const product = await storage.getProduct(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.sellerId !== req.user.claims.sub) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await storage.deleteProduct(id);
    res.status(204).send();
  });

  // Messages Routes
  app.get(api.messages.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const productId = req.query.productId ? Number(req.query.productId) : undefined;
    const otherUserId = req.query.otherUserId as string | undefined;

    const messages = await storage.getMessages(userId, otherUserId, productId);
    res.json(messages);
  });

  app.post(api.messages.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage({
        ...input,
        senderId: req.user.claims.sub,
      });
      res.status(201).json(message);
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

  // Seeding endpoint (for demo purposes)
  app.post("/api/seed", async (req, res) => {
    // Check if products exist
    const existing = await storage.getProducts();
    if (existing.length > 0) {
      return res.json({ message: "Database already seeded" });
    }

    // Since we need valid user IDs for sellers, we can't easily seed realistic data 
    // without creating users first. 
    // In a real scenario, we'd check for a test user or create one.
    // For now, let's just skip automatic seeding if no users exist, 
    // or assume the first logged in user can trigger this.
    
    // Actually, I can use the authStorage to create a dummy user if needed, 
    // but auth uses external IDs.
    
    res.json({ message: "Please log in and create products manually to populate the marketplace." });
  });

  return httpServer;
}
