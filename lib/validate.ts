import { z } from 'zod';

// Enums
export const contentTypeEnum = z.enum(['trick', 'lesson', 'clip']);
export type ContentType = z.infer<typeof contentTypeEnum>;

export const boardStyleEnum = z.enum(['street', 'park', 'vert']);
export type BoardStyle = z.infer<typeof boardStyleEnum>;

// Arrays for UI
export const contentTypeOptions: readonly string[] = contentTypeEnum.options;
export const boardStyleOptions: readonly string[] = boardStyleEnum.options;

// Existing schema (example)
export const trickSchema = z.object({
  title: z.string().min(2),
  stance: z.enum(['regular','goofy','switch','nollie','fakie']),
  difficulty: z.enum(['beginner','intermediate','advanced','pro']),
  tags: z.array(z.string()).max(8).default([]),
  videoUrl: z.string().url(),
  coverImage: z.string().url().optional(),
  lesson: z.array(z.object({ step: z.number().int().min(1), text: z.string().min(3) })).min(1),
  authorAddress: z.string().optional(),
  // optional usage:
  contentType: contentTypeEnum.optional(),
  boardStyle: boardStyleEnum.optional(),
});