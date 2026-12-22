This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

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

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

## Blog API configuration

Set `BLOG_API_KEY` to a valid server-side API key and, optionally, `BLOG_API_URL` to
the project's blogs endpoint. Existing `NEXT_PUBLIC_API_KEY` and `NEXT_PUBLIC_API`
settings are supported as fallbacks. Prefer the server-only variables for new
deployments because `NEXT_PUBLIC_` variables can be exposed to browser code.
Blog API failures are logged on the server and do not prevent the homepage from
rendering.

## Lead email configuration

Website enquiry forms submit directly to the email-service URL configured with
`SMTP_URL`:

```env
SMTP_URL=https://newsmtp.vercel.app/send-email
NEXT_PUBLIC_COMPANY_EMAIL=ahaanwell@gmail.com
```

The URL and company email are exposed to browser code through `next.config.mjs`
and must be configured in the production hosting environment before building.
The SMTP URL must allow browser requests from the website origin. Keep
`.env.local` out of version control.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
