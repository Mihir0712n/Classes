import { z } from "zod";

export const GenerateQuestionsSchema = z.object({
  categoryLabel: z.string().min(2),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  count: z.number().int().min(1).max(30),
  excludePrompts: z.array(z.string()).optional(),
  model: z.string().optional(),
  temperature: z.number().min(0).max(1).optional(),
  systemPrompt: z.string().optional(),
});

export const CreateCourseSchema = z.object({
  slug: z.string().min(2),
  title: z.string().min(3),
  categoryLabel: z.string().min(2),
  shortDescription: z.string().min(10),
  fullDescription: z.string().min(10),
  duration: z.string().min(2),
  eligibility: z.string().min(2),
  fees: z.string().min(1),
  mode: z.enum(["Offline", "Online", "Hybrid"]).default("Hybrid"),
  active: z.boolean().default(true),
  highlights: z.array(z.string()).default([]),
});

export const CreateQuestionSchema = z.object({
  categoryId: z.string().min(1),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
  prompt: z.string().min(10),
  options: z.array(z.string().min(1)).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string().min(5),
});

export const CreateEnquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  courseInterest: z.string().min(1),
  message: z.string().min(5),
  source: z.string().default("Contact Form"),
  attemptId: z.string().optional(),
});
