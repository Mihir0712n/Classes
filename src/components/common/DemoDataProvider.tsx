"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type {
  AIGenerationLog,
  AIConfigSettings,
  Achievement,
  AdminProfile,
  AptitudeCategoryId,
  CategoryItem,
  Course,
  DemoStoreState,
  Enquiry,
  EnquiryStatus,
  Question,
  TestAdminSettings,
  TestAttempt,
  Testimonial,
  WebsiteContent,
} from "@/types";
import {
  SEED_ACHIEVEMENTS,
  SEED_ADMIN_PROFILE,
  SEED_AI_CONFIG,
  SEED_AI_LOGS,
  SEED_CATEGORIES,
  SEED_COURSES,
  SEED_ENQUIRIES,
  SEED_TESTIMONIALS,
  SEED_TEST_SETTINGS,
  SEED_WEBSITE,
} from "@/services/mock/seedData";
import { SEED_QUESTIONS } from "@/services/mock/questionBank";
import { SEED_ATTEMPTS } from "@/services/mock/seededAttempts";

const STORAGE_KEY = "mihir_academy_demo_store_v1";
const AUTH_KEY = "mihir_academy_admin_demo_auth";

function getInitialState(): DemoStoreState {
  return {
    courses: SEED_COURSES,
    categories: SEED_CATEGORIES,
    questions: SEED_QUESTIONS,
    attempts: SEED_ATTEMPTS,
    enquiries: SEED_ENQUIRIES,
    testimonials: SEED_TESTIMONIALS,
    achievements: SEED_ACHIEVEMENTS,
    aiConfig: SEED_AI_CONFIG,
    testSettings: SEED_TEST_SETTINGS,
    aiLogs: SEED_AI_LOGS,
    website: SEED_WEBSITE,
    adminProfile: SEED_ADMIN_PROFILE,
  };
}

interface DemoDataContextValue {
  state: DemoStoreState;
  hydrated: boolean;
  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => { ok: boolean; error?: string };
  logoutAdmin: () => void;
  // Courses
  addCourse: (course: Omit<Course, "id">) => Course;
  updateCourse: (id: string, patch: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  // Categories
  toggleCategory: (id: AptitudeCategoryId) => void;
  // Questions
  addQuestion: (question: Omit<Question, "id" | "createdAt">) => Question;
  updateQuestion: (id: string, patch: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  // Attempts
  addAttempt: (attempt: TestAttempt) => void;
  updateAttemptStudentInfo: (
    attemptId: string,
    info: { name: string; email: string; phone: string }
  ) => void;
  deleteAttempt: (id: string) => void;
  // Enquiries
  addEnquiry: (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ) => Enquiry;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  deleteEnquiry: (id: string) => void;
  // Testimonials & Achievements
  addTestimonial: (item: Omit<Testimonial, "id">) => void;
  deleteTestimonial: (id: string) => void;
  addAchievement: (item: Omit<Achievement, "id">) => void;
  deleteAchievement: (id: string) => void;
  // Config
  updateAIConfig: (patch: Partial<AIConfigSettings>) => void;
  addAILog: (log: AIGenerationLog) => void;
  updateTestSettings: (patch: Partial<TestAdminSettings>) => void;
  updateWebsiteContent: (patch: Partial<WebsiteContent>) => void;
  updateAdminProfile: (patch: Partial<AdminProfile>) => void;
  // Reset
  resetDemoData: () => void;
}

const DemoDataContext = createContext<DemoDataContextValue | null>(null);

export function DemoDataProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoStoreState>(getInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<DemoStoreState>;
        const defaults = getInitialState();
        setState({
          ...defaults,
          ...parsed,
          website: { ...defaults.website, ...(parsed.website ?? {}) },
          aiConfig: { ...defaults.aiConfig, ...(parsed.aiConfig ?? {}) },
          testSettings: { ...defaults.testSettings, ...(parsed.testSettings ?? {}) },
          adminProfile: { ...defaults.adminProfile, ...(parsed.adminProfile ?? {}) },
        });
      }
      const auth = window.localStorage.getItem(AUTH_KEY);
      if (auth === "true") {
        setIsAdminAuthenticated(true);
      }
    } catch {
      // Fallback silently to seed data if storage is unavailable or corrupted
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const loginAdmin = useCallback((email: string, password: string) => {
    if (email.trim().toLowerCase() === "admin@demo.com" && password === "Admin@123") {
      setIsAdminAuthenticated(true);
      try {
        window.localStorage.setItem(AUTH_KEY, "true");
      } catch {
        // Ignore
      }
      setState((prev) => ({
        ...prev,
        adminProfile: { ...prev.adminProfile, lastLogin: new Date().toISOString() },
      }));
      return { ok: true };
    }
    return {
      ok: false,
      error: "Invalid demo credentials. Use admin@demo.com / Admin@123",
    };
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    try {
      window.localStorage.removeItem(AUTH_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const addCourse = useCallback((course: Omit<Course, "id">) => {
    const newCourse: Course = { ...course, id: `course-${Date.now()}` };
    setState((prev) => ({ ...prev, courses: [newCourse, ...prev.courses] }));
    return newCourse;
  }, []);

  const updateCourse = useCallback((id: string, patch: Partial<Course>) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  }, []);

  const deleteCourse = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== id),
    }));
  }, []);

  const toggleCategory = useCallback((id: AptitudeCategoryId) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.map((c: CategoryItem) =>
        c.id === id ? { ...c, enabled: !c.enabled } : c
      ),
    }));
  }, []);

  const addQuestion = useCallback((question: Omit<Question, "id" | "createdAt">) => {
    const newQ: Question = {
      ...question,
      id: `q-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, questions: [newQ, ...prev.questions] }));
    return newQ;
  }, []);

  const updateQuestion = useCallback((id: string, patch: Partial<Question>) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)),
    }));
  }, []);

  const deleteQuestion = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.filter((q) => q.id !== id),
    }));
  }, []);

  const addAttempt = useCallback((attempt: TestAttempt) => {
    setState((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts],
    }));
  }, []);

  const updateAttemptStudentInfo = useCallback(
    (attemptId: string, info: { name: string; email: string; phone: string }) => {
      setState((prev) => ({
        ...prev,
        attempts: prev.attempts.map((a) =>
          a.id === attemptId
            ? {
                ...a,
                studentName: info.name,
                studentEmail: info.email,
                studentPhone: info.phone,
              }
            : a
        ),
      }));
    },
    []
  );

  const deleteAttempt = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      attempts: prev.attempts.filter((a) => a.id !== id),
    }));
  }, []);

  const addEnquiry = useCallback(
    (enquiry: Omit<Enquiry, "id" | "status" | "createdAt">) => {
      const created: Enquiry = {
        ...enquiry,
        id: `enq-${Date.now()}`,
        status: "New",
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, enquiries: [created, ...prev.enquiries] }));
      return created;
    },
    []
  );

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
  }, []);

  const deleteEnquiry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
    }));
  }, []);

  const addTestimonial = useCallback((item: Omit<Testimonial, "id">) => {
    setState((prev) => ({
      ...prev,
      testimonials: [{ ...item, id: `tm-${Date.now()}` }, ...prev.testimonials],
    }));
  }, []);

  const deleteTestimonial = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
  }, []);

  const addAchievement = useCallback((item: Omit<Achievement, "id">) => {
    setState((prev) => ({
      ...prev,
      achievements: [{ ...item, id: `ach-${Date.now()}` }, ...prev.achievements],
    }));
  }, []);

  const deleteAchievement = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  }, []);

  const updateAIConfig = useCallback((patch: Partial<AIConfigSettings>) => {
    setState((prev) => ({ ...prev, aiConfig: { ...prev.aiConfig, ...patch } }));
  }, []);

  const addAILog = useCallback((log: AIGenerationLog) => {
    setState((prev) => ({ ...prev, aiLogs: [log, ...prev.aiLogs].slice(0, 50) }));
  }, []);

  const updateTestSettings = useCallback((patch: Partial<TestAdminSettings>) => {
    setState((prev) => ({
      ...prev,
      testSettings: { ...prev.testSettings, ...patch },
    }));
  }, []);

  const updateWebsiteContent = useCallback((patch: Partial<WebsiteContent>) => {
    setState((prev) => ({
      ...prev,
      website: { ...prev.website, ...patch },
    }));
  }, []);

  const updateAdminProfile = useCallback((patch: Partial<AdminProfile>) => {
    setState((prev) => ({
      ...prev,
      adminProfile: { ...prev.adminProfile, ...patch },
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = getInitialState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, []);

  return (
    <DemoDataContext.Provider
      value={{
        state,
        hydrated,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        addCourse,
        updateCourse,
        deleteCourse,
        toggleCategory,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        addAttempt,
        updateAttemptStudentInfo,
        deleteAttempt,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        addTestimonial,
        deleteTestimonial,
        addAchievement,
        deleteAchievement,
        updateAIConfig,
        addAILog,
        updateTestSettings,
        updateWebsiteContent,
        updateAdminProfile,
        resetDemoData,
      }}
    >
      {children}
    </DemoDataContext.Provider>
  );
}

export function useDemoData() {
  const ctx = useContext(DemoDataContext);
  if (!ctx) {
    throw new Error("useDemoData must be used inside DemoDataProvider");
  }
  return ctx;
}
