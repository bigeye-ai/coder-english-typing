import { z } from 'zod';
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from './db';
import { generatePersonalizedSuggestions, analyzeWeakAreas } from './llm-suggestions';

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  vocabulary: router({
    getCategories: publicProcedure.query(async () => {
      return db.getVocabularyCategories();
    }),
    getByCategory: publicProcedure
      .input(z.object({ categoryId: z.number() }))
      .query(async ({ input }) => {
        return db.getVocabulariesByCategory(input.categoryId);
      }),
  }),

  practice: router({
    recordPractice: protectedProcedure
      .input(z.object({
        vocabularyId: z.number(),
        categoryId: z.number(),
        inputText: z.string(),
        isCorrect: z.enum(['correct', 'incorrect', 'partial']),
        accuracy: z.number().min(0).max(100),
        typingSpeed: z.number().min(0),
        timeSpent: z.number().min(0),
      }))
      .mutation(async ({ ctx, input }) => {
        return db.createPracticeRecord({
          userId: ctx.user.id,
          vocabularyId: input.vocabularyId,
          categoryId: input.categoryId,
          inputText: input.inputText,
          isCorrect: input.isCorrect,
          accuracy: input.accuracy.toString(),
          typingSpeed: input.typingSpeed.toString(),
          timeSpent: input.timeSpent,
        });
      }),
    getUserProgress: protectedProcedure
      .input(z.object({ categoryId: z.number() }))
      .query(async ({ ctx, input }) => {
        return db.getUserProgress(ctx.user.id, input.categoryId);
      }),
    updateProgress: protectedProcedure
      .input(z.object({
        categoryId: z.number(),
        totalPracticed: z.number().optional(),
        totalCorrect: z.number().optional(),
        averageAccuracy: z.number().optional(),
        averageSpeed: z.number().optional(),
        lastPracticeDate: z.date().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return db.updateUserProgress(ctx.user.id, input.categoryId, {
          totalPracticed: input.totalPracticed,
          totalCorrect: input.totalCorrect,
          averageAccuracy: input.averageAccuracy?.toString(),
          averageSpeed: input.averageSpeed?.toString(),
          lastPracticeDate: input.lastPracticeDate,
        });
      }),
    getWeakAreas: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserWeakAreas(ctx.user.id);
    }),
    getPersonalizedSuggestions: protectedProcedure.query(async ({ ctx }) => {
      const suggestions = await generatePersonalizedSuggestions(ctx.user.id);
      return { suggestions };
    }),
    analyzeWeakAreas: protectedProcedure.query(async ({ ctx }) => {
      return analyzeWeakAreas(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
