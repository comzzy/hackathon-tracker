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

Built fresh from the snow preview only (28 Nov 2026), replacing the earlier
dashboard-style build entirely. Pale snow white and icy blue-grey, black ink,
thin serif headings, one beige-tan accent taken from the coat in the hero
image. A single quiet column, hairlines instead of cards, plain text instead
of badges and pills. The hero is `assets/hero.svg` — the same snowy
landscape, with a man in a beige coat in the same position, and no text on
the image at all. All copy on the site is about the Hackathon Tracker.

The logo is `assets/logo.svg` — a small hand-drawn mark of a figure walking
across the snow under two stars, next to the full "Hackathon Tracker"
wordmark in serif. No initials box. It is also the site favicon.

The page is deliberately still: one gentle fade-in on load and a single
countdown line that ticks once a second. No snowfall, no ticker, no
parallax, no scroll-reveal. `prefers-reduced-motion` turns the fade off.

Nothing is truncated or clipped on desktop or mobile: every heading, entry,
prize, date, countdown and control wraps in full — no ellipsis, no
line-clamp, no cut-off entries. Layout is tested at desktop and mobile widths.

## What it does

- **23 opportunities** with a live countdown to the next deadline, grouped by month
  (November 2026, December 2026, January 2027).
- **Plain urgency** — each entry says in words how long is left, or how long
  overdue it is; overdue entries are marked in red, nothing else is coloured.
- **Two views** — a month-grouped list and a week-grouped timeline.
- **Filters** — shortlist / open / building / submitted / decided / registration
  closed, plus a deadline window (next 7, 14, 30 days, overdue, past) and search
  across names, hosts, tracks and notes. `/` focuses the search field.
- **Per-hackathon progress** — status (tracking → building → submitted →
  accepted / not selected / skipped), a shortlist save, free-text notes, and a
  manual "registration closed" override. Everything is saved to `localStorage`
  in the browser.
- **Exports** — copy the whole list as a Markdown checklist, download the tracker
  as JSON, re-import it on another machine, and download `.ics` calendar events
  for every deadline (plus the HARBOR registration cutoff and event end).

## Editing the list

All data lives in the `HACKATHONS` array at the top of `tracker.js`. Add or
correct an entry there and everything else — counts, countdowns, exports —
recomputes automatically.

## Keeping deadlines fresh

Deadlines used to be checked by hand. `npm run scrape-deadlines` re-checks
every listing page and updates `tracker.js` only when it finds a deadline
it is confident about:

```bash
npm run scrape-deadlines            # fetch, compare, apply confident changes
npm run scrape-deadlines -- --dry-run   # report only, change nothing
```

How it decides, in `scripts/scrape-deadlines.mjs` (Node, no new dependencies):

- **JSON-LD structured data first** — an Event/Hackathon `endDate` on the
  listing page. The date is taken exactly as written in the page's own
  timezone (Dec 8 21:00 EST stays Dec 8 — it is never converted to UTC).
- **Labelled deadline text next** — e.g. "Submissions close on 2 December
  2026", "Deadline 9 December, 23:59 UTC", "complete the submission form
  by … on December 12, 2026". The label has to be there; a bare date on
  a page is never enough.
- **It never guesses.** If no parser finds a labelled or structured
  deadline, the entry stays manual and its date is left untouched.
- **It never overwrites on a timezone wobble.** DoraHacks stores its
  `endDate` in UTC, so a 1-day difference there is usually the
  organiser's local date (Cortensor: the page says Dec 19 07:59 UTC,
  which is Dec 18 23:59 in UTC-8 — the tracker's Dec 18). A DoraHacks
  date that differs is flagged for a human to check, never auto-applied.

Last run (1 Dec 2026): 16 of 23 deadlines confirmed against their listing
pages, 0 changed, 1 flagged (Cortensor, see above), 6 still manual —
Binance (bot protection), Tari (forum thread, no deadline on the page),
Base44 (accelerator, no single deadline), OMdot, CLAY and Dubai (no
deadline published on their pages). The full per-hackathon report is in
`scripts/scrape-report.json`.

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
- `tracker.css` — tracker styles, snow palette, desktop + mobile
- `tracker.js` — list data, countdowns, filters, persistence, exports
- `assets/hero.svg` — hero image: man in a beige coat in the snow, no text (SVG wrapper embedding the photo)
- `assets/logo.svg` — the tracker logo: walking figure, horizon, stars
- `build.mjs` — copies the tracker files into `public/` for deployment
- `scripts/scrape-deadlines.mjs` — re-checks every listing page and updates
  `tracker.js` only on a confident deadline change (`npm run scrape-deadlines`);
  per-hackathon results in `scripts/scrape-report.json`
- `server.mjs` — local static server for `public/` (`npm run dev`)
- `vercel.json` — Vercel build/output settings
