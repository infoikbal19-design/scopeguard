# ScopeGuard

Price extra client requests and get a clear answer before the work starts. This is the app for launch. The demo is in `../scopeguard-app`.

## Run it on your computer

You need Node 20.9 or later.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3100. You need no other accounts: data is kept in the `.data` folder, and email and payments have stand-ins. **No email is sent.** Read them, and make time pass or payments fail, at http://localhost:3100/local.

`npm run check` checks types, code style and tests.

`npm run pictures` saves the drawings again as pictures for the emails and the PDF. Run it after changing `components/art.tsx`.

## Where things are

| Folder | Holds |
| --- | --- |
| `lib/calculations.ts` | Every total and date calculation |
| `lib/text.ts` | Money, dates and the sentences built from them |
| `lib/validation.ts` | Field rules and error messages, used by the browser and the server |
| `lib/site.ts` | Name, limits and every address in the app |
| `server/` | Accounts, projects, requests, billing, emails, the PDF and the database |
| `app/actions/` | What a button may ask the server to do |
| `components/ui/` | Small shared parts, on Radix (as in shadcn/ui) |
| `components/` | Screens and larger parts |
| `components/art.tsx` | The characters, the two portraits and the logo |
| `components/page-shell.tsx` | The frame of every page: designer, client, public, message and log-in |
| `app/portal/` | The client portal. The link is the only key, so there is no login |
| `hooks/` | Forms, drafts, actions, and leaving a page without saving |
| `app/globals.css` | Design tokens and movement |

## States that are hard to reach

| State | Steps |
| --- | --- |
| Email could not be sent | Send a request to `no-service@` any domain, such as `no-service@harbor.example` |
| Email not delivered | Send a request to `bounce@` any domain |
| No answer for 3 days | `/local`, "Three days pass" |
| Payment refused, late or stopped | On Plans, choose the paid plan, then pick a result |
| Renewal failed, plan ended | `/local`, with a paid plan |
| New improvement | Open the portal link in a private window and suggest one |
| Portal link stopped | Delete the project, then open its portal link |
| Deleted project | On the project page, "Delete project". Restore it from the "Deleted" tab within 30 days |
| Too many tries | Log in with a wrong password six times |
| Not saved, answer not saved | Turn off the network in the browser's developer tools |

## Public site on Vercel

It is at https://scopeguard-sandy.vercel.app, open to everyone. To update it:

```bash
vercel deploy --prod
```

It shares one database, `scopeguard-preview`, with the test copy. **Split them before real customers use it**, so that a test cannot change their data. It is not ready to sell yet: see "Going live".

## Test copy on Vercel

A private copy is at https://scopeguard-preview-dotshapes1.vercel.app. Only people in the Vercel team can open it. To update it, run the first command, then put the address it prints into the second.

```bash
vercel deploy --target=preview
```

```bash
vercel alias set <address> scopeguard-preview-dotshapes1.vercel.app
```

After a change to `server/db/schema.ts`, update the tables before you deploy (step 3 below).

Private files are kept out of the upload by `.vercelignore`, not `.gitignore`. Check with `vercel deploy --dry`.

## Going live

1. Host it on Vercel, or anywhere that runs Next.js. Outside Vercel, the server in front must set `x-forwarded-for` itself. The limits on tries use it.
2. Fill in the values listed in `.env.example`. Never set `APP_ENV` there.
3. Create the tables: `DATABASE_URL=… npm run db:migrate`. Run it again after each change to `server/db/schema.ts`.
4. **Gmail:** turn on 2-Step Verification, make an app password, and set `GMAIL_USER` and `GMAIL_APP_PASSWORD`. Gmail limits how many emails an account can send a day, and it does not tell the app when an email bounces, so "Not delivered" will not show. Before real customers, move to an email service with your own domain. `/api/webhooks/email` still reads such notices from Resend.
5. **Stripe:** make a monthly price, and turn on the customer portal. Add a webhook to `/api/webhooks/stripe` for `checkout.session.completed`, `customer.subscription.created`, `.updated` and `.deleted`, `invoice.paid` and `invoice.payment_failed`. Set failed payments to retry for 14 days.
6. **Google:** allow `/api/auth/google/callback` as a redirect address.
7. Call `/api/cron/daily` once a day, with the header `Authorization: Bearer` and `CRON_SECRET`. `vercel.json` does this on Vercel.
8. Write the terms and the privacy policy in `app/info/[page]/page.tsx`. They are empty now.
