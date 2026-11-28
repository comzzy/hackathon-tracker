# Hackathon Tracker — Nov 2026 → Jan 2027

A dependency-free tracker for every hackathon and builder opportunity in the
Nov 2026 → Jan 2027 window.

## Run locally

```bash
npm run dev
```

Then open `http://127.0.0.1:4173` — the tracker is the site root.

## Deploy

The tracker is live and the repo is wired to Vercel, so every push to `main`
redeploys it.

- **Live tracker** — https://hackathon-tracker-zeta.vercel.app/
- **Source** — https://github.com/comzzy/hackathon-tracker
- **Vercel project** — `hackathon-tracker` (kane team), linked to the repo with
  the production branch `main`

`vercel.json` sets the build to `node build.mjs` with the output directory
`public`, so Vercel builds the same static bundle that `npm run build`
produces locally. `build.mjs` publishes the tracker as the site root
(`public/index.html`).

Note: the team-scoped alias `hackathon-tracker-kane-08c1.vercel.app` sits behind
the team's Vercel Authentication, so the personal alias above is the one to share.

## Design

Rebuilt end to end from the snow preview (28 Nov 2026): pale snow white and
icy blue-grey, black ink, thin serif headings, and a single beige-tan accent
taken from the coat in the hero image. The hero is `assets/hero.svg` — the
same snowy landscape, with a man in a beige coat in the same position, and no
text on the image at all. All copy on the site is about the Hackathon Tracker.

Motion runs end to end, never as decoration on a static page: falling snow,
a slow Ken Burns drift and scroll parallax on the hero, twinkling sparkles,
a scrolling deadline ticker, a live per-second countdown, scroll-reveal
sections, staggered card entrances, animated pipeline bars, and hover lift
on cards and buttons. `prefers-reduced-motion` turns it all off. The hero
image is stored as `assets/hero.svg` — an SVG wrapper embedding the
generated photo — because the GitHub connector only pushes text files.

Nothing is truncated or clipped on desktop or mobile: every heading, card,
prize, date, countdown and button wraps in full — no ellipsis, no
line-clamp, no cut-off cards. Layout is tested at desktop and mobile widths.

## What it does

- **23 opportunities** with a live countdown to each deadline, grouped by month
  (November 2026, December 2026, January 2027).
- **Urgency colouring** — red for overdue, amber for today, blue inside 3 days,
  cyan inside a week, violet inside a month.
- **Two views** — a month-grouped list and a week-grouped timeline.
- **Filters** — shortlist / open / building / submitted / decided / registration
  closed, plus a deadline window (next 7, 14, 30 days, overdue, past) and search
  across names, hosts, tracks and notes. `/` focuses the search field.
- **Per-hackathon progress** — status (tracking → building → submitted →
  accepted / not selected / skipped), a shortlist star, free-text notes, and a
  manual "registration closed" override. Everything is saved to `localStorage`
  in the browser.
- **Exports** — copy the whole list as a Markdown checklist, download the tracker
  as JSON, re-import it on another machine, and download `.ics` calendar events
  for every deadline (plus the HARBOR registration cutoff and event end).

## Editing the list

All data lives in the `HACKATHONS` array at the top of `tracker.js`. Add or
correct an entry there and everything else — counts, countdowns, exports —
recomputes automatically.

```js
{
  id: 24,
  name: "Example Hackathon",
  host: "Example Org",
  date: "2027-02-04",             // deadline, YYYY-MM-DD
  approx: true,                   // true when the real date is unconfirmed
  dateNote: "EST",                // optional clarifier
  url: "https://example.com",
  tags: ["Agents"],
  prize: "$10,000 prize pool",
  reg: { deadline: "2027-01-20" }, // registration cutoff
  note: "Anything worth remembering",
}
```

## Files

- `hackathons.html` — the tracker page (published as the site root)
- `tracker.css` — tracker styles, snow palette, motion, desktop + mobile
- `tracker.js` — list data, countdowns, filters, persistence, exports, motion
- `assets/hero.svg` — hero image: man in a beige coat in the snow, no text (SVG wrapper embedding the photo)
- `build.mjs` — copies the tracker files into `public/` for deployment
- `server.mjs` — local static server for `public/` (`npm run dev`)
- `vercel.json` — Vercel build/output settings
