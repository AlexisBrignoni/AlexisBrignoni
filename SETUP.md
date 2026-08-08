# Career site — setup & authoring guide

A statically-exported Next.js site, designed to be edited as **content, not code**.
Almost everything you need to change lives in `src/content/`.

> The root `README.md` is your GitHub *profile* README (it renders on
> github.com/AlexisBrignoni). It is deliberately left alone — don't replace it
> with these instructions.

---

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export -> out/
npm run typecheck
```

---

## What to edit, in priority order

| # | File | What it controls |
|---|------|------------------|
| 1 | `src/content/site.ts` | Name, role, **tagline**, bio, email, domain, résumé path, social links, JSON-LD |
| 2 | `src/content/work.ts` | Case studies (each becomes `/work/<slug>`) |
| 3 | `src/content/experience.ts` | Job history + capability groups + hero marquee |
| 4 | `src/content/credentials.ts` | Education, certifications, speaking, testimonials |
| 5 | `src/app/about/page.tsx` | The long-form About copy and the three "How I work" principles |

Every placeholder is marked `TODO(alexis)`. To find what's left:

```bash
grep -rn "TODO(alexis)" src/
```

**Empty arrays hide their section.** Certifications, speaking, and testimonials
all disappear cleanly if you delete their stub entries — better to show nothing
than to pad.

---

## Assets to drop in

| Path | What | Notes |
|------|------|-------|
| `public/images/portrait.jpg` | Portrait, 3:4 | Then set `src` on the `ImagePlate` in `intro.tsx` / `about/page.tsx` |
| `public/images/work/*.jpg` | Case study covers, 3:2 | Set `coverImage` + `coverAlt` in `work.ts` |
| `public/resume/alexis-brignoni-resume.pdf` | Résumé | Or set `site.resumeUrl = null` to hide every résumé button |
| `public/og.png` | Social card, 1200×630 | What shows when your link is pasted into Slack or LinkedIn |
| `public/favicon.ico` | Favicon | |

Images ship unoptimized (static export has no image server), so compress
before committing — aim under ~300 KB each.

---

## Deploying to Cloudflare

1. Put your domain's DNS on Cloudflare (if it isn't already).
2. Uncomment and fill in the `routes` block in `wrangler.jsonc` with your apex
   and `www` hostnames.
3. Set `site.url` in `src/content/site.ts` to the same domain — it drives
   canonical URLs, the sitemap, and the JSON-LD.
4. Authenticate and ship:

```bash
npx wrangler login
npm run deploy        # builds, then uploads out/
```

`npm run preview` builds and serves it through Workers locally first.

**Or connect the repo instead** — in the Cloudflare dashboard, Workers &
Pages → Create → Connect to Git. Build command `npm run build`, output
directory `out`. That gives you deploy-on-push and preview URLs per branch.

---

## Design system

Change these and the whole site re-tones — that's the point of routing
everything through tokens.

- **Palette** — `src/app/globals.css`, the `:root` and `[data-theme="dark"]`
  blocks. Six semantic values: `--paper`, `--ink`, `--rule`, `--accent`, and
  their variants. The warmth in the neutrals is load-bearing; if you swap to a
  cool grey, the whole thing turns generic.
- **Type** — `src/lib/fonts.ts`. Instrument Serif (display only), Inter (body),
  JetBrains Mono (labels and metadata). The serif/mono pairing is the
  fashion-editorial and data halves talking to each other.
- **Scale** — the `@theme inline` block in `globals.css`. All fluid `clamp()`,
  so nothing needs per-breakpoint overrides.
- **Layout** — `grid-editorial` (12 columns). Sections span a *subset* of
  columns to create asymmetry; that asymmetry is what reads as designed
  rather than templated.

Reusable pieces live in `src/components/primitives.tsx` (`Container`,
`Section`, `Display`, `Eyebrow`, `Rule`, `Action`, `Tag`, `MetricBlock`,
`ImagePlate`) and `src/components/motion.tsx` (`Reveal`, `Marquee`).

`ImagePlate` renders a labelled hatched placeholder at the right aspect ratio
until you give it a real `src` — which is why the site looks intentional while
still empty.

---

## Still stubbed

These are scaffolded but not wired, by design:

- **Contact form delivery.** UI is complete; there's no backend. Two options
  documented at the top of `src/components/contact-form.tsx` — a form service
  (~10 min) or a Cloudflare Worker. Until then it tells the visitor to email
  you rather than silently swallowing the message.
- **Real content.** Every `TODO(alexis)`.
- **Images.** All plates are placeholders.
- **Analytics.** Nothing is tracked. Cloudflare Web Analytics is one snippet in
  `layout.tsx` if you want it.

---

## Accessibility & SEO — already handled

Skip link, focus-visible rings, `prefers-reduced-motion` honoured throughout,
semantic landmarks, `aria-live` on the form status, alt text plumbed through
`ImagePlate`. Reveal animations are progressive enhancement — with JS off,
everything is simply visible.

Per-page metadata via `src/lib/seo.ts`, plus `sitemap.xml`, `robots.txt`, Open
Graph/Twitter cards, and `Person` JSON-LD. That last one is what feeds the
Google panel when someone searches your name — which is the single
highest-intent visit this site will get.
