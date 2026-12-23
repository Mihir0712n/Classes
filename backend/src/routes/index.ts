import { Router } from "express";
import {
  adminLogin,
  createCourse,
  createEnquiry,
  createQuestion,
  generateQuestionsController,
  getDashboardStats,
  listCourses,
  listQuestions,
} from "../controllers";
import { requireAdminAuth } from "../middleware/auth";

export const apiRouter = Router();

// Public endpoints
apiRouter.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "mihir-academy-backend" });
});
apiRouter.get("/courses", listCourses);
apiRouter.post("/enquiries", createEnquiry);
apiRouter.post("/ai/generate-questions", generateQuestionsController);

// Admin authentication
apiRouter.post("/admin/login", adminLogin);

// Protected admin endpoints
apiRouter.get("/admin/dashboard", requireAdminAuth, getDashboardStats);
apiRouter.post("/courses", requireAdminAuth, createCourse);
apiRouter.get("/questions", requireAdminAuth, listQuestions);
apiRouter.post("/questions", requireAdminAuth, createQuestion);
