# Aniket Gupta: portfolio

Source for my portfolio, live at https://portfolio-nine-orpin-20.vercel.app

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Contact form

The contact form and visit alerts send email over SMTP. Set these in `.env.local`, and in the Vercel project settings:

| Variable | Example |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | the sending address |
| `SMTP_PASS` | an app password |

Without them the site still runs, but the form returns an error.

## Changing the domain

Update `SITE_URL` in `src/lib/site.ts` and the sitemap line in `public/robots.txt`.
