# Project Roadmap & Tasks (Agile)

## Phase 1: Foundation & Infrastructure [COMPLETED]
- [x] **Task 1.1: Project Initialization**
  - [x] Set up React 19 frontend with Vite and TypeScript.
  - [x] Set up Node.js/Express backend.
  - [x] Configure Tailwind CSS and Lucide icons.
- [x] **Task 1.2: Database Setup**
  - [x] Design PostgreSQL schema (Users, Exams, Sections, Questions, Assignments, Results).
  - [x] Implement `initDb.ts` script for database initialization.
- [x] **Task 1.3: Authentication System**
  - [x] Implement JWT-based login and registration.
  - [x] Create `authMiddleware.ts` for route protection.
  - [x] Build Login and Register pages.
- [x] **Task 1.4: Port Configuration**
  - [x] Set Frontend to 5174 and Backend to 5002.
  - [x] Create `ports.md` reference file.
- [x] **Task 1.5: User Management Reset**
  - [x] Create `resetAndSeedAdmin.ts` to clear users and seed a fresh admin.
  - [x] Add `db:reset` command to root `package.json`.

## Phase 2: DELF B1 Core Engine [IN PROGRESS]
- [x] **Task 2.1: Exam Navigation & State**
  - [x] Implement `Exam.tsx` with section-based navigation.
  - [x] Create authoritative timer logic (auto-submit on 0).
- [x] **Task 2.2: Comprehension Sections**
  - [x] Implement Reading section with passage display and MCQ.
  - [x] Implement `RestrictedAudioPlayer` for Listening section (no pause/seek).
- [ ] **Task 2.3: Production Sections**
  - [x] Implement Writing section with free-text input.
  - [ ] Implement Speaking section with `AudioRecorder` and backend upload.
- [ ] **Task 2.4: AI Evaluation Integration**
  - [x] Set up `aiService.ts` to communicate with Ollama.
  - [ ] Implement DELF B1 specific grading prompts for Writing.
  - [ ] Implement Speech-to-Text (STT) for Speaking evaluation.
- [ ] **Task 2.5: Exam Integrity & Lockdown**
  - [ ] Implement `useBlocker` or similar to prevent accidental navigation.
  - [ ] Add auto-submission logic on page leave/navigation.
  - [ ] Show warning modal before terminating exam on navigation attempt.
  - [ ] Update dashboard to hide completed/terminated exams.

## Phase 3: Admin Workflow & Management [NOT STARTED]
- [ ] **Task 3.1: Admin Dashboard**
  - [ ] Build UI to list all users and their exam statuses.
  - [ ] Implement "Assign Exam" functionality.
- [ ] **Task 3.2: Result Review System**
  - [ ] Create interface for Admins to review AI-generated scores.
  - [ ] Implement "Approve/Edit" workflow for results.
  - [ ] Add "Publish" button to release results to candidates.
- [ ] **Task 3.3: Content Management**
  - [ ] Build UI for Admins to upload new exam papers (JSON/SQL).

## Phase 4: TEF Canada Migration [NOT STARTED]
- [ ] **Task 4.1: Data Extraction**
  - [ ] Extract TEF Canada questions from `src/data/examData.ts`.
  - [ ] Create SQL migration scripts for TEF content.
- [ ] **Task 4.2: Frontend Adaptation**
  - [ ] Ensure `Exam.tsx` handles TEF-specific section types.
  - [ ] Verify media paths for TEF audio and images.

## Phase 5: Security, Optimization & Polish [NOT STARTED]
- [ ] **Task 5.1: Exam Integrity**
  - [ ] Implement "Lockdown" mode (detect tab switching).
  - [ ] Add auto-save for long-form answers.
- [ ] **Task 5.2: Performance & UX**
  - [ ] Optimize database queries.
  - [ ] Final UI polish and accessibility (WCAG) check.
- [ ] **Task 5.3: Deployment**
  - [ ] Containerize application with Docker.
  - [ ] Set up CI/CD pipeline.
