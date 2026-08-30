# Road2Career

Road2Career is a student-focused career roadmap platform that turns confusing career choices into clear, step-by-step learning paths.

## Features

- Role-based and skill-based career roadmaps
- Interactive topic flow with progress tracking
- Free articles, videos, courses, and learning materials
- Beginner, intermediate, and advanced portfolio projects
- Contextual career tutor with study plans, explanations, quizzes, and project guidance
- ATS resume optimizer
- Skill-based job role finder
- Responsive interface for desktop, tablet, and mobile

## Main Routes

- `/` — Roadmap discovery and platform overview
- `/roadmap?role=Frontend` — Expanded career roadmap
- `/career-tools` — Resume optimizer and job finder

## Technology

- Next.js
- React
- TypeScript
- Tailwind CSS
- Shadcn UI components
- Lucide icons

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm start
```

## Deployment

The project can be deployed on Vercel, Render, Railway, or another platform that supports Next.js applications.

For any future external service integration, keep credentials in secure server-side environment variables. Never commit keys or `.env` files.

## License

Created for educational and portfolio use.
