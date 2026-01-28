import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { appRouter } from './routers';
import type { TrpcContext } from './_core/context';

// Mock user context
const mockUser = {
  id: 1,
  openId: 'test-user',
  email: 'test@example.com',
  name: 'Test User',
  loginMethod: 'test',
  role: 'user' as const,
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
};

const mockContext: TrpcContext = {
  user: mockUser,
  req: {
    protocol: 'https',
    headers: {},
  } as TrpcContext['req'],
  res: {
    clearCookie: () => {},
  } as TrpcContext['res'],
};

const publicContext: TrpcContext = {
  user: null,
  req: {
    protocol: 'https',
    headers: {},
  } as TrpcContext['req'],
  res: {
    clearCookie: () => {},
  } as TrpcContext['res'],
};

describe('Vocabulary Router', () => {
  const caller = appRouter.createCaller(publicContext);

  it('should get vocabulary categories', async () => {
    const categories = await caller.vocabulary.getCategories();
    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length).toBeGreaterThan(0);
    expect(categories[0]).toHaveProperty('name');
    expect(categories[0]).toHaveProperty('slug');
  });

  it('should get vocabularies by category', async () => {
    const categories = await caller.vocabulary.getCategories();
    if (categories.length > 0) {
      const categoryId = categories[0].id;
      const vocabularies = await caller.vocabulary.getByCategory({ categoryId });
      expect(Array.isArray(vocabularies)).toBe(true);
      if (vocabularies.length > 0) {
        expect(vocabularies[0]).toHaveProperty('english');
        expect(vocabularies[0]).toHaveProperty('chinese');
      }
    }
  });
});

describe('Practice Router', () => {
  const caller = appRouter.createCaller(mockContext);

  it('should record practice attempt', async () => {
    const result = await caller.practice.recordPractice({
      vocabularyId: 1,
      categoryId: 1,
      inputText: 'variable',
      isCorrect: 'correct',
      accuracy: 100,
      typingSpeed: 60,
      timeSpent: 2000,
    });

    expect(result).toBeDefined();
  });

  it('should get user progress for a category', async () => {
    const progress = await caller.practice.getUserProgress({ categoryId: 1 });
    // Progress might be null if no data exists, which is fine
    if (progress) {
      expect(progress).toHaveProperty('userId');
      expect(progress).toHaveProperty('categoryId');
      expect(progress).toHaveProperty('totalPracticed');
    }
  });

  it('should update user progress', async () => {
    const result = await caller.practice.updateProgress({
      categoryId: 1,
      totalPracticed: 5,
      totalCorrect: 4,
      averageAccuracy: 80,
      averageSpeed: 55,
    });

    expect(result).toBeDefined();
  });

  it('should get weak areas', async () => {
    const weakAreas = await caller.practice.getWeakAreas();
    expect(Array.isArray(weakAreas)).toBe(true);
    // Weak areas might be empty initially
  });

  it('should get personalized suggestions', async () => {
    const result = await caller.practice.getPersonalizedSuggestions();
    expect(result).toHaveProperty('suggestions');
    expect(typeof result.suggestions).toBe('string');
  });

  it('should analyze weak areas', async () => {
    const analysis = await caller.practice.analyzeWeakAreas();
    expect(analysis).toHaveProperty('summary');
    expect(analysis).toHaveProperty('recommendations');
    expect(analysis).toHaveProperty('focusAreas');
    expect(Array.isArray(analysis.recommendations)).toBe(true);
    expect(Array.isArray(analysis.focusAreas)).toBe(true);
  });
});

describe('Auth Router', () => {
  it('should get current user', async () => {
    const caller = appRouter.createCaller(mockContext);
    const user = await caller.auth.me();
    expect(user).toEqual(mockUser);
  });

  it('should return null for unauthenticated user', async () => {
    const caller = appRouter.createCaller(publicContext);
    const user = await caller.auth.me();
    expect(user).toBeNull();
  });

  it('should logout user', async () => {
    const mockRes = {
      clearCookie: (name: string, options: any) => {
        expect(name).toBe('app_session_id');
        expect(options).toHaveProperty('maxAge');
        expect(options.maxAge).toBe(-1);
      },
    };

    const context: TrpcContext = {
      user: mockUser,
      req: {
        protocol: 'https',
        headers: {},
      } as TrpcContext['req'],
      res: mockRes as TrpcContext['res'],
    };

    const caller = appRouter.createCaller(context);
    const result = await caller.auth.logout();
    expect(result).toEqual({ success: true });
  });
});
