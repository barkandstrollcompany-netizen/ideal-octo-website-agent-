# Instant Website Agency

An autonomous, agentic SaaS platform that helps digital agencies find local businesses with poor or missing websites, automatically builds highly personalized website demos for them, initiates warm email pitches, and uses intelligent AI reply-tracking and WhatsApp notifications to book sales calls on autopilot.

## Architecture

```
├── backend/           — Express + TypeScript API (port 8000)
│   ├── prisma/        — Prisma schema & migrations
│   └── src/           — API routes, agents, integrations
├── frontend/          — Next.js 15 app (port 3000)
│   └── src/
│       ├── app/       — App router pages
│       ├── components/— UI components
│       └── lib/       — Utilities & hooks
└── README.md
```

## Getting Started

### Backend
```bash
cd backend
npm install
npx prisma generate
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Tech Stack

- **Backend:** Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend:** Next.js 15, React 19, Tailwind CSS v4, shadcn/ui
- **Agents:** LangGraph workflow orchestration
- **Integrations:** Resend (email), Twilio (SMS/WhatsApp), Google APIs