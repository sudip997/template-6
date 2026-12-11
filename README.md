# Cybersecurity SaaS Landing Page Template

A landing page template for a cybersecurity SaaS product, with light and dark themes.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, Motion, next-themes, Base UI / shadcn and Tabler icons.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/app/          Layout, page and global styles
src/components/   Providers, layout helpers and UI components
src/lib/          Utilities
```

## Customising

- **Colors:** edit the theme tokens in `src/app/globals.css` (`:root` for light, `.dark` for dark).
- **Font:** change it in `src/app/layout.tsx`.
- **Title and description:** edit `metadata` in `src/app/layout.tsx`.
