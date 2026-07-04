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

Render deployment is supported via [render.yaml](render.yaml) in this repository.
The blueprint creates a web service, a managed PostgreSQL database, and wires the app to production build and start commands.

### Render setup
1. Connect this repository to Render and choose the blueprint flow.
2. Render will create the web service and Postgres database from [render.yaml](render.yaml).
3. The app will automatically deploy from the `main` branch on each commit.
4. The deployment runs Prisma migrations and the seed script automatically, so the admin account and starter data are created in production after the first successful build.
5. `NEXTAUTH_SECRET` is generated automatically for the service, so you do not need to pre-set it manually unless you want to override it.

If you replace the defaults, make sure these values are present in Render:
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `NEXT_PUBLIC_APP_URL`
- `DATABASE_URL` (automatically provided by the managed Render PostgreSQL database)

Once the deployment completes, open the Render URL to view the site and sign in with the admin credentials above.
