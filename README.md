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

Website enquiry forms submit to the same-origin `/api/leads` route. Configure
SMTP credentials as server-only environment variables; never prefix these with
`NEXT_PUBLIC_`:

```env
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
SMTP_TO_EMAIL=info@searchmyspace.in
```

Port `465` uses implicit TLS; other configured ports use the SMTP transport's
STARTTLS behavior when the mail server supports it. Keep `.env.local` out of
version control and set the same variables in the production hosting
environment.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
