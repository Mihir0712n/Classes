# VidyaCrest Academy — AI-Powered Tuition & Aptitude Assessment Platform

A modern, client-presentation-ready educational platform built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring a free no-login **AI-Powered Aptitude Testing Engine**, instant **PDF Performance Reports**, a **6-page public website**, a full **Admin Dashboard**, and a production-ready **Node.js + Express + Prisma + PostgreSQL + OpenAI** backend scaffold.

> **Demo Mode Notice:** The frontend runs immediately with **zero API keys or database setup required**. Realistic sample data, simulated AI question generation, and browser `localStorage` persistence power every workflow so client demos work seamlessly offline or online.

---

## Quick Start

### 1. Run the Frontend Demo
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build & Verify Type Safety
```bash
npm run typecheck
npm run build
```

---

## Demo Admin Credentials

Visit **`/admin/login`** to access the Admin Dashboard:

- **Email:** `admin@demo.com`
- **Password:** `Admin@123`

*(Includes a convenient one-click **Auto-Fill** button. Clearly labeled as frontend-only demo authentication — not production-secure auth.)*

---

## Key Features & Pages

### Public Website (6 Complete Pages)
1. **Home (`/`)** — Hero, institute statistics, popular courses, why choose us, 4-step teaching methodology, achievements, topper stories, testimonials, and CTA banner.
2. **About Us (`/about`)** — Institute story, mission & vision, methodology, student advantages, faculty profiles with real photography, and achievements.
3. **Courses (`/courses` & `/courses/[slug]`)** — Searchable, category-filterable catalog with Quick View modal and dedicated detail pages (`Quantitative Aptitude`, `Logical Reasoning`, `Verbal Ability`, `Competitive Exam Preparation`, `Foundation Mathematics`, `Programming Aptitude`).
4. **AI Aptitude Test (`/aptitude-test`)** — **No login required.**
   - Configure category (or Mixed), difficulty (`Easy` / `Medium` / `Hard`), question count (`10` / `20` / `30`), duration, and generation mode (**AI Generated**, **Question Bank**, or **Hybrid**).
   - Animated AI generation screen with explicit demo labeling.
   - Polished exam interface with countdown timer, warning/critical states, progress bar, keyboard shortcuts (`1–4` / `A–D` / arrow keys), Mark for Review, Clear Response, Question Palette (desktop sidebar + mobile drawer), Submit confirmation dialog, and automatic submission at `00:00`.
5. **Results & Achievements (`/results` & `/results/[id]`)** — Success stories, Recharts multi-year growth chart, recent test reports, and detailed individual report pages with:
   - Total score, percentage, correct/incorrect/unanswered counts, and time taken
   - Category-wise accuracy bar chart & breakdown table
   - Demo AI performance analysis summary, strengths, weaknesses & next steps
   - Filterable question-by-question answer review with explanations
   - **Real PDF Report download** (via `jsPDF` + `jspdf-autotable`)
   - Optional follow-up mentor review form (creates an enquiry in Admin Dashboard!)
6. **Contact Us (`/contact`)** — Campus details, WhatsApp CTA, Google Maps embed, and validated enquiry form (`React Hook Form` + `Zod`) saved live into the demo store.

### Admin Dashboard (`/admin`)
- **Dashboard (`/admin/dashboard`)** — KPI cards, Recharts weekly test activity area chart, category performance bar chart, recent test attempts, and enquiries feed.
- **Course Management (`/admin/courses`)** — Full CRUD (add, edit, delete, toggle active/inactive).
- **Question Bank (`/admin/questions`)** — Full CRUD with 4 options, correct answer, explanation, category, difficulty, search & filters (seeded with 60+ verified MCQs).
- **AI Configuration (`/admin/ai-config`)** — Provider, model, temperature, hybrid ratio, system prompt editor, masked API key placeholder (never exposed in frontend), and live simulated generation logs.
- **Test Management (`/admin/tests`)** — Default duration/mode, negative marking toggle, auto-submit toggle, enable/disable categories.
- **Results Management (`/admin/results`)** — Search/filter all attempts, inspect individual PDF-ready reports, and **export CSV**.
- **Enquiry Management (`/admin/enquiries`)** — Search, filter by status, update status (`New` / `Contacted` / `Enrolled` / `Closed`), view modal, delete.
- **Website Management (`/admin/website`)** — Edit homepage hero, about copy, mission/vision, contact info, testimonials, and achievements live.
- **Settings (`/admin/settings`)** — Admin profile, platform stack overview, and one-click **Reset Demo Store**.

---

## Project Structure

```text
├── public/images/                # High-resolution campus, classroom & faculty photos
├── src/
│   ├── app/                      # Next.js App Router pages (6 public + /admin/*)
│   ├── components/
│   │   ├── admin/                # AdminShell sidebar & protected demo wrapper
│   │   ├── common/               # DemoDataProvider (localStorage store), icons, badges
│   │   ├── courses/              # CourseDetailModal
│   │   ├── home/                 # HomeView sections
│   │   ├── layout/               # Navbar, Footer, SiteLogo, PublicShell
│   │   └── results/              # AttemptReportView (charts, review, PDF export)
│   ├── lib/                      # Utilities, CSV helper, jsPDF generator
│   ├── services/
│   │   ├── ai/                   # OpenAI integration contract + demo generator/evaluator
│   │   ├── api/                  # Typed REST client ready for Express backend
│   │   └── mock/                 # Seeded courses, 60+ MCQs, attempts & website content
│   └── types/                    # Shared TypeScript interfaces
└── backend/                      # Prepared Node.js + Express + Prisma backend scaffold
    ├── prisma/schema.prisma      # All 12 PostgreSQL models
    ├── .env.example
    └── src/                      # config, middleware, validators, services, controllers, routes
```

---

## Connecting the Real Backend & OpenAI API (Production)

1. Navigate to `backend/` and install dependencies:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```
2. Set `DATABASE_URL`, `JWT_SECRET`, and `OPENAI_API_KEY` in `backend/.env` (**never** commit secrets or put `OPENAI_API_KEY` in frontend env vars).
3. Run Prisma generation and migration:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
4. Start the Express API server:
   ```bash
   npm run dev
   ```
5. Set `NEXT_PUBLIC_API_URL=http://localhost:5000` in the frontend `.env.local`. The frontend service layer (`src/services/ai/openaiService.ts` and `src/services/api/apiClient.ts`) is pre-structured to switch from demo simulation to real API calls cleanly.

---

## Prisma Schema Models Included
`Admin`, `Course`, `Category`, `Question`, `QuestionOption`, `Test`, `TestAttempt`, `AttemptQuestion`, `AttemptAnswer`, `PerformanceReport`, `Enquiry`, `AIGenerationLog`
