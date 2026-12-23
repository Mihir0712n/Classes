import type { NextFunction, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma";
import { env } from "../config/env";
import { generateAptitudeQuestions } from "../services/aiQuestionService";
import {
  CreateCourseSchema,
  CreateEnquirySchema,
  CreateQuestionSchema,
  GenerateQuestionsSchema,
} from "../validators/schemas";

export async function listCourses(_req: Request, res: Response, next: NextFunction) {
  try {
    const courses = await prisma.course.findMany({ orderBy: { createdAt: "desc" } });
    res.json(courses);
  } catch (err) {
    next(err);
  }
}

export async function createCourse(req: Request, res: Response, next: NextFunction) {
  try {
    const data = CreateCourseSchema.parse(req.body);
    const created = await prisma.course.create({ data });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function listQuestions(_req: Request, res: Response, next: NextFunction) {
  try {
    const questions = await prisma.question.findMany({
      include: { options: { orderBy: { sortOrder: "asc" } }, category: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(questions);
  } catch (err) {
    next(err);
  }
}

export async function createQuestion(req: Request, res: Response, next: NextFunction) {
  try {
    const data = CreateQuestionSchema.parse(req.body);
    const created = await prisma.question.create({
      data: {
        categoryId: data.categoryId,
        difficulty: data.difficulty,
        prompt: data.prompt,
        explanation: data.explanation,
        options: {
          create: data.options.map((text, idx) => ({
            optionText: text,
            sortOrder: idx,
            isCorrect: idx === data.correctIndex,
          })),
        },
      },
      include: { options: true },
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function createEnquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const data = CreateEnquirySchema.parse(req.body);
    const created = await prisma.enquiry.create({ data });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function generateQuestionsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const input = GenerateQuestionsSchema.parse(req.body);
    const result = await generateAptitudeQuestions(input);

    await prisma.aIGenerationLog.create({
      data: {
        categoryLabel: input.categoryLabel,
        difficulty: input.difficulty.toUpperCase() as "EASY" | "MEDIUM" | "HARD",
        mode: "AI",
        requestedCount: input.count,
        generatedCount: result.questions.length,
        model: result.model,
        latencyMs: result.latencyMs,
        status: "SUCCESS",
      },
    });

    res.json({ questions: result.questions });
  } catch (err) {
    next(err);
  }
}

export async function adminLogin(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ error: "Email and password required" });
      return;
    }

    const admin = await prisma.admin.findUnique({ where: { email } });
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email, role: admin.role },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] }
    );

    res.json({
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function getDashboardStats(_req: Request, res: Response, next: NextFunction) {
  try {
    const [attempts, enquiries, courses, avgAgg] = await Promise.all([
      prisma.testAttempt.count(),
      prisma.enquiry.count(),
      prisma.course.count({ where: { active: true } }),
      prisma.testAttempt.aggregate({ _avg: { percentage: true } }),
    ]);

    res.json({
      totalAttempts: attempts,
      totalEnquiries: enquiries,
      activeCourses: courses,
      averageScore: Math.round(avgAgg._avg.percentage ?? 0),
    });
  } catch (err) {
    next(err);
  }
}
