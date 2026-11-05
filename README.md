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

## Contact and public business details

Copy `.env.example` to `.env.local` for local development. Contact form delivery
requires the server-only `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and
`CONTACT_TO_EMAIL` values. Career form delivery uses `CAREERS_CONTACT_EMAIL`
or falls back to `CONTACT_TO_EMAIL`. Until delivery is configured, the API
returns an explicit unavailable response and the forms show an error instead
of claiming that an enquiry was sent.

The public phone and WhatsApp number are configured as `+91 9958775015`, as
confirmed for this site. Set `NEXT_PUBLIC_CONTACT_PHONE` and
`NEXT_PUBLIC_WHATSAPP_NUMBER` to override them for another environment. The
public contact email, social profiles, and site URL are otherwise unset. The
suggested `sales@coefficientsoft.com` address has not been assumed to be active.

Portfolio entries are maintained in `app/data/projects.ts`. Current entries
are labelled demonstrations, not client projects or case studies.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
