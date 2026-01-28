import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Vocabulary categories for organizing practice sections
 */
export const vocabularyCategories = mysqlTable("vocabulary_categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(), // e.g., "Programming Keywords", "GitHub Vocabulary", "Error Messages"
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  icon: varchar("icon", { length: 50 }), // lucide-react icon name
  order: int("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type VocabularyCategory = typeof vocabularyCategories.$inferSelect;
export type InsertVocabularyCategory = typeof vocabularyCategories.$inferInsert;

/**
 * Vocabulary items for practice
 */
export const vocabularies = mysqlTable("vocabularies", {
  id: int("id").autoincrement().primaryKey(),
  categoryId: int("categoryId").notNull(),
  english: varchar("english", { length: 255 }).notNull(),
  chinese: text("chinese").notNull(),
  pronunciation: varchar("pronunciation", { length: 255 }), // IPA or phonetic representation
  difficulty: mysqlEnum("difficulty", ["beginner", "intermediate", "advanced"]).default("beginner"),
  exampleCode: text("exampleCode"), // optional code example
  exampleUsage: text("exampleUsage"), // optional usage example
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Vocabulary = typeof vocabularies.$inferSelect;
export type InsertVocabulary = typeof vocabularies.$inferInsert;

/**
 * User practice records for tracking learning progress
 */
export const practiceRecords = mysqlTable("practice_records", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  vocabularyId: int("vocabularyId").notNull(),
  categoryId: int("categoryId").notNull(),
  inputText: varchar("inputText", { length: 255 }),
  isCorrect: mysqlEnum("isCorrect", ["correct", "incorrect", "partial"]).notNull(),
  accuracy: decimal("accuracy", { precision: 5, scale: 2 }), // 0-100 percentage
  typingSpeed: decimal("typingSpeed", { precision: 8, scale: 2 }), // WPM (words per minute)
  timeSpent: int("timeSpent"), // milliseconds
  practiceDate: timestamp("practiceDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PracticeRecord = typeof practiceRecords.$inferSelect;
export type InsertPracticeRecord = typeof practiceRecords.$inferInsert;

/**
 * User progress tracking for each category
 */
export const userProgress = mysqlTable("user_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  categoryId: int("categoryId").notNull(),
  totalPracticed: int("totalPracticed").default(0), // total words practiced
  totalCorrect: int("totalCorrect").default(0), // total correct attempts
  averageAccuracy: decimal("averageAccuracy", { precision: 5, scale: 2 }).default("0"),
  averageSpeed: decimal("averageSpeed", { precision: 8, scale: 2 }).default("0"), // average WPM
  lastPracticeDate: timestamp("lastPracticeDate"),
  completedAt: timestamp("completedAt"), // when category is fully completed
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;

/**
 * Weak areas analysis for personalized recommendations
 */
export const weakAreas = mysqlTable("weak_areas", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  vocabularyId: int("vocabularyId").notNull(),
  categoryId: int("categoryId").notNull(),
  incorrectCount: int("incorrectCount").default(0),
  averageAccuracy: decimal("averageAccuracy", { precision: 5, scale: 2 }),
  lastAttemptDate: timestamp("lastAttemptDate"),
  priority: mysqlEnum("priority", ["high", "medium", "low"]).default("medium"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WeakArea = typeof weakAreas.$inferSelect;
export type InsertWeakArea = typeof weakAreas.$inferInsert;