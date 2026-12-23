import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config/env";

const GeneratedMCQSchema = z.object({
  question: z.string().min(10),
  options: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1), z.string().min(1)]),
  correctIndex: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  explanation: z.string().min(8),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  categoryName: z.string().min(2),
});

const ResponseSchema = z.object({
  questions: z.array(GeneratedMCQSchema).min(1),
});

export async function generateAptitudeQuestions(input: {
  categoryLabel: string;
  difficulty: "Easy" | "Medium" | "Hard";
  count: number;
  excludePrompts?: string[];
  model?: string;
  temperature?: number;
  systemPrompt?: string;
}) {
  if (!env.openaiApiKey) {
    throw new Error(
      "OPENAI_API_KEY is not configured in backend/.env. Use frontend demo mode or supply a server API key."
    );
  }

  const client = new OpenAI({ apiKey: env.openaiApiKey });

  const systemPrompt =
    input.systemPrompt ||
    "You are a senior aptitude exam author. Generate unique, verified multiple-choice questions and return strictly valid JSON.";

  const avoidClause =
    input.excludePrompts && input.excludePrompts.length > 0
      ? `\nDo NOT duplicate any of these questions:\n- ${input.excludePrompts.join("\n- ")}`
      : "";

  const userPrompt = `Create exactly ${input.count} unique MCQs for category "${input.categoryLabel}" at "${input.difficulty}" difficulty.
Format strictly as JSON:
{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctIndex": 0,
      "explanation": "string",
      "difficulty": "${input.difficulty}",
      "categoryName": "${input.categoryLabel}"
    }
  ]
}${avoidClause}`;

  const startedAt = Date.now();
  const completion = await client.chat.completions.create({
    model: input.model || env.openaiModel,
    temperature: input.temperature ?? 0.4,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const content = completion.choices[0]?.message?.content || "{}";
  const parsed = ResponseSchema.parse(JSON.parse(content));

  // Deduplicate and verify 4 unique options per MCQ
  const seen = new Set<string>();
  const clean = parsed.questions.filter((q) => {
    const key = q.question.trim().toLowerCase();
    const optSet = new Set(q.options.map((o) => o.trim().toLowerCase()));
    if (seen.has(key) || optSet.size < 4) return false;
    seen.add(key);
    return true;
  });

  return {
    questions: clean,
    latencyMs: Date.now() - startedAt,
    model: input.model || env.openaiModel,
  };
}
