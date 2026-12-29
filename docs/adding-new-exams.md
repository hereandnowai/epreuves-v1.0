# Adding New Exams to the Portal

This guide explains how to add new languages and exam types to the Language Exam Portal.

## 1. Database Structure
The system is designed to be modular. To add a new exam, you need to insert data into the following tables:
- `exams`: The main exam entry (e.g., "Goethe-Zertifikat B1", "German").
- `sections`: The parts of the exam (Reading, Listening, Writing, Speaking).
- `questions`: The individual tasks within each section.

## 2. Adding a New Language
To add a new language (e.g., German):
1. Update the `language` column in the `exams` table.
2. Ensure any language-specific assets (audio, images) are placed in `public/audio/german/` and `public/images/german/`.

## 3. Adding a New Exam Type
To add a new exam type (e.g., DELF A2):
1. Create a new entry in the `exams` table with `exam_type = 'DELF A2'`.
2. Define the sections and durations according to the official exam specifications.
3. Add questions with the appropriate `question_type`.

## 4. AI Evaluation Configuration
The AI evaluator uses the `exam_type` to determine the grading grid. To support a new exam type:
1. Update `server/src/controllers/aiController.ts` to include the specific grading criteria for the new exam.
2. Update the prompt template in `server/src/controllers/aiController.ts` to reflect the new exam's requirements.

## 5. Frontend Integration
The frontend automatically fetches all exams from the backend. No code changes are required on the frontend to show a new exam, provided it follows the existing data structure.

### Example SQL for a new exam:
```sql
INSERT INTO exams (title, description, language, exam_type) 
VALUES ('Goethe-Zertifikat B1', 'Examen d''allemand niveau B1', 'German', 'Goethe B1');

INSERT INTO sections (exam_id, title, section_type, duration, order_index)
VALUES (LAST_INSERT_ID(), 'Lesen', 'reading', 65, 1);
```
