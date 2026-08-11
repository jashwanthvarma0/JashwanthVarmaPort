# Jashwanth Varma P R — Portfolio

A premium, cinematic personal portfolio. Next.js App Router + TypeScript +
Tailwind CSS + Framer Motion + Three.js.

**Verified:** `npm install && npm run build` runs clean — full compile,
type-check, and static generation pass with zero errors on this codebase.

---

## Stack

| Layer       | Choice                                   |
|-------------|-------------------------------------------|
| Framework   | Next.js 14 (App Router)                   |
| Language    | TypeScript (strict mode)                  |
| Styling     | Tailwind CSS                               |
| Motion      | Framer Motion                              |
| 3D          | Three.js via `@react-three/fiber` + `drei` |
| Icons       | Lucide React                               |
| Fonts       | Space Grotesk, Sora, Inter (`next/font`)   |

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint     # ESLint
npm run format    # Prettier (writes)
```

> **Note:** `next/font` fetches Google Fonts at build time, so `npm run build`
> requires internet access. This is expected — it'll work on any normal
> machine, GitHub Actions runner, or hosting provider (Vercel, Netlify, etc).

## Project Structure

```
├── app/
│   ├── layout.tsx        # root layout: fonts, SEO metadata, global effects
│   ├── page.tsx            # composes every section in order
│   └── globals.css          # Tailwind entry + grain/vignette CSS
│
├── src/
│   ├── data/
│   │   └── profile.ts        # ← single source of truth for ALL content
│   │                           (name, bio, skills, projects, links, timeline)
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroScene.tsx       # the Three.js visual, isolated + dynamically imported
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Freelance.tsx
│   │   ├── Growth.tsx
│   │   ├── Journey.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── BackgroundEffects.tsx  # grain, glow, dust particles, vignette
│   │   ├── CursorEffect.tsx        # custom cursor (desktop only)
│   │   └── ui/
│   │       ├── Reveal.tsx            # shared scroll-reveal wrapper
│   │       ├── SectionHeading.tsx
│   │       └── ProjectCard.tsx
│   │
│   ├── lib/
│   │   └── utils.ts        # cn() class-merging helper
│   │
│   └── types/
│       └── index.ts
│
├── .github/workflows/ci.yml   # lint + build on every push/PR
├── tailwind.config.ts         # color system + custom keyframes from the brief
├── tsconfig.json               # path aliases: @/ → src/, @/app/ → app/
└── next.config.mjs
```

## Editing Content

**You should almost never need to touch a component file to update copy.**
Everything editable lives in `src/data/profile.ts`:

- `identity`, `hero`, `about` — core bio content
- `skillCategories` — skills grouped by category
- `projects` — project cards (each one flagged `isPlaceholder: true` until
  you swap in real work)
- `freelance`, `growth`, `journey` — section content
- `socials` — GitHub / LinkedIn / Instagram / email links
- `navLinks`, `footer`

Search that file for `PLACEHOLDER` — those are the spots that need your real
info (social links, email, project repos) before this goes live.

## Design System

Colors, fonts, and animation keyframes are centralized in
`tailwind.config.ts`, matching the brief's palette exactly:

```
base        #050505   accent        #E50914
surface     #0B0B0B   accent-glow   rgba(229,9,20,0.20)
graphite    #151515   ink (text)    #F5F5F5
crimsonDeep #5C0000   muted (text)  #A0A0A0
crimson     #8B0000   hairline      rgba(255,255,255,0.08)
```

Use them as Tailwind classes directly: `bg-base`, `text-accent`,
`border-hairline`, `shadow-glow`, etc.

## Accessibility & Performance

- `prefers-reduced-motion` is respected globally (see `app/globals.css`) —
  animations collapse to near-instant for users who've opted out.
- The custom cursor auto-disables on touch devices.
- The Three.js hero scene is dynamically imported with `ssr: false` and kept
  to a single low-poly wireframe + a lightweight point cloud — no heavy
  assets, no texture loading.
- All images should go through `next/image` if/when real project screenshots
  are added (config already allows remote patterns).

## Deploying

This is a standard Next.js app — deploys to
[Vercel](https://vercel.com/new) with zero config, or any Node host that
supports `npm run build && npm run start`.

## What's Left To Do

- [ ] Replace placeholder projects in `profile.ts` with real work
- [ ] Add real GitHub / LinkedIn / Instagram / email links in `socials`
- [ ] Wire the contact form in `Contact.tsx` to an actual backend (an API
      route + email service like Resend, or a form service like Formspree —
      intentionally left as a `TODO` in the code since no backend was
      specified)
- [ ] Add a real favicon / OG image to `public/`
