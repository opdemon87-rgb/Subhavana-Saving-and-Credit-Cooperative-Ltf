# Subhavana Saving and Credit Cooperative

The application uses Next.js 16, React, Prisma, and SQLite. Prisma's schema is
at `backend/db/schema.prisma`.

## Local setup

1. Install Node.js compatible with Next.js 16 and pnpm, then run `pnpm install`.
2. Create `.env.local` with a SQLite URL and a unique JWT signing secret of at
   least 32 characters:

   ```dotenv
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="replace-with-a-unique-secret-of-at-least-32-characters"
   ```

   The relative SQLite path is resolved from the Prisma schema directory.
3. Run `pnpm db:push` to create/update the local database, then `pnpm dev`.
4. Run `pnpm build` and `pnpm start` for a production build and server.

`pnpm db:seed` loads sample cooperative data and a demo member. It is intended
for local evaluation only; do not seed production data. The seed does not
create an administrator. `/admin` requires a trusted account whose database
role is `ADMIN`; public registration always creates a `MEMBER`.

Before publishing, verify all financial, legal, contact, and operational
content against current cooperative-approved sources. The repository includes
sample and unverified content; it is not a substitute for an approved rate
schedule, legal review, or actual service details. The homepage photo is an
explicit placeholder because no approved image is present in this repository.

## Available scripts

- `pnpm dev` — start the development server
- `pnpm build` — generate Prisma Client and build the application
- `pnpm db:push` — sync the Prisma schema to the configured database
- `pnpm db:seed` — load local sample data
- `pnpm db:studio` — open Prisma Studio for the configured database
