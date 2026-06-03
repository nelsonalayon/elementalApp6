This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Seed Database (Supabase)

This project includes a seed route similar to the Next.js tutorial flow.

1. Create your local env file (`.env` or `.env.local`):

```bash
cp .env.example .env
```

2. Add your Supabase Postgres connection string in your env file:

```env
POSTGRES_URL=postgresql://...
```

3. Start the app:

```bash
pnpm dev
```

4. Execute the seed endpoint in your browser:

```text
http://localhost:3000/seed
```

The route will create the `apartments` table (if it does not exist) and insert sample rows.

## Shadcn CLI (local setup)

This project is configured to use the local shadcn CLI instead of `pnpm dlx`.

1. Add a component:

```bash
pnpm ui:add card --yes
```

2. Run any shadcn command directly:

```bash
pnpm shadcn --help
```

Notes:

- Paths and aliases are controlled in `components.json`.
- Generated UI components are configured to go under `app/ui`.
