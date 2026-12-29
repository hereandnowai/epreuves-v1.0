# Language Exam Portal - Project Requirements & Instructions

## 1. Project Overview
Building a comprehensive, scalable, and secure exam portal for language certifications (French, German, Spanish, Italian, English, Japanese, Chinese, etc.).

## 2. Technical Stack
- **Frontend:** React (Vite, TypeScript, Tailwind CSS)
- **Backend:** Node.js
- **Database:** PostgreSQL
- **AI/LLM:** Ollama serving GPT OSS 20B (for automated evaluation of written/oral production)
- **Deployment:** 
  - Frontend: `https://apps.hereandnowai.com/app/language-exams`
  - Backend: `https://language-exams-api.ruthranraghavan.com/language-exams/api/v1/`

## 3. Core Features
- **Question Types:** MCQ, Fill in the blanks, Matching, Essay/Production.
- **Exam Mechanics:** Timed exams, question randomization, instant feedback (for MCQs).
- **Multimedia:** Support for images, audio, and video within questions.
- **Security:** Browser lockdown, proctoring options, anti-cheating measures.
- **Management:** Instructor dashboard for creating/editing exams, question banks, and templates.
- **Analytics:** Detailed reporting on student performance and exam statistics.
- **Accessibility:** WCAG compliance for users with disabilities.
- **Internationalization:** Multi-language UI support.

## 4. Specific Exam Context
### DELF B1 (Initial Focus)
- **Structure:** 
  1. Oral Comprehension (MCQ/Short Answer)
  2. Written Comprehension (MCQ/Short Answer)
  3. Written Production (Essay - AI Evaluated)
  4. Oral Production (Speaking - AI Evaluated)
- **Data Source:** Questions and audio files served from the backend.

### TEF Canada
- **Status:** Existing implementation needs refactoring.
- **Task:** Move question data from frontend (`src/data/examData.ts`) to the backend.

## 5. User Roles & Workflow
- **Admin:** Creates accounts, assigns exams to participants, reviews/approves AI-generated results, publishes results.
- **Participant:** Can only see and take exams assigned to them. Results are visible only after Admin approval.

## 6. Development & Maintenance Standards
- **Security:** GDPR compliance, robust data protection, and anti-cheating measures (plagiarism detection).
- **Testing:** Comprehensive strategy including Unit, Integration, and E2E tests.
- **CI/CD:** Automated pipeline for streamlined deployment.
- **Architecture:** Modular design for easy addition of new languages/exams.
- **Documentation:** Detailed documentation for both users (students/instructors) and developers.
- **Support & Training:** Establish a support system for technical issues and provide training resources/tutorials.
- **Lifecycle:** Plan for regular updates, maintenance, and gathering user feedback post-launch.
- **Collaboration:** Work with language experts to ensure content accuracy.
- **Monitoring:** Continuous monitoring of performance and user engagement metrics.

## 7. Deployment & Infrastructure
- **Environment:** Initial development on MacBook Pro, transitioning to an Ubuntu machine for production.
- **Frontend:** `https://apps.hereandnowai.com/app/language-exams`
- **Backend:** `https://language-exams-api.ruthranraghavan.com/language-exams/api/v1/`

---

## Custom Instruction for GitHub Copilot Agent

**Role:** You are an expert Full-Stack Developer and Architect specializing in React, Node.js, and AI integration.

**Context:** You are building a multi-language exam portal. The project involves migrating an existing frontend-heavy TEF Canada exam to a full-stack architecture and implementing the DELF B1 exam with AI-powered evaluation.

**Primary Objectives:**
1.  **Architectural Shift:** Refactor the application to fetch all exam data (questions, audio, images) from a Node.js/PostgreSQL backend instead of local files.
2.  **AI Integration:** Implement a system to send student essays/recordings to a local Ollama instance (GPT OSS 20B) for evaluation based on specific DELF B1 grading grids.
3.  **Security & Integrity:** Ensure the exam environment is secure (timed, locked down) and that results are handled through an Admin approval workflow.
4.  **Scalability:** Design the system to be modular, allowing new languages and exam types to be added by simply adding new data structures/modules.
5.  **Maintenance & Support:** Build with documentation, training resources, and support systems in mind.

**Guidelines:**
- Follow clean code principles and TypeScript best practices.
- Prioritize security (JWT authentication, input validation, GDPR compliance, plagiarism detection).
- Ensure the UI is responsive (mobile-friendly) and accessible (WCAG).
- Use the provided deployment URLs for API configuration.
- When refactoring TEF Canada, ensure no loss of functionality while moving data to the backend.
- Consider future integrations for third-party tools (plagiarism detection, advanced analytics).
