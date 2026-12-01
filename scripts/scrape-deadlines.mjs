/**
 * scrape-deadlines.mjs — keep the Hackathon Tracker deadlines fresh.
 *
 * The tracker data lives in the HACKATHONS array in tracker.js and was
 * entered by hand. This script re-checks each entry's listing page and
 * updates tracker.js only when it finds a deadline it is confident about.
 *
 * Usage:
 *   npm run scrape-deadlines            # fetch, compare, apply confident changes
 *   npm run scrape-deadlines -- --dry-run   # report only, change nothing
 *
 * How a date is trusted (in priority order):
 *   1. JSON-LD structured data on the listing page: an Event/Hackathon
 *      with an endDate. The date is taken exactly as written in the
 *      page's own timezone (e.g. "2026-12-08T21:00:00.000-05:00" means
 *      Dec 8, the organiser's local date — it must NOT be converted to
 *      UTC, or Dec 8 21:00 EST would wrongly become Dec 9).
 *   2. Labelled deadline text on the page, e.g. "Submissions close on
 *      2 December 2026", "Deadline 9 December, 23:59 UTC", "complete the
 *      submission form by … on December 12, 2026". The label has to be
 *      present — a bare date on the page is never enough.
 *
 * What it will NOT do:
 *   - Guess. If no parser finds a labelled/structured deadline, the
 *     entry is reported "unscraped" and its date is left untouched.
 *   - Overwrite on a timezone wobble. DoraHacks stores endDate in UTC,
 *     so a 1-day difference there is usually the organiser's local
 *     date (e.g. Cortensor: page says Dec 19 07:59 UTC, which is
 *     Dec 18 23:59 in UTC-8 — the tracker's Dec 18). A DoraHacks date
 *     that differs from the tracker is flagged for a human to check,
 *     never auto-applied.
 *   - Change anything else: no new/removed entries, no prize, note,
 *     hero, design or localStorage changes.
 *
 * Output: scripts/scrape-report.json — one row per hackathon with the
 * scraped date (if any), the current date, the outcome and the evidence.
 * The script is polite: one request per listing, a browser user-agent
 * (several of these sites block plain curl), a 20s timeout, and a short
 * pause between requests.
 */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const TRACKER_JS = join(root, "tracker.js");
const REPORT_JSON = join(root, "scripts", "scrape-report.json");

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
const DRY_RUN = process.argv.includes("--dry-run");
const PAUSE_MS = 600;

/* ------------------------------------------------------------------ dates */

const MONTHS = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  jan: 1, feb: 2, mar: 3, apr: 4, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

function iso(y, m, d) {
  const yy = Number(y);
  const mm = Number(m);
  const dd = Number(d);
  if (yy < 2026 || yy > 2027 || mm < 1 || mm > 12 || dd < 1 || dd > 31) return null;
  const check = new Date(Date.UTC(yy, mm - 1, dd));
  if (check.getUTCFullYear() !== yy || check.getUTCMonth() + 1 !== mm || check.getUTCDate() !== dd) return null;
  return `${yy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
}

/** "December 4, 2026" / "4 December 2026" / "Dec 11" (assumes 2026) / "2 December 2026" */
function parseMonthNameDate(text, fallbackYear = 2026) {
  if (!text) return null;
  let m = text.match(/([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/);
  if (m) return iso(m[3], MONTHS[m[1].toLowerCase()], m[2]);
  m = text.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+),?\s+(\d{4})/);
  if (m) return iso(m[3], MONTHS[m[2].toLowerCase()], m[1]);
  m = text.match(/([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?/);
  if (m) return iso(fallbackYear, MONTHS[m[1].toLowerCase()], m[2]);
  m = text.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)/);
  if (m) return iso(fallbackYear, MONTHS[m[2].toLowerCase()], m[1]);
  return null;
}

/** "2026-12-04", "2026/12/06", "2026.12.21" */
function parseNumericDate(text) {
  if (!text) return null;
  const m = text.match(/(\d{4})[\/\-.](\d{2})[\/\-.](\d{2})/);
  return m ? iso(m[1], m[2], m[3]) : null;
}

function dayDiff(a, b) {
  return Math.round((new Date(a) - new Date(b)) / 86400000);
}

/* ------------------------------------------------------- tracker.js parsing */

function loadHackathons() {
  const src = readFileSync(TRACKER_JS, "utf8");
  const start = src.indexOf("const HACKATHONS = [");
  if (start < 0) throw new Error("HACKATHONS array not found in tracker.js");
  const open = src.indexOf("[", start);
  // Find the matching close bracket for the array literal.
  let depth = 0;
  let inStr = null;
  let esc = false;
  let end = -1;
  for (let i = open; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'") inStr = ch;
    else if (ch === "[") depth++;
    else if (ch === "]") {
      depth--;
      if (depth === 0) { end = i; break; }
    }
  }
  if (end < 0) throw new Error("Could not find the end of the HACKATHONS array");
  const arrayText = src.slice(open, end + 1);
  // The array is a plain data literal (objects, strings, numbers, booleans).
  const items = new Function(`return (${arrayText})`)(); // eslint-disable-line no-new-func
  return { src, items, arrayStart: open, arrayEnd: end };
}

function applyDateChange(src, id, newDate) {
  // Replace the date: "..." line inside the entry with this id only.
  const idRe = new RegExp(`\\bid:\\s*${id}\\b`);
  const idAt = src.search(idRe);
  if (idAt < 0) throw new Error(`Entry id ${id} not found in tracker.js`);
  const blockEnd = src.indexOf("},", idAt);
  const block = src.slice(idAt, blockEnd < 0 ? idAt + 2000 : blockEnd);
  const dateRe = /date:\s*"(\d{4}-\d{2}-\d{2})"/;
  const m = block.match(dateRe);
  if (!m) throw new Error(`No date field found for entry id ${id}`);
  return src.slice(0, idAt) + block.replace(dateRe, `date: "${newDate}"`) + src.slice(blockEnd < 0 ? idAt + 2000 : blockEnd);
}

/* ------------------------------------------------------------------ fetch */

async function fetchPage(url) {
  // Devpost (and some others) 403 when the request carries a browser-style
  // Accept header, but answer fine with just a browser user-agent — so send
  // only that. One retry, in case a block is transient.
  for (let attempt = 1; attempt <= 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(url, {
        headers: { "user-agent": UA },
        redirect: "follow",
        signal: controller.signal,
      });
      const body = await res.text();
      if ((res.status === 403 || res.status === 429) && attempt === 1) {
        await sleep(2000);
        continue;
      }
      return { status: res.status, body };
    } catch (error) {
      if (attempt === 1) {
        await sleep(2000);
        continue;
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error("fetch failed after retry");
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------------------------------------------- parsers */

/** All JSON-LD blocks on the page, flattened (handles @graph and arrays). */
function jsonLdBlocks(html) {
  const out = [];
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1]);
      const push = (node) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) return node.forEach(push);
        out.push(node);
        if (Array.isArray(node["@graph"])) node["@graph"].forEach(push);
      };
      push(parsed);
    } catch {
      // Malformed JSON-LD — ignore this block, other parsers may still work.
    }
  }
  return out;
}

/**
 * Parser 1 — JSON-LD Event endDate.
 * Returns { date, confident, utc } where `utc` is true when the endDate
 * carries no timezone offset of its own (a trailing Z), i.e. the date is
 * a UTC date and the organiser's local date may be a day earlier.
 */
function parseJsonLdEvent(html) {
  for (const node of jsonLdBlocks(html)) {
    const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
    if (!types.some((t) => t === "Event" || t === "Hackathon")) continue;
    if (!node.endDate) continue;
    const date = parseNumericDate(String(node.endDate));
    if (!date) continue;
    const utc = /Z$/.test(String(node.endDate).trim());
    return { date, confident: true, utc, evidence: `JSON-LD Event endDate ${node.endDate}` };
  }
  return null;
}

/** Parser 2 — Dev3pack-style FAQ: the answer to "What's the submission deadline?" */
function parseFaqDeadline(html) {
  for (const node of jsonLdBlocks(html)) {
    const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
    if (!types.includes("FAQPage")) continue;
    const entities = node.mainEntity || [];
    for (const q of Array.isArray(entities) ? entities : [entities]) {
      if (!q || !/submission deadline/i.test(q.name || "")) continue;
      const answer = q.acceptedAnswer?.text || "";
      // "The hackathon runs 27 to 29 November 2026." — the last date is the deadline.
      const dates = [...answer.matchAll(/(\d{1,2})\s+(?:to\s+)?(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/g)];
      if (dates.length) {
        const last = dates[dates.length - 1];
        const date = iso(last[4], MONTHS[last[3].toLowerCase()], last[2]);
        if (date) return { date, confident: true, utc: false, evidence: `FAQ answer: "${answer.slice(0, 120)}"` };
      }
      const single = parseMonthNameDate(answer);
      if (single) return { date: single, confident: true, utc: false, evidence: `FAQ answer: "${answer.slice(0, 120)}"` };
    }
  }
  return null;
}

/** Parser 3 — labelled deadline text. Each pattern needs its label. */
const LABELLED_PATTERNS = [
  {
    name: "Submissions close on D Month YYYY",
    re: /Submissions close on\s+(\d{1,2}\s+[A-Za-z]+\s+\d{4})/i,
    parse: (m) => parseMonthNameDate(m[1]),
  },
  {
    name: "Submissions close Mon D, HH:MM UTC",
    re: /Submissions close\s+([A-Za-z]+\s+\d{1,2}),?\s+\d{1,2}:\d{2}\s+UTC/i,
    parse: (m) => parseMonthNameDate(m[1]),
  },
  {
    name: "Deadline D Month, HH:MM UTC",
    re: /Deadline\s+(\d{1,2}\s+[A-Za-z]+),?\s+\d{1,2}:\d{2}\s+UTC/i,
    parse: (m) => parseMonthNameDate(m[1]),
  },
  {
    name: "submission deadline (Month D)",
    re: /submission deadline\s*\(([^)]+)\)/i,
    parse: (m) => parseMonthNameDate(m[1]),
  },
  {
    name: "YYYY.MM.DD HH:MM Submission Deadline",
    re: /(\d{4}[./]\d{2}[./]\d{2})(?:\s+\d{1,2}:\d{2})?\s+Submission Deadline/i,
    parse: (m) => parseNumericDate(m[1]),
  },
  {
    name: "YYYY/MM/DD Project Submission Deadline",
    re: /(\d{4}\/\d{2}\/\d{2})\s+Project Submission Deadline/i,
    parse: (m) => parseNumericDate(m[1]),
  },
  {
    name: "complete the submission form by … on Month D, YYYY",
    re: /complete the submission form by[^.]{0,120}?on\s+([A-Za-z]+\s+\d{1,2},\s+\d{4})/i,
    parse: (m) => parseMonthNameDate(m[1]),
  },
  {
    name: "You have until Weekday, Month D, YYYY",
    re: /You have until\s+(?:<[^>]+>)?\s*([A-Za-z]+,\s+[A-Za-z]+\s+\d{1,2},\s+\d{4})/i,
    parse: (m) => parseMonthNameDate(m[1]),
  },
];

function parseLabelledText(html) {
  // Strip tags so patterns match the words people actually see, but keep
  // the text inside <script> blocks: Next.js-style sites (QoreChain)
  // carry their real copy as embedded JSON, and that is where their
  // labelled deadline lives. The patterns are strict (label + date),
  // so stray dates elsewhere in the page cannot match.
  const text = html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\\"/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
  for (const pattern of LABELLED_PATTERNS) {
    const m = text.match(pattern.re);
    if (!m) continue;
    const date = pattern.parse(m);
    if (!date) continue;
    return { date, confident: true, utc: false, evidence: `${pattern.name}: "${m[0].slice(0, 120)}"` };
  }
  return null;
}

/** Run the parsers for one entry. Returns a result object, never throws. */
async function scrapeOne(entry) {
  const base = {
    id: entry.id,
    name: entry.name,
    url: entry.url,
    currentDate: entry.date,
    scrapedDate: null,
    parser: null,
    status: "unscraped",
    reason: "",
    evidence: "",
  };
  let page;
  try {
    page = await fetchPage(entry.url);
  } catch (error) {
    return { ...base, reason: `fetch failed: ${error.name === "AbortError" ? "timed out after 20s" : error.message}` };
  }
  if (page.status !== 200) {
    return { ...base, reason: `HTTP ${page.status} — site blocked the request, stays manual` };
  }
  if (!page.body || page.body.length < 1000) {
    return { ...base, reason: `HTTP 200 but only ${page.body.length} bytes — likely a bot wall, stays manual` };
  }

  const found =
    parseJsonLdEvent(page.body) ||
    parseFaqDeadline(page.body) ||
    parseLabelledText(page.body);

  if (!found) {
    return { ...base, reason: "no structured or labelled deadline found on the page — stays manual" };
  }

  const result = {
    ...base,
    scrapedDate: found.date,
    parser: found.confident ? (found.utc ? "json-ld-event-utc" : "json-ld-event") : "labelled-text",
    evidence: found.evidence,
  };
  // Labelled-text results are already marked confident above; keep the
  // parser name honest.
  if (found.evidence.startsWith("FAQ")) result.parser = "faq-deadline";
  else if (!found.utc && !/JSON-LD/.test(found.evidence)) result.parser = "labelled-text";
  else if (found.utc) result.parser = "json-ld-event-utc";
  else result.parser = "json-ld-event";

  if (found.date === entry.date) {
    return { ...result, status: "confirmed", reason: "scraped date matches the tracker" };
  }
  if (found.utc) {
    // DoraHacks-style UTC endDate: a 1-day difference is almost always
    // the organiser's local timezone, not a moved deadline. Flag it.
    return {
      ...result,
      status: "flagged",
      reason: `scraped ${found.date} (UTC) differs from tracker ${entry.date} — likely a timezone difference, not auto-applied; check by hand`,
    };
  }
  return {
    ...result,
    status: "changed",
    reason: `confident scraped date ${found.date} differs from tracker ${entry.date}`,
  };
}

/* -------------------------------------------------------------------- main */

async function main() {
  const { src, items } = loadHackathons();
  console.log(`Scraping ${items.length} listing pages${DRY_RUN ? " (dry run — no changes)" : ""}…\n`);

  const results = [];
  for (const entry of items) {
    const result = await scrapeOne(entry);
    results.push(result);
    const mark =
      result.status === "confirmed" ? "✓" :
      result.status === "changed" ? "✎" :
      result.status === "flagged" ? "⚑" : "–";
    console.log(
      `${mark} #${String(result.id).padStart(2, "0")} ${result.name}\n` +
      `    tracker ${result.currentDate} · scraped ${result.scrapedDate || "—"} (${result.parser || "none"}) · ${result.status} — ${result.reason}`,
    );
    await sleep(PAUSE_MS);
  }

  const changed = results.filter((r) => r.status === "changed");
  const flagged = results.filter((r) => r.status === "flagged");
  const confirmed = results.filter((r) => r.status === "confirmed").length;
  const unscraped = results.filter((r) => r.status === "unscraped").length;

  let newSrc = src;
  if (!DRY_RUN && changed.length) {
    for (const row of changed) {
      newSrc = applyDateChange(newSrc, row.id, row.scrapedDate);
    }
    writeFileSync(TRACKER_JS, newSrc);
    console.log(`\nUpdated tracker.js: ${changed.map((r) => `#${r.id} ${r.currentDate} → ${r.scrapedDate}`).join(", ")}`);
  } else if (changed.length) {
    console.log(`\nDry run: would update ${changed.length} date(s), tracker.js untouched.`);
  }

  const report = {
    generatedAt: new Date().toISOString(),
    dryRun: DRY_RUN,
    summary: {
      total: results.length,
      confirmed,
      changed: changed.length,
      flagged: flagged.length,
      unscraped,
    },
    results,
  };
  mkdirSync(dirname(REPORT_JSON), { recursive: true });
  writeFileSync(REPORT_JSON, JSON.stringify(report, null, 2) + "\n");

  console.log(
    `\nDone: ${confirmed} confirmed, ${changed.length} changed, ${flagged.length} flagged, ${unscraped} unscraped.`,
  );
  console.log(`Report: scripts/scrape-report.json`);
  if (flagged.length) {
    console.log(`Flagged for a human to check: ${flagged.map((r) => `#${r.id} ${r.name}`).join(", ")}`);
  }
}

main().catch((error) => {
  console.error(`scrape-deadlines failed: ${error.message}`);
  process.exit(1);
});
