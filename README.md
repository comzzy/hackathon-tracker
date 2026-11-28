# CyOps motion experience

A dependency-free, 32-second motion-led product experience built around CyOps' core capabilities:

- Ask CyOps in natural language
- Reusable skills for repeatable work
- Parallel agents and task progress
- Scheduled background work
- GitHub, Vercel, file, shell, and git integrations
- An isolated project workspace
- Human approval before external actions
- An original generated score and interface sound effects

## Run locally

```bash
npm run dev
```

Then open `http://127.0.0.1:4173`.

Use the bottom timeline to jump between scenes. Press **Space** to play or pause, use the arrow keys to seek, and press **S** to toggle sound. Audio begins only after a user gesture, as required by browser autoplay policies.

The experience is entirely self-contained and uses system fonts, CSS/SVG visuals, and the Web Audio API. It does not use the reference video or its assets.

---

# Hackathon Tracker — Nov 2026 → Jan 2027

A dependency-free tracker for every hackathon and builder opportunity in the
Nov 2026 → Jan 2027 window. It is served by the same static site as the motion
experience, so there is no build step and no dependencies.

Open it at `http://127.0.0.1:4173/hackathons.html`, or click **Tracker** in the
top bar of the motion experience.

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
(`public/index.html`). The CyOps motion experience stays in the repo but is not
published — add it back to `FILES` in `build.mjs` if you want it live again.

Note: the team-scoped alias `hackathon-tracker-kane-08c1.vercel.app` sits behind
the team's Vercel Authentication, so the personal alias above is the one to share.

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

- `hackathons.html` — the tracker page
- `tracker.css` — tracker styles
- `tracker.js` — list data, countdowns, filters, persistence, exports
