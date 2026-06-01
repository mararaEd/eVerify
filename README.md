# EFDA Healthcare License Verification Portal

Next.js 14 application for Ethiopian Food and Drug Authority healthcare license verification, application submission, and officer review.

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Prisma + SQLite
- Recharts, Lucide React, Sonner

## Setup

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Accounts

| Role    | Email                 | Password    |
|---------|-----------------------|-------------|
| Admin   | admin@efda.gov.et     | admin123    |
| Officer | officer@efda.gov.et   | officer123  |

## Routes

| Route | Access |
|-------|--------|
| `/` | Public — status search |
| `/apply` | Public — submit application |
| `/login` | Officers |
| `/dashboard` | Admin only |
| `/applications` | Officers & admins |
| `/applications/[id]` | Officers & admins |
| `/officers` | Admin only |

## API

- `POST /api/auth/login`
- `GET /api/status?q=`
- `POST /api/applications` (multipart)
- `GET /api/applications`
- `GET/PATCH /api/applications/[id]`
- `GET /api/files/[appId]/[filename]`
- `GET /api/officers`
- `GET /api/dashboard/stats`

Uploaded files are stored in `uploads/{appId}/`.
