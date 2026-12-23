import { z } from "zod";
import type { AptitudeCategoryId, DifficultyLevel, Question } from "@/types";

/**
 * Production-ready OpenAI Integration Contract (Client/Server Boundary)
 * -------------------------------------------------------------------
 * IMPORTANT: Never call OpenAI directly with a secret API key from browser code.
 * In production, point `POST /api/ai/generate-questions` to the Express backend
 * at `backend/src/services/aiQuestionService.ts`, which holds `OPENAI_API_KEY`
 * securely in server environment variables.
 */

export const GeneratedQuestionSchema = z.object({
  question: z.string().min(10),
  options: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1), z.string().min(1)]),
  correctIndex: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  explanation: z.string().min(8),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  categoryName: z.string().min(2),
});

export const GeneratedBatchSchema = z.object({
  questions: z.array(GeneratedQuestionSchema).min(1),
});

export interface OpenAIGenerationRequest {
  categoryId: AptitudeCategoryId | "mixed";
  categoryLabel: string;
  difficulty: DifficultyLevel;
  count: number;
  excludePrompts?: string[];
  model?: string;
  temperature?: number;
  systemPrompt?: string;
}

export function buildQuestionGenerationPrompt(req: OpenAIGenerationRequest): string {
  const avoidList =
    req.excludePrompts && req.excludePrompts.length > 0
      ? `\nAvoid repeating or paraphrasing these existing questions:\n- ${req.excludePrompts.slice(0, 10).join("\n- ")}`
      : "";

  return `Generate exactly ${req.count} unique multiple-choice aptitude questions.
Category: ${req.categoryLabel}
Difficulty: ${req.difficulty}
Requirements:
- Each question must have exactly 4 distinct options.
- Include zero-based correctIndex (0, 1, 2, or 3).
- Verify all arithmetic and reasoning carefully before answering.
- Provide a concise, student-friendly step-by-step explanation.
- Respond ONLY with valid JSON matching: { "questions": [{ "question", "options", "correctIndex", "explanation", "difficulty", "categoryName" }] }.${avoidList}`;
}

export function validateAndDeduplicateQuestions(
  rawPayload: unknown,
  fallbackCategoryId: AptitudeCategoryId
): Question[] {
  const parsed = GeneratedBatchSchema.safeParse(rawPayload);
  if (!parsed.success) {
    throw new Error("AI response failed strict MCQ schema validation.");
  }

  const seen = new Set<string>();
  const validated: Question[] = [];

  for (const item of parsed.data.questions) {
    const key = item.question.trim().toLowerCase();
    if (seen.has(key)) continue;
    const uniqueOptions = new Set(item.options.map((o) => o.trim().toLowerCase()));
    if (uniqueOptions.size < 4) continue;
    seen.add(key);

    validated.push({
      id: `ai-${Date.now()}-${validated.length}`,
      categoryId: fallbackCategoryId,
      categoryName: item.categoryName,
      difficulty: item.difficulty,
      question: item.question.trim(),
      options: item.options,
      correctIndex: item.correctIndex,
      explanation: item.explanation.trim(),
      source: "AI",
      createdAt: new Date().toISOString(),
    });
  }

  return validated;
}

export async function requestQuestionsFromBackendAPI(
  req: OpenAIGenerationRequest
): Promise<Question[] | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    // Demo mode active — caller uses simulated question generation.
    return null;
  }

  try {
    const res = await fetch(`${apiUrl}/api/ai/generate-questions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const fallbackCat =
      req.categoryId === "mixed" ? "quantitative-aptitude" : req.categoryId;
    return validateAndDeduplicateQuestions(data, fallbackCat);
  } catch {
    return null;
  }
}
