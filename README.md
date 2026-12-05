# Five Seen

Five Seen is a private daylight desk with one prompt: name five things you can see right now. When all five lines have words, the FIVE_SEEN job files "Five things are written." When any line is blank, it files "A line is still open."

The paper is daylight white. The mark is five ruled lines, with a dark and light theme.

Website: https://imrandev.bd

## Features

- **One prompt.** The form asks only: Name five things you can see right now.
- **Five ruled lines.** Daylight white paper, blue rules, and a dark theme that keeps the same five lines.
- **FIVE_SEEN.** Files “Five things are written.” when every line has words.
- **An open line.** If any line is blank, the job files “A line is still open.”
- **seenEnabled.** Admins can turn filing off. The words stay. The sentence waits.
- **CSV.** Download your lists, or, with permission, every list on the install.
- **Roles.** ADMIN, STAFF, and USER. Staff cannot edit roles or delete people.
- **Care screen.** A list that names ending your life is not stored. The next screen shows three lines only.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs passwords, and an HS256 JWT in an httpOnly cookie. Middleware protects the desk, the admin, and the CSV route. Roles are ADMIN, STAFF, and USER. Staff cannot edit roles or delete users; those server actions check the role directly.

There is no Redis, no outbound email, no checkout, no file upload, and no live model.

## Local setup

```bash
npm install
npx prisma migrate deploy
npx prisma db seed
npm run jobs
npm run dev
```

Copy `.env.example` to `.env` if you are setting up a fresh machine. `JWT_SECRET` must be at least 32 characters. The database URL is `file:./dev.db`, which Prisma stores beside the schema.

## Accounts

- Admin: admin@fiveseen.test / Admin12345!
- Staff: staff@fiveseen.test / Staff12345!
- Member: user@fiveseen.test / User12345!

The seed writes two lists for the member. One is lamp, mug, window, shoe, plant. One is lamp, mug, window, with the last two lines blank. After FIVE_SEEN runs, those lists file the two sentences above. `seenEnabled` starts on.

## Jobs

Saving a list enqueues FIVE_SEEN. The admin overview and the jobs page both have a button that runs due work. `npm run jobs` runs the same worker from the command line.

If `seenEnabled` is off, the job skips filing and leaves the words in place.

## Care screen

If any of the five lines contains kill myself, suicide, want to die, or end my life, the list is not stored. The next screen shows only: You matter. Contact local emergency services. US 988.

The desk does not ask about the past, a memory, or what happened, and it does not coach trauma.

## Scripts

- `npm run dev` starts the app
- `npm run build` builds for production
- `npm run lint` runs ESLint
- `npm run jobs` processes due FIVE_SEEN jobs
- `npm run db:seed` loads the sample desk

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
