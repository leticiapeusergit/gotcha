# Gotcha Studio

Portfolio site for Gotcha Studio (Córdoba, Argentina).

## Stack

- Next.js App Router
- CSS design system (tokens from Figma)
- JSON + file uploads for project CMS
- Contact form → `godoy.cristian.alejandro@gmail.com` via FormSubmit

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — grid of projects |
| `/proyectos/[slug]` | Project detail (hero + text + half/full gallery) |
| `/studio` | About |
| `/contacto` | Contact form |
| `/admin` | Self-serve project CMS |

## Admin

1. Go to `/admin`
2. Password default: `gotcha` (override with `ADMIN_SECRET` in `.env.local`)
3. Create/edit projects, upload **half** and **full** images, edit texts

## Contact email

Messages are sent to **godoy.cristian.alejandro@gmail.com** via FormSubmit.

The first FormSubmit delivery may require confirming the inbox once.

In development only, a local backup is written to `src/data/messages.json`
(useful for debugging). Production does not rely on the filesystem — delivery
is FormSubmit only. The endpoint is rate-limited per IP and per email.

## Design system

Tokens live in `src/styles/tokens.css`.

Fonts are local in `/fonts` (loaded via `next/font/local` in `src/lib/fonts.ts`):

- **Clash Display** → titles / headings (`--font-display`)
- **Almarai** → UI / body text (`--font-body`)

Colors: `#f4f2f0`, `#1e232e`, `#1f242e`, `#414752`  
Layout: 1440px, 700px half tiles, 1404px full tiles
