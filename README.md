# Nissi Academy

A playful, colourful kindergarten website for South African families. Built with React (Vite) and React Router.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Deploy to Vercel

1. Push this project to GitHub, GitLab, or Bitbucket.
2. In [Vercel](https://vercel.com), import the repository. Vercel will detect Vite and use `npm run build` automatically.
3. The included `vercel.json` ensures client-side routes (`/about`, `/programs`, `/contact`) work on refresh and direct links.

Or use the Vercel CLI from the project root:

```bash
npx vercel
```

## Update contact details

Edit the address, phone, and email in `src/pages/Contact.jsx`. The contact form is front-end only (shows a thank-you message on submit); you can later connect it to Formspree, a Vercel serverless function, or another backend if you like.
