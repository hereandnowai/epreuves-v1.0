# Project Scope: Language Exam Portal (Epreuves)

## Overview
The Language Exam Portal is a full-stack application designed to facilitate multi-language proficiency exams, starting with **DELF B1 (French)**. It features a robust backend for data management, AI-powered evaluation for production tasks, and an administrative workflow for exam oversight.

## Primary Objectives
1.  **Full-Stack Architecture**: A Node.js/Express backend with a PostgreSQL database to manage users, exams, assignments, and results.
2.  **DELF B1 Focus**: Implementation of the complete DELF B1 exam structure (Comprehension and Production) with a total of 100 marks.
3.  **AI-Powered Evaluation**: Integration with local LLMs (Ollama) to grade Written and Oral productions based on official DELF B1 rubrics.
4.  **Administrative Workflow**:
    - Admin can upload/manage exam content.
    - Admin can assign exams to specific candidates.
    - Admin reviews and approves AI-generated scores before they are released to candidates.
5.  **Secure Exam Environment**: 
    - Timed sessions.
    - Restricted audio playback (no pause/seek).
    - **Exam Integrity**: Automatic submission and termination if the user attempts to navigate away from the exam page. Re-entry is prohibited unless reassigned by an Admin.
    - Secure submission logic.

## Technical Stack
- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS.
- **Backend**: Node.js, Express, JWT Authentication.
- **Database**: PostgreSQL (Raw SQL for schema and migrations).
- **AI**: Ollama (Mistral/GPT OSS) for automated grading.
- **Ports**: Frontend: 5174, Backend: 5002.

## Target Audience
- **Candidates**: Students taking the DELF B1 exam.
- **Admins**: Examiners and administrators managing the portal.

## Out of Scope (Phase 1)
- Real-time proctoring (webcam/screen recording).
- Payment gateway or certificate generation.
- Mobile native apps (responsive web only).
- Other languages or exam levels (TEF Canada migration is Phase 2).
