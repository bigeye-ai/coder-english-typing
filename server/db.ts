import { and, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  vocabularyCategories,
  vocabularies,
  practiceRecords,
  userProgress,
  weakAreas,
  type InsertPracticeRecord,
  type InsertUserProgress,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Vocabulary queries
export async function getVocabularyCategories() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(vocabularyCategories).orderBy(vocabularyCategories.order);
}

export async function getVocabulariesByCategory(categoryId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(vocabularies).where(eq(vocabularies.categoryId, categoryId));
}

// Practice record queries
export async function createPracticeRecord(record: InsertPracticeRecord) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(practiceRecords).values(record);
}

export async function getUserPracticeRecords(userId: number, categoryId?: number) {
  const db = await getDb();
  if (!db) return [];
  let query = db.select().from(practiceRecords).where(eq(practiceRecords.userId, userId)) as any;
  if (categoryId) {
    query = query.where(eq(practiceRecords.categoryId, categoryId));
  }
  return query;
}

// User progress queries
export async function getUserProgress(userId: number, categoryId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(userProgress)
    .where(and(eq(userProgress.userId, userId), eq(userProgress.categoryId, categoryId)))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateUserProgress(userId: number, categoryId: number, data: Partial<InsertUserProgress>) {
  const db = await getDb();
  if (!db) return null;
  const existing = await getUserProgress(userId, categoryId);
  if (existing) {
    return db.update(userProgress)
      .set(data)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.categoryId, categoryId)));
  } else {
    return db.insert(userProgress).values({
      userId,
      categoryId,
      ...data,
    });
  }
}

// Weak areas queries
export async function getUserWeakAreas(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(weakAreas)
    .where(eq(weakAreas.userId, userId))
    .orderBy(weakAreas.priority);
}
