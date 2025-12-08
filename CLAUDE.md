# PRESTYJ Landing Page

A Next.js landing page for PRESTYJ, a custom AI development agency that builds tailored AI solutions for enterprise businesses. Features lead capture, Cal.com booking integration, and testimonials.

## Project Structure

```
src/
  ├── app/                  # Next.js App Router
  │   ├── layout.tsx        # Root layout with fonts
  │   ├── page.tsx          # Main landing page
  │   └── api/leads/        # Lead submission endpoint
  │
  ├── components/           # React components
  │   ├── Hero.tsx          # Hero section with CTA
  │   ├── SocialProof.tsx   # Testimonials section
  │   ├── Features.tsx      # Features/benefits section
  │   ├── Booking.tsx       # Lead form + Cal.com embed
  │   ├── FAQ.tsx           # FAQ accordion
  │   └── ui/               # shadcn/ui components
  │
  ├── lib/                  # Utilities
  │   ├── prisma.ts         # Prisma client singleton
  │   └── utils.ts          # Helper functions (cn)
  │
  └── generated/prisma/     # Auto-generated Prisma types

prisma/
  └── schema.prisma         # Database schema (Lead model)

public/                     # Static assets
```

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui
- **Forms:** React Hook Form + Zod validation
- **Database:** PostgreSQL + Prisma ORM
- **Integrations:** Cal.com embed, react-phone-number-input
- **Animation:** Framer Motion

## Organization Rules

**Keep code organized and modularized:**
- API routes in `/src/app/api/` - one file per resource
- Page components in `/src/components/` - one component per file
- UI primitives in `/src/components/ui/` - shadcn/ui components
- Utilities in `/src/lib/` - grouped by functionality
- Database schema in `/prisma/`

**Modularity principles:**
- Single responsibility per file
- Clear, descriptive file names
- Group related functionality together
- Avoid monolithic files

## Code Quality - Zero Tolerance

After editing ANY file, run:

```bash
npm run lint
npx tsc --noEmit
```

Fix ALL errors/warnings before continuing.

For server changes (not hot-reloadable):
1. Restart server: `npm run dev`
2. Read server output/logs
3. Fix ALL warnings/errors before continuing

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Type check |
| `npx prisma generate` | Generate Prisma client |
| `npx prisma db push` | Push schema to database |
