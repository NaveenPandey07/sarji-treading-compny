# Sarji Trading Company

Modern, responsive agricultural trading website for Sarji Trading Company at Nigam Mandi.

## Features
- Home, About, Products, Market Rates, Gallery, Services, Farmer Registration and Contact pages
- Hindi and English language switcher
- Dark/light mode support
- Prisma + PostgreSQL data model for products, market rates, purchase entries, gallery and contact messages
- Admin authentication with NextAuth credentials
- SEO metadata and Open Graph tags
- Docker support for quick local deployment

## Quick Start
1. Copy `.env.example` to `.env.local` and configure your PostgreSQL connection string.
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Generate Prisma client and apply migrations:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   pnpm db:seed
   ```
4. Start the app:
   ```bash
   pnpm dev
   ```

## Admin Login
- Email: admin@sarjitrading.com
- Password: Admin@123

## Deployment
- Vercel
- Railway
- Render
- DigitalOcean

Render deployment is supported via `render.yaml` in this repository.
The service is configured for automatic deployment from the `main` branch, a managed PostgreSQL database, and production build/start commands.

Set the following Render environment variables if you replace the defaults:
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `NEXT_PUBLIC_APP_URL`
- `DATABASE_URL` (automatically sourced from the managed Render PostgreSQL database)
