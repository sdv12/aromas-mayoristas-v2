import fs from 'fs';
import path from 'path';
import type { Product } from '@/types/product';
import type { Order } from '@/types/order';
import type { UserRole } from '@/types/auth';

/**
 * Base de datos simulada con archivos JSON
 * Fácil de migrar a PostgreSQL/MongoDB después
 */

const DB_PATH = path.join(process.cwd(), 'src/lib/db/database.json');

export interface DbUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  businessName?: string;
  createdAt: string;
}

interface Database {
  users: DbUser[];
  products: Product[];
  orders: Order[];
}

// Leer base de datos
export function readDB(): Database {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch {
    const initialData: Database = {
      users: [],
      products: [],
      orders: [],
    };
    writeDB(initialData);
    return initialData;
  }
}

// Escribir base de datos
export function writeDB(data: Database): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// Helpers para cada tabla
export const db = {
  users: {
    findAll: (): DbUser[] => readDB().users,
    findById: (id: string): DbUser | undefined => readDB().users.find((u) => u.id === id),
    findByEmail: (email: string): DbUser | undefined => readDB().users.find((u) => u.email === email),
    create: (user: DbUser): DbUser => {
      const data = readDB();
      data.users.push(user);
      writeDB(data);
      return user;
    },
    update: (id: string, updates: Partial<DbUser>): DbUser | null => {
      const data = readDB();
      const index = data.users.findIndex((u) => u.id === id);
      if (index !== -1) {
        data.users[index] = { ...data.users[index], ...updates };
        writeDB(data);
        return data.users[index];
      }
      return null;
    },
    delete: (id: string): void => {
      const data = readDB();
      data.users = data.users.filter((u) => u.id !== id);
      writeDB(data);
    },
  },

  products: {
    findAll: (): Product[] => readDB().products,
    findById: (id: string): Product | undefined => readDB().products.find((p) => p.id === id),
    findByCategory: (category: string): Product[] => readDB().products.filter((p) => p.category === category),
    create: (product: Product): Product => {
      const data = readDB();
      data.products.push(product);
      writeDB(data);
      return product;
    },
    update: (id: string, updates: Partial<Product>): Product | null => {
      const data = readDB();
      const index = data.products.findIndex((p) => p.id === id);
      if (index !== -1) {
        data.products[index] = { ...data.products[index], ...updates };
        writeDB(data);
        return data.products[index];
      }
      return null;
    },
    delete: (id: string): void => {
      const data = readDB();
      data.products = data.products.filter((p) => p.id !== id);
      writeDB(data);
    },
  },

  orders: {
    findAll: (): Order[] => readDB().orders,
    findById: (id: string): Order | undefined => readDB().orders.find((o) => o.id === id),
    findByUserId: (userId: string): Order[] => readDB().orders.filter((o) => o.userId === userId),
    create: (order: Order): Order => {
      const data = readDB();
      data.orders.push(order);
      writeDB(data);
      return order;
    },
    update: (id: string, updates: Partial<Order>): Order | null => {
      const data = readDB();
      const index = data.orders.findIndex((o) => o.id === id);
      if (index !== -1) {
        data.orders[index] = { ...data.orders[index], ...updates };
        writeDB(data);
        return data.orders[index];
      }
      return null;
    },
    delete: (id: string): void => {
      const data = readDB();
      data.orders = data.orders.filter((o) => o.id !== id);
      writeDB(data);
    },
  },
};
