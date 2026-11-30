# Towseef Ahmad Lone — Portfolio

Personal portfolio for Towseef Ahmad Lone, Full-Stack Developer. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

Facts on the page come from the CV. Project panels are labeled concept visuals. The contact form reports success only after EmailJS accepts the message.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy

The app is a standard Next.js project.

1. Push the repository to GitHub, GitLab, or another host.
2. Import it on [Vercel](https://vercel.com), or run `npm run build` and `npm start` on any Node.js server.
3. Set `NEXT_PUBLIC_SITE_URL` to the public origin, for example `https://your-domain.com`. This value is used for canonical links, Open Graph URLs, and the sitemap.
4. Set the EmailJS public variables below. Restart the server after changing them.

## CV download

The Download CV buttons serve `public/cv/Towseef_Ahmad_Lone_CV.pdf`.

## Contact form

The form sends through [EmailJS](https://www.emailjs.com) to `lonetowseef420@gmail.com`. It shows a success message only when EmailJS returns status 200. If the public settings are missing, or EmailJS rejects the request, the form says the message was not sent. It does not open a mail app and it does not store the message.

Create `.env.local` from `.env.example` and set these public values. Do not add an EmailJS private key.

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

In the EmailJS dashboard:

1. Add an email service connected to `lonetowseef420@gmail.com` and copy its Service ID.
2. Create a template. Set **To Email** to `lonetowseef420@gmail.com`. Set **Reply To** to `{{from_email}}`. Set the subject to `New Portfolio Inquiry – {{subject}}`.
3. Use this template content:

```text
From: {{from_name}}

Sender Email: {{from_email}}

Message:
{{message}}
```

4. Copy the Template ID and the account **Public Key** (Account → API Keys). Leave the private key out of the project.
5. Restart `npm run dev` or redeploy so Next.js picks up the new variables.

## Project structure

- `app/` — routes, metadata, favicon, Open Graph image
- `components/` — page sections
- `lib/` — CV-backed content and the contact integration point
- `public/cv/` — downloadable CV
- `public/images/` — portrait
