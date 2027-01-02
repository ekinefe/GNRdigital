# Brand

GNRdigital is my personal brand, not a studio. **GNR** comes from my surname (Gungor); **digital** is what I make with it. The About page says this in the first person (`about.nameStory` in `shared/content/about.js`).

## Lockup
- **GNR** in extra-bold, **digital** in light, a pink `_` cursor, and a small pink `v2` tag. Monospace (JetBrains Mono).
- Component: `shared/ui/Wordmark.jsx` (header). Text values live in `shared/config/brand.js`.
- Mark (`shared/ui/gnrMark.js`): `GNR` in JetBrains Mono ExtraBold, the same font and weight as the wordmark's bold GNR (outlines turned into a path, so no font is needed), in a thin light frame on a solid black square, so it has the same contrast on dark and light surfaces. Used as the favicon (`public/favicon.svg`, kept in sync by `gnrMark.test.js`) and in the middle of the QR on `/card/share`, where it stays light on black in "Light QR" too. Checked at 16, 32 and 128 px; the full word does not fit at 16 px, so the mark is GNR only.
- Social image: `public/og.png` (1200x630). Source is `scripts/og/og.html`; regenerate with `bash scripts/og/make-og.sh` (needs Chrome). Its URL follows `brand.publicUrl` through `%BRAND_URL%` in `index.html`. Each project has its own picture in `public/og/`, shown when its link is shared; run `node scripts/og/make-project-og.mjs` after adding a project or changing its name or summary.
- Colors come from the Tailwind tokens (`cyber-text`, `cyber-pink`, `cyber-cyan`), never hard-coded in components.

## Tagline options
1. **Small, reliable tools.** (in use: `brand.tagline`, shown on the social image)
2. Tools that remove manual steps.
3. GNR, made digital.

To switch, change `brand.tagline` and the text in `scripts/og/og.html`, then regenerate the image.

## Domain and handles (checked 2026-10-16, indicative only)
| Name | Status |
|---|---|
| gnrdigital.com | Registered (Hostinger) and parked. Not verified whether it is mine. |
| gnrdigital.io, .pl, .net | WHOIS shows no registration |
| gnrdigital.dev, .app | WHOIS gave no answer; check at a registrar |
| github.com/gnrdigital | 404 (free) |
| x.com/gnrdigital | 404 for logged-out visitors, which is not proof it is free |

## The old name
The rename away from GNRHUB is done in the UI. Two real URLs still contain the old name until the matching tickets land: the GitHub repo `ekinefe/GNRHUB_` (rename in GNR-2) and the live URL `gnrhub.pages.dev` (new domain in GNR-17). Both are single values in `shared/config/profile.js` and `shared/config/brand.js`.

## Typography

- **One face for the whole site: JetBrains Mono** (Tailwind `font-sans` and `font-mono` are both it). That is the terminal look.
- **Space Grotesk** is self-hosted and exposed as `font-display` for big headings, but no page uses it yet. Using it is a design choice for later, not a bug.
- Both are self-hosted woff2 from `frontend/public/fonts/` (SIL Open Font License), `font-display: swap`, latin and latin-ext only. No request goes to Google Fonts (a test checks `index.html`). The main font is preloaded; font files are cached for a year, so **rename a file when you change a font**.
- The type scale is Tailwind's, listed in `src/shared/config/typeScale.js` and shown on `/design`.

## Design rules

The look is quiet: a plain near-black background, one monospace typeface, one pink accent, and real screenshots. The terminal shows only in the wordmark, in the pink `>` before the name on Home and in the ASCII donut there. These rules keep new work in that look. If a rule and a good idea disagree, change the rule here in the same PR.

**Decoration that says nothing is not used:** status dots and pill badges, fake prompts and paths (`root@...`, `/projects/featured`), `//` and `>` in front of text (except the name on Home), glows and gradient lines, capitals with wide letter-spacing, typed-in headings, a "LIVE" label on everything, rows of big numbers in boxes.

### Colour
- Only tokens: Tailwind `cyber-*` classes (`text-cyber-pink`), never a hex in a component. The one file allowed raw colours is `shared/config/tokens.js` (canvas drawing and the accent preview dots); a test enforces it.
- **One accent per screen.** `cyber-pink` is the accent and the accent switcher (pink, cyan, amber, green) remaps it, so anything that should follow the chosen accent uses `cyber-pink`. `cyber-cyan` is the quiet second colour (labels, links in running text); status colours (`active`, `beta`, `offline`) only mean status.
- Text on the dark background must pass WCAG AA (4.5:1). Muted text is the lowest allowed grey. Borders are decoration and never carry meaning alone.

### Type
- JetBrains Mono everywhere (see Typography above). Sizes come from the Tailwind scale in `typeScale.js`; do not invent pixel sizes except for decorative ASCII.
- Body line length stays under about 80 characters (`max-w-lg` to `max-w-2xl` on paragraphs). Headings, buttons and labels are in sentence case and shown as written.

### Layout
- The background is plain near-black (no grid or pattern; the grid was removed). Do not put a box or bordered column around page content; `PageShell` is just a centred container.
- Width: every page uses `PageShell`, which has one width (`max-w-screen-2xl`, 1536px), the same as the header and footer, so the content always lines up with the logo. Text-heavy content keeps its line length inside it (`max-w-2xl` to `max-w-4xl`), left-aligned. Gutters are `px-4` on phones and `md:px-10` above.
- Page top: every page except Home starts with `PageHeader` (`shared/layout/PageHeader.jsx`): the page name and an optional line under it. Do not write a page `<h1>` by hand.
- A project page (`/projects/:id`) must say more than its card: the card has the summary and two or three points, the page has the story, how it works, decisions, limits and more pictures. The long text lives in `shared/content/projectDetails.js` and never repeats the card (a test checks it). Wide screens put the section heading on the left and the text on the right.
- **Easy to read:** running text is at least `text-base` (16px) in `text-cyber-text`; `text-sm` and muted grey are for side notes only. Lists of sentences have real bullets. A project shown anywhere has a visible "See details" that leads to its own page.
- Sections inside a page use `SectionHeading` (`shared/ui/SectionHeading.jsx`): a title and an optional action on the right.
- Sections are separated by space and, at most, one thin rule (`border-t border-cyber-border`). Cards (`border border-cyber-border`) are for things that are really separate items such as a project, not for every group of text.
- Mobile first: no horizontal scroll from 320px up. Long unbroken headings use `[overflow-wrap:anywhere]`.

### Motion and effects
- Motion is rare and means something. The Home donut and the small ALLOY logo on its project card (`logo.motion`, with a still version for reduced effects) and the row of selected projects on Home (one card every 3.5 seconds; it waits under the mouse or keyboard focus and has a pause button) are the only things that keep moving by themselves (the internship counts on Home count up once); everything else moves only in answer to the visitor (hover, focus, open, copy).
- Always go through `shared/config/effects.js`; respect the OS setting and the footer "Reduce effects" switch. Use the duration tokens (`duration-fast`, `-base`, `-slow`). Heavy effects sit in `SceneBoundary` and stop off screen or in a hidden tab. More in `docs/architecture.md` (Motion rules).
- ASCII art is decorative: `aria-hidden`, never the only place something is said, and limited to the places in `docs/ascii.md` (the Home donut, the 404 and empty states, and two loading patterns that exist only while something loads). The scanline overlay is a visitor choice, off by default.

### Components and states
- Build from `shared/ui` (`CyberButton`, `Input`, `Modal`, `Tabs`, `Toast`...). If a variant is missing, add it there and show it on `/design`; do not restyle in a page.
- Every interactive element has a visible focus ring (`focus-visible:ring-2 focus-visible:ring-cyber-cyan`), a hit area of at least 40px on touch screens, and a state for hover, disabled, error and empty.
- Icons are `lucide-react` at `w-4 h-4` inside buttons; an icon alone needs an `aria-label`.

### Content
- Plain words, active voice, honest status: a project that is not live says "Coming soon" or "On hold" (a live one says nothing) and has no link. Errors say what happened and what to do. Personal details and public URLs live once in `shared/config/profile.js` and `brand.js`.

### Checking a change
1. `npm run lint && npm run test:unit && npm run build && npm run check:bundle` (bundle budget 220 kB gzip of first-load JS).
2. Look at it: `npm run dev`, then at least 1920 and 390 pixels wide, with Reduce effects on and off.
3. New colour pairs go through the contrast numbers above; new components get a test and a place on `/design`.
