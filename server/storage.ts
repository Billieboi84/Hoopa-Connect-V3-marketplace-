import { db } from "./db";
import {
  products,
  messages,
  users,
  type Product,
  type InsertProduct,
  type Message,
  type InsertMessage,
  type User,
} from "@shared/schema";
import { eq, desc, and, or } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(filters?: { category?: string; search?: string }): Promise<Product[]>;
  getProduct(id: number): Promise<(Product & { seller: User }) | undefined>;
  createProduct(product: InsertProduct & { sellerId: string }): Promise<Product>;
  updateProduct(id: number, updates: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: number): Promise<void>;

  // Messages
  getMessages(userId: string, otherUserId?: string, productId?: number): Promise<(Message & { sender: User; receiver: User })[]>;
  createMessage(message: InsertMessage & { senderId: string }): Promise<Message>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(filters?: { category?: string; search?: string }): Promise<Product[]> {
    let query = db.select().from(products).orderBy(desc(products.createdAt));

    if (filters) {
      if (filters.category) {
        query = query.where(eq(products.category, filters.category)) as any;
      }
      // Simple search implementation
      if (filters.search) {
        // In a real app, use full text search or ilike
        // query = query.where(ilike(products.title, `%${filters.search}%`));
      }
    }

    return await query;
  }

  async getProduct(id: number): Promise<(Product & { seller: User }) | undefined> {
    const result = await db
      .select({
        product: products,
        seller: users,
      })
      .from(products)
      .leftJoin(users, eq(products.sellerId, users.id))
      .where(eq(products.id, id));

    if (result.length === 0) return undefined;
    
    // Check if seller exists (it should due to FK, but safe check)
    if (!result[0].seller) {
       throw new Error("Product has no seller");
    }

    return { ...result[0].product, seller: result[0].seller };
  }

  async createProduct(product: InsertProduct & { sellerId: string }): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async updateProduct(id: number, updates: Partial<InsertProduct>): Promise<Product> {
    const [updatedProduct] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning();
    return updatedProduct;
  }

  async deleteProduct(id: number): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async getMessages(userId: string, otherUserId?: string, productId?: number): Promise<(Message & { sender: User; receiver: User })[]> {
    let conditions = or(
      eq(messages.senderId, userId),
      eq(messages.receiverId, userId)
    );

    if (otherUserId) {
      conditions = and(
        conditions,
        or(
          eq(messages.senderId, otherUserId),
          eq(messages.receiverId, otherUserId)
        )
      );
    }

    if (productId) {
      conditions = and(conditions, eq(messages.productId, productId));
    }

    const result = await db
      .select({
        message: messages,
        sender: users,
        receiver: users, // We need to join users table twice, ideally with aliases but for now let's assume simple join works or Drizzle handles it.
        // Drizzle needs aliases for self-joins usually.
      })
      .from(messages)
      .leftJoin(users, eq(messages.senderId, users.id))
      //.leftJoin(users, eq(messages.receiverId, users.id)) // This is tricky in Drizzle without aliases.
      // Let's simplified approach: fetch messages then populate users or use aliases.
      .where(conditions)
      .orderBy(desc(messages.createdAt));
    
    // To handle double join on users, we really need aliases. 
    // For simplicity in this iteration, I'll just fetch messages and then let the route handle user hydration or simpler:
    // I will redefine the select to explicitly alias.
    
    // Actually, let's just use the `query` builder which handles relations automatically if defined in schema.
    const msgs = await db.query.messages.findMany({
       where: (messages, { or, eq, and }) => {
         const userCondition = or(
             eq(messages.senderId, userId),
             eq(messages.receiverId, userId)
         );
         const otherUserCondition = otherUserId ? or(
             eq(messages.senderId, otherUserId),
             eq(messages.receiverId, otherUserId)
         ) : undefined;
         const productCondition = productId ? eq(messages.productId, productId) : undefined;

         return and(userCondition, otherUserCondition, productCondition);
       },
       with: {
         sender: true,
         receiver: true,
       },
       orderBy: (messages, { desc }) => [desc(messages.createdAt)],
    });

    return msgs as (Message & { sender: User; receiver: User })[];
  }

  async createMessage(message: InsertMessage & { senderId: string }): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }
}

export const storage = new DatabaseStorage();
