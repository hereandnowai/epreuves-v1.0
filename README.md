# Language Exam Portal (TEF Canada & DELF B1)

A full-stack multi-language exam portal with AI-powered evaluation, built with React, Node.js, and PostgreSQL.

## Features
- **Multi-Language Support:** Currently supports French (TEF Canada, DELF B1).
- **AI Evaluation:** Automated grading of written and oral productions using Ollama (Mistral/GPT OSS).
- **Full-Stack Architecture:** Node.js/Express backend with PostgreSQL database.
- **JWT Authentication:** Secure login and registration with role-based access control (Admin/Participant).
- **Exam Management:** Admin dashboard to assign exams to specific users and approve results.
- **Real-time Recording:** Integrated audio recorder for speaking sections.
- **Responsive UI:** Modern, mobile-friendly interface built with Tailwind CSS.

## Tech Stack
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS, Lucide React.
- **Backend:** Node.js, Express, PostgreSQL, Bcrypt, JSONWebToken.
- **AI:** Ollama (Local LLM).

## Port Configuration
To avoid conflicts, this project uses specific ports:
- **Frontend:** 5174
- **Backend:** 5002

Refer to `ports.md` for more details.

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL
- Ollama (with `mistral` model installed)

### Installation

1. **Clone the repository**
2. **Setup the Backend**
   ```bash
   cd server
   npm install
   # Create a .env file with DATABASE_URL and JWT_SECRET
   npm run dev
   ```
3. **Setup the Frontend**
   ```bash
   npm install
   npm run dev
   ```

### Database Setup
Run the schema found in `server/src/models/schema.sql` to initialize the database.

## User Roles
- **Admin:** Can assign exams, view all results, and approve/reject AI evaluations.
- **Participant:** Can only access assigned exams and view their own approved results.

## License
© 2025 HERE AND NOW AI
