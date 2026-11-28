/**
 * Hackathon Tracker — Nov 2026 → Jan 2027
 * ---------------------------------------------------------------------------
 * Edit the HACKATHONS array below to add, remove or correct entries.
 * Everything else (counts, countdowns, filters, exports) is derived from it.
 *
 * Per-item fields:
 *   id       number   stable identifier (position in the list)
 *   name     string   title of the hackathon
 *   host     string   organiser / platform
 *   date     string   deadline as YYYY-MM-DD
 *   approx   boolean  true when the real date is not confirmed
 *   dateNote string   optional clarifier, e.g. "EST"
 *   url      string   listing
 *   tags     string[] searchable labels
 *   prize    string   optional prize pool
 *   reg      object   { deadline, closed, note } — registration information
 *   note     string   free-text remark shown on the card
 */

const HACKATHONS = [
  {
    id: 1,
    name: "MagicBlock — Solana Blitz V10",
    host: "MagicBlock",
    date: "2026-11-27",
    prize: "$1,000 USDC prize pool",
    url: "https://luma.com/hedv5sgh",
    tags: ["Solana", "Blitz", "Infrastructure"],
  },
  {
    id: 2,
    name: "Heads Up — Even Realities Hackathon",
    host: "Heads Up",
    date: "2026-11-29",
    prize: "$10,000 USDT + G2 glasses",
    url: "https://dorahacks.io/hackathon/even-realities/detail",
    tags: ["Even Realities", "Hardware", "Web3"],
  },
  {
    id: 3,
    name: "Dev3pack Global Hackathon",
    host: "Dev3pack",
    date: "2026-11-29",
    prize: "$10,000+ prize pool",
    url: "https://hack.dev3pack.xyz/",
    tags: ["Global", "Builders"],
  },
  {
    id: 4,
    name: "Tari November Build Contest",
    host: "Tari",
    date: "2026-11-30",
    prize: "1,750,000 XTM",
    url: "https://community.tari.com/t/november-build-contest-thread-mvp/520",
    tags: ["Tari", "Community", "Contest"],
  },
  {
    id: 5,
    name: "QoreChain — Build Before Q-Day",
    host: "QoreChain",
    date: "2026-12-02",
    prize: "$20,000 stablecoin",
    url: "https://build.qorechain.io/",
    tags: ["Q-Day", "Agents"],
  },
  {
    id: 6,
    name: "Kiroween Hackathon",
    host: "Kiroween",
    date: "2026-12-04",
    prize: "$100,000+ prize pool",
    url: "https://kiroween.devpost.com/",
    tags: ["Devpost", "Halloween"],
  },
  {
    id: 7,
    name: "Reactive Omni Buildathon",
    host: "Reactive",
    date: "2026-12-05",
    url: "https://dorahacks.io/hackathon/reactive-omni-buildathon/detail",
    tags: ["Reactive", "Omni"],
  },
  {
    id: 8,
    name: "MetaEarth — BEACON Hackathon",
    host: "MetaEarth",
    date: "2026-12-06",
    url: "https://www.mec.me/en-US/hackathon/beacon",
    tags: ["MetaEarth", "BEACON"],
    reg: { closed: true },
    note: "Registration closed Nov 13 · teams of 3–5 only.",
  },
  {
    id: 9,
    name: "Celo — Agents Open for Business",
    host: "Celo",
    date: "2026-12-07",
    prize: "$5,000",
    url: "https://www.loops.house/agents-open-for-business",
    tags: ["Celo", "Agents"],
  },
  {
    id: 10,
    name: "Reddit — Game of the Day Hackathon",
    host: "Reddit",
    date: "2026-12-08",
    prize: "$35,000 prize pool",
    url: "https://redditgameofday2026.devpost.com/",
    tags: ["Reddit", "Games", "Devpost"],
  },
  {
    id: 11,
    name: "Binance Wallet × BNB Chain — Agent ID Hackathon",
    host: "Binance Wallet × BNB Chain",
    date: "2026-12-09",
    prize: "60,000 USDC",
    url: "https://www.binance.com/en-KZ/support/announcement/detail/95f5dbe0ea674a48a739b59e046648bf",
    tags: ["BNB Chain", "Agents", "Wallet"],
  },
  {
    id: 12,
    name: "Concordium — Trusted Agents Hackathon",
    host: "Concordium",
    date: "2026-12-09",
    prize: "3M CCD",
    url: "https://www.concordium.com/article/concordium-trusted-agents-hackathon-encode-club",
    tags: ["Concordium", "Agents", "Trusted"],
  },
  {
    id: 13,
    name: "Aevum Builder Challenge #1",
    host: "Aevum",
    date: "2026-12-11",
    prize: "$1,500 USDT",
    url: "https://qday.io/builder-challenge",
    tags: ["Q-Day", "Builders", "Challenge"],
  },
  {
    id: 14,
    name: "Gensyn — Agent Arena: Evidence Mining",
    host: "Gensyn",
    date: "2026-12-11",
    prize: "$7,250",
    url: "https://dorahacks.io/hackathon/delphi-agent-competition2/detail",
    tags: ["Gensyn", "Agents", "Arena"],
  },
  {
    id: 15,
    name: "Base44 Accelerator",
    host: "Base44",
    date: "2026-12-12",
    prize: "Up to $1M in perks — no cash pool",
    note: "Accelerator, not a hackathon — no cash prize.",
    url: "https://base44.com/accelerator",
    tags: ["Accelerator", "Equity", "Cohort"],
  },
  {
    id: 16,
    name: "Base — Stocks Maxxing Season",
    host: "Base",
    date: "2026-12-12",
    prize: "$100,000+ prize pool",
    url: "https://www.base.org/stocksmaxxing",
    tags: ["Base", "DeFi", "Trading"],
  },
  {
    id: 17,
    name: "QNX Global Hackathon",
    host: "QNX",
    date: "2026-12-15",
    prize: "$50,000+ prize pool",
    url: "https://qnx.devpost.com/",
    tags: ["QNX", "Industrial", "Global"],
  },
  {
    id: 18,
    name: "Gno.land — Gnome Tavern Hackathon",
    host: "Gno.land",
    date: "2026-12-18",
    url: "https://dorahacks.io/hackathon/gnome-tavern/detail",
    tags: ["Gno.land", "Agents", "Gnome"],
    prize: "$40,000 in GNOT",
    note: "Deadline Dec 18, 02:00 WAT · winners announced Dec 24.",
  },
  {
    id: 19,
    name: "Cortensor Hackathon #5",
    host: "Cortensor",
    date: "2026-12-18",
    prize: "$1,150 in $COR",
    url: "https://dorahacks.io/hackathon/2418/detail",
    tags: ["Cortensor", "AI", "DePIN"],
  },
  {
    id: 20,
    name: "MetaEarth — HARBOR Global Hackathon",
    host: "MetaEarth",
    date: "2026-12-21",
    url: "https://www.mec.me/en-US/hackathon/harbor",
    tags: ["MetaEarth", "Global", "Gaming"],
    prize: "$100,000 USDT prize pool",
    reg: { deadline: "2026-11-27", note: "Registration cutoff" },
    note: "Registration cutoff is conflicting — Nov 27 is the safer cutoff. Event ends January 5, 2027.",
    eventEnd: "2027-01-05",
  },
  {
    id: 21,
    name: "OMdot — OM Builders Hackathon",
    host: "OMdot",
    date: "2026-12-15",
    url: "https://omdot.fun/hackathon",
    tags: ["OMdot", "Builders"],
    prize: "100,000 USDC",
    note: "Applications close Dec 15; Dec 24 is the final snapshot.",
  },
  {
    id: 22,
    name: "CLAY Hackathon III — Lofi × Sui",
    host: "CLAY",
    date: "2026-12-31",
    approx: true,
    url: "https://hackathon.lofitheyeti.com/",
    tags: ["CLAY", "Sui", "Lofi"],
    note: "Exact date unconfirmed — tracked to the end of December.",
  },
  {
    id: 23,
    name: "Dubai — Create AI Agents Championship",
    host: "Dubai Chamber of Digital Economy",
    date: "2027-01-31",
    approx: true,
    prize: "$150,000 per category",
    url: "https://www.dubaichambers.com/en/web/dubai-chamber-of-digital-economy/create-ai-agents",
    tags: ["Dubai", "Agents", "Chamber"],
    note: "Registration deadline is January 2027 — exact date still to be published.",
  },
];

const STATUSES = [
  { id: "tracking", label: "Tracking", color: "#8c8f99" },
  { id: "building", label: "Building", color: "#63c8ff" },
  { id: "submitted", label: "Submitted", color: "#7552ef" },
  { id: "accepted", label: "Accepted", color: "#35d07f" },
  { id: "rejected", label: "Not selected", color: "#ff5f56" },
  { id: "skipped", label: "Skipped", color: "#5c6069" },
];

const DECIDED = new Set(["accepted", "rejected", "skipped"]);
const STORAGE_KEY = "cyops.hackathon-tracker.v1";
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const el = (id) => document.getElementById(id);
const board = el("board");
const emptyState = el("empty");

const DEFAULT_UI = {
  view: "list",
  filter: "all",
  window: "any",
  sort: "deadline",
  query: "",
};

const state = {
  items: {},
  ui: { ...DEFAULT_UI },
};

/* ------------------------------------------------------------------ storage */

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      if (parsed.items && typeof parsed.items === "object") state.items = parsed.items;
      if (parsed.ui && typeof parsed.ui === "object") state.ui = { ...DEFAULT_UI, ...parsed.ui };
    }
  } catch (error) {
    console.warn("Could not read saved tracker state:", error);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Could not save tracker state:", error);
  }
}

function itemState(item) {
  if (!state.items[item.id]) {
    state.items[item.id] = { status: "tracking", notes: "", starred: false, regClosed: null };
  }
  const saved = state.items[item.id];
  return {
    status: saved.status || "tracking",
    notes: saved.notes || "",
    starred: Boolean(saved.starred),
    regClosed: saved.regClosed === null || saved.regClosed === undefined ? null : Boolean(saved.regClosed),
  };
}

/* --------------------------------------------------------------------- dates */

function parseISO(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function dayDiff(from, to) {
  return Math.round((from.getTime() - to.getTime()) / 86400000);
}

function daysLeft(item) {
  return dayDiff(parseISO(item.date), startOfToday());
}

function formatDate(value) {
  const date = typeof value === "string" ? parseISO(value) : value;
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function shortDate(value) {
  const date = typeof value === "string" ? parseISO(value) : value;
  return `${MONTHS[date.getMonth()].slice(0, 3)} ${date.getDate()}`;
}

function monthKey(value) {
  const date = typeof value === "string" ? parseISO(value) : value;
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(key) {
  const [y, m] = key.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

function weekKey(value) {
  const date = typeof value === "string" ? parseISO(value) : value;
  const day = (date.getDay() + 6) % 7; // Monday = 0
  const monday = new Date(date);
  monday.setDate(date.getDate() - day);
  return monday.toISOString().slice(0, 10);
}

function weekLabel(key) {
  const monday = parseISO(key);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return `${shortDate(monday)} – ${shortDate(sunday)}`;
}

/* ------------------------------------------------------------------ urgency */

function urgency(item) {
  const days = daysLeft(item);
  if (days < 0) return { key: "overdue", label: `${Math.abs(days)}d overdue`, tone: "overdue" };
  if (days === 0) return { key: "today", label: "due today", tone: "today" };
  if (days <= 3) return { key: "soon", label: `in ${days}d`, tone: "soon" };
  if (days <= 7) return { key: "week", label: `in ${days}d`, tone: "week" };
  if (days <= 30) return { key: "calm", label: `in ${days}d`, tone: "calm" };
  return { key: "far", label: `in ${days}d`, tone: "far" };
}

/* ----------------------------------------------------------------- registry */

function registrationState(item) {
  const saved = itemState(item);
  if (saved.regClosed !== null) {
    return { closed: saved.regClosed, label: saved.regClosed ? "Registration closed" : "Registration open" };
  }
  if (item.reg?.closed) return { closed: true, label: "Registration closed" };
  if (item.reg?.deadline) {
    const diff = dayDiff(parseISO(item.reg.deadline), startOfToday());
    return {
      closed: diff < 0,
      label: diff < 0 ? `Registration closed · cutoff ${shortDate(item.reg.deadline)}` : `Registration closes ${shortDate(item.reg.deadline)}`,
    };
  }
  return { closed: false, label: null };
}

/* ------------------------------------------------------------------ filters */

function matchesFilter(item, filter) {
  const saved = itemState(item);
  switch (filter) {
    case "starred":
      return saved.starred;
    case "open":
      return daysLeft(item) >= 0 && !DECIDED.has(saved.status);
    case "building":
      return saved.status === "building";
    case "submitted":
      return saved.status === "submitted";
    case "done":
      return DECIDED.has(saved.status);
    case "closed":
      return registrationState(item).closed;
    default:
      return true;
  }
}

function matchesWindow(item) {
  const days = daysLeft(item);
  const window = state.ui.window;
  if (window === "any") return true;
  if (window === "overdue" || window === "passed") return days < 0;
  const span = Number(window);
  return days >= 0 && days <= span;
}

function matchesQuery(item) {
  const query = state.ui.query.trim().toLowerCase();
  if (!query) return true;
  const saved = itemState(item);
  const haystack = [item.name, item.host, item.note, saved.notes, ...(item.tags || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function statusRank(item) {
  const order = STATUSES.map((s) => s.id);
  return order.indexOf(itemState(item).status);
}

function visibleItems() {
  const items = HACKATHONS.filter(
    (item) =>
      matchesFilter(item, state.ui.filter) &&
      matchesWindow(item) &&
      matchesQuery(item),
  );

  const sort = state.ui.sort;
  items.sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "status") return statusRank(a) - statusRank(b) || a.name.localeCompare(b.name);
    if (sort === "starred") {
      const starred = Number(itemState(b).starred) - Number(itemState(a).starred);
      if (starred !== 0) return starred;
    }
    return parseISO(a.date) - parseISO(b.date) || a.id - b.id;
  });

  return items;
}

/* ------------------------------------------------------------------- markup */

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function statusOptions(selected) {
  return STATUSES.map(
    (status) =>
      `<option value="${status.id}"${status.id === selected ? " selected" : ""}>${status.label}</option>`,
  ).join("");
}

function cardMarkup(item) {
  const saved = itemState(item);
  const urgencyInfo = urgency(item);
  const registration = registrationState(item);
  const deadline = `${formatDate(item.date)}${item.dateNote ? ` (${item.dateNote})` : ""}`;
  const approxMark = item.approx ? "~" : "";

  const badges = [];
  badges.push(`<span class="badge badge--${urgencyInfo.tone}">${approxMark}${urgencyInfo.label}</span>`);
  if (item.approx) badges.push(`<span class="badge badge--approx">Date unconfirmed</span>`);
  if (item.dateNote) badges.push(`<span class="badge">${escapeHtml(item.dateNote)}</span>`);
  if (item.prize) badges.push(`<span class="badge badge--prize">${escapeHtml(item.prize)}</span>`);
  if (registration.closed) badges.push(`<span class="badge badge--closed">${escapeHtml(registration.label)}</span>`);
  else if (registration.label) badges.push(`<span class="badge">${escapeHtml(registration.label)}</span>`);
  if (item.note) badges.push(`<span class="badge badge--note">${escapeHtml(item.note)}</span>`);

  return `
    <article class="card card--${urgencyInfo.tone}${saved.starred ? " is-starred" : ""}${DECIDED.has(saved.status) ? " is-done" : ""}" data-id="${item.id}">
      <header class="card__head">
        <span class="card__index">${String(item.id).padStart(2, "0")}</span>
        <div class="card__titles">
          <h3 class="card__name"><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)}</a></h3>
          <p class="card__meta">${escapeHtml(item.host)} · ${escapeHtml(deadline)}</p>
        </div>
        <button class="card__star" type="button" data-act="star" aria-pressed="${saved.starred}" title="Shortlist" aria-label="Shortlist ${escapeHtml(item.name)}">★</button>
      </header>

      <div class="card__badges">${badges.join("")}</div>

      <label class="card__status">
        <span>Status</span>
        <select data-act="status" aria-label="Status for ${escapeHtml(item.name)}">${statusOptions(saved.status)}</select>
      </label>

      <textarea class="card__notes" data-act="notes" rows="2" placeholder="Idea, team, repo link, prize targets…" aria-label="Notes for ${escapeHtml(item.name)}">${escapeHtml(saved.notes)}</textarea>

      <footer class="card__foot">
        <a class="card__link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open listing ↗</a>
        <label class="card__reg"><input type="checkbox" data-act="reg" ${registration.closed ? "checked" : ""} /> Registration closed</label>
        <button class="card__ics" type="button" data-act="ics" title="Add deadline to your calendar">ICS</button>
      </footer>
    </article>`;
}

function renderList(items) {
  const groups = new Map();
  items.forEach((item) => {
    const key = monthKey(item.date);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  if (!groups.size) return "";

  return [...groups.entries()]
    .map(([key, group]) => {
      const deadlines = group.map((item) => item.date).sort((a, b) => parseISO(a) - parseISO(b)).map((value) => formatDate(value));
      return `
        <section class="month">
          <header class="month__head">
            <h2 class="month__name">${monthLabel(key)}</h2>
            <span class="month__count">${group.length} ${group.length === 1 ? "hackathon" : "hackathons"}</span>
            <span class="month__ticker mono">${escapeHtml(deadlines[0])} → ${escapeHtml(deadlines[deadlines.length - 1])}</span>
          </header>
          <div class="grid">${group.map(cardMarkup).join("")}</div>
        </section>`;
    })
    .join("");
}

function renderTimeline(items) {
  if (!items.length) return "";

  const groups = new Map();
  items.forEach((item) => {
    const key = weekKey(item.date);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  return `
    <div class="timeline">
      ${[...groups.entries()]
        .map(
          ([key, group]) => `
        <section class="week">
          <header class="week__head">
            <h2 class="week__label">${weekLabel(key)}</h2>
            <span class="week__count">${group.length} ${group.length === 1 ? "deadline" : "deadlines"}</span>
          </header>
          <div class="week__list">${group.map(cardMarkup).join("")}</div>
        </section>`,
        )
        .join("")}
    </div>`;
}

/* -------------------------------------------------------------------- stats */

function renderStats(items) {
  const all = HACKATHONS.map((item) => ({ item, days: daysLeft(item), saved: itemState(item) }));

  const open = all.filter(
    (row) => row.days >= 0 && !DECIDED.has(row.saved.status),
  ).length;
  const week = all.filter((row) => row.days >= 0 && row.days <= 7).length;
  const overdue = all.filter((row) => row.days < 0 && !DECIDED.has(row.saved.status)).length;

  el("statOpen").textContent = String(open);
  el("statWeek").textContent = String(week);
  el("statOverdue").textContent = String(overdue);
  el("totalCount").textContent = String(HACKATHONS.length);

  const counts = STATUSES.map((status) => ({
    ...status,
    count: all.filter((row) => row.saved.status === status.id).length,
  }));
  const max = Math.max(1, ...counts.map((entry) => entry.count));

  el("pipeline").innerHTML = counts
    .map(
      (entry) => `
      <div class="pipeline__row">
        <span>${entry.label}</span>
        <span class="pipeline__bar"><span class="pipeline__fill" style="width:${(entry.count / max) * 100}%;background:${entry.color}"></span></span>
        <span class="pipeline__count">${entry.count}</span>
      </div>`,
    )
    .join("");

  const upcoming = all
    .filter((row) => row.days >= 0)
    .sort((a, b) => a.days - b.days)[0];

  if (upcoming) {
    el("nextTitle").textContent = upcoming.item.name;
    el("nextMeta").textContent = `${formatDate(upcoming.item.date)} · ${upcoming.item.approx ? "~" : ""}${
      upcoming.days === 0 ? "due today" : `in ${upcoming.days} ${upcoming.days === 1 ? "day" : "days"}`
    } · ${upcoming.item.host}`;
    const link = el("nextLink");
    link.href = upcoming.item.url;
    link.textContent = "Open listing ↗";
  } else {
    el("nextTitle").textContent = "Nothing ahead";
    el("nextMeta").textContent = "Every deadline in this list has passed.";
    const link = el("nextLink");
    link.href = "#";
    link.textContent = "";
  }
}

/* ------------------------------------------------------------------- render */

function render() {
  const items = visibleItems();
  board.innerHTML = state.ui.view === "timeline" ? renderTimeline(items) : renderList(items);
  board.hidden = items.length === 0;
  emptyState.hidden = items.length > 0;
  renderStats(items);
}

/* -------------------------------------------------------------------- toast */

let toastTimer = null;

function toast(message) {
  const node = el("toast");
  node.textContent = message;
  node.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("is-visible"), 2200);
}

/* ------------------------------------------------------------------- export */

function markdownExport() {
  const items = HACKATHONS.slice().sort((a, b) => parseISO(a.date) - parseISO(b.date));
  const groups = new Map();
  items.forEach((item) => {
    const key = monthKey(item.date);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  const lines = ["# Hackathon Tracker — Nov 2026 → Jan 2027", ""];
  lines.push(`_Exported ${formatDate(new Date())}_`, "");

  groups.forEach((group, key) => {
    lines.push(`## ${monthLabel(key)}`, "");
    group.forEach((item) => {
      const saved = itemState(item);
      const status = STATUSES.find((s) => s.id === saved.status);
      const done = saved.status === "accepted" || saved.status === "submitted";
      const stars = saved.starred ? " ⭐" : "";
      const approx = item.approx ? " _(date unconfirmed)_" : "";
      lines.push(
        `- [${done ? "x" : " "}] **${item.name}**${stars}${approx} — due ${formatDate(item.date)}${
          item.dateNote ? ` (${item.dateNote})` : ""
        } · ${status.label.toLowerCase()} · ${item.url}`,
      );
      if (saved.notes.trim()) {
        lines.push(`  - note: ${saved.notes.trim().replace(/\n/g, " ")}`);
      }
    });
    lines.push("");
  });

  return lines.join("\n");
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}

function icsDate(value) {
  const date = typeof value === "string" ? parseISO(value) : value;
  return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
}

function icsStamp() {
  const now = new Date();
  return `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}T${String(
    now.getHours(),
  ).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}Z`;
}

function icsEvent(item, date, summary, description) {
  const end = new Date(parseISO(date));
  end.setDate(end.getDate() + 1);
  return [
    "BEGIN:VEVENT",
    `UID:${item.id}-${icsDate(date)}@hackathon-tracker`,
    `DTSTAMP:${icsStamp()}`,
    `DTSTART;VALUE=DATE:${icsDate(date)}`,
    `DTEND;VALUE=DATE:${icsDate(end)}`,
    `SUMMARY:${summary.replace(/,/g, "\\,")}`,
    `DESCRIPTION:${description.replace(/,/g, "\\,").replace(/\n/g, "\\n")}`,
    "BEGIN:VALARM",
    "TRIGGER:-P3D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${summary.replace(/,/g, "\\,")}`,
    "END:VALARM",
    "END:VEVENT",
  ].join("\r\n");
}

function icsExport() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hackathon Tracker//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];

  HACKATHONS.forEach((item) => {
    lines.push(
      icsEvent(
        item,
        item.date,
        `Submission deadline — ${item.name}`,
        `${item.host}\n${item.url}`,
      ),
    );
    if (item.reg?.deadline) {
      lines.push(
        icsEvent(item, item.reg.deadline, `Registration closes — ${item.name}`, `${item.url}`),
      );
    }
    if (item.eventEnd) {
      lines.push(icsEvent(item, item.eventEnd, `Ends — ${item.name}`, `${item.url}`));
    }
  });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

function jsonExport() {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      items: HACKATHONS.map((item) => ({ ...item, ...itemState(item) })),
    },
    null,
    2,
  );
}

async function copyMarkdown() {
  const text = markdownExport();
  try {
    await navigator.clipboard.writeText(text);
    toast("Markdown checklist copied to clipboard");
  } catch (error) {
    download("hackathon-tracker.md", text, "text/markdown");
    toast("Clipboard blocked — downloaded the markdown file instead");
  }
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const rows = Array.isArray(parsed) ? parsed : parsed.items || [];
      let applied = 0;
      rows.forEach((row) => {
        const id = Number(row.id);
        if (!id || !HACKATHONS.some((item) => item.id === id)) return;
        state.items[id] = {
          status: row.status || "tracking",
          notes: row.notes || "",
          starred: Boolean(row.starred),
          regClosed: row.regClosed === undefined ? null : Boolean(row.regClosed),
        };
        applied += 1;
      });
      saveState();
      render();
      toast(`Imported ${applied} ${applied === 1 ? "entry" : "entries"}`);
    } catch (error) {
      toast("That file is not a tracker export");
    }
  };
  reader.readAsText(file);
}

/* ------------------------------------------------------------------- events */

function updateStar(card, id) {
  const saved = state.items[id];
  saved.starred = !saved.starred;
  saveState();
  card.classList.toggle("is-starred", saved.starred);
  card.querySelector('[data-act="star"]').setAttribute("aria-pressed", String(saved.starred));
  renderStats(visibleItems());
}

function updateStatus(card, id, value) {
  state.items[id].status = value;
  saveState();
  card.classList.toggle("is-done", DECIDED.has(value));
  renderStats(visibleItems());
}

function updateRegistration(card, id, closed) {
  state.items[id].regClosed = closed;
  saveState();
  renderStats(visibleItems());
}

board.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (!card) return;
  const id = Number(card.dataset.id);
  const action = event.target.closest("[data-act]")?.dataset.act;

  if (action === "star") updateStar(card, id);
  if (action === "ics") {
    const item = HACKATHONS.find((entry) => entry.id === id);
    download(
      `${String(item.id).padStart(2, "0")}-${item.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.ics`,
      icsEvent(item, item.date, `Submission deadline — ${item.name}`, `${item.host}\n${item.url}`),
      "text/calendar",
    );
    toast("Calendar invite downloaded");
  }
});

let notesTimer = null;

board.addEventListener("change", (event) => {
  const card = event.target.closest(".card");
  if (!card) return;
  const id = Number(card.dataset.id);
  const action = event.target.dataset.act;

  if (action === "status") updateStatus(card, id, event.target.value);
  if (action === "reg") updateRegistration(card, id, event.target.checked);
  if (action === "notes") {
    state.items[id].notes = event.target.value;
    clearTimeout(notesTimer);
    saveState();
  }
});

board.addEventListener("input", (event) => {
  if (event.target.dataset.act !== "notes") return;
  const card = event.target.closest(".card");
  const id = Number(card.dataset.id);
  state.items[id].notes = event.target.value;
  clearTimeout(notesTimer);
  notesTimer = setTimeout(saveState, 400);
});

el("search").addEventListener("input", (event) => {
  state.ui.query = event.target.value;
  render();
  saveState();
});

el("windowFilter").addEventListener("change", (event) => {
  state.ui.window = event.target.value;
  render();
  saveState();
});

el("sort").addEventListener("change", (event) => {
  state.ui.sort = event.target.value;
  render();
  saveState();
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    state.ui.filter = button.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((other) => other.classList.toggle("is-active", other === button));
    render();
    saveState();
  });
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.ui.view = button.dataset.view;
    document
      .querySelectorAll("[data-view]")
      .forEach((other) => other.classList.toggle("is-active", other === button));
    render();
    saveState();
  });
});

el("copyMarkdown").addEventListener("click", copyMarkdown);

el("exportJson").addEventListener("click", () => {
  download("hackathon-tracker.json", jsonExport(), "application/json");
  toast("Tracker JSON downloaded");
});

el("exportIcs").addEventListener("click", () => {
  download("hackathon-tracker.ics", icsExport(), "text/calendar");
  toast("Calendar file downloaded");
});

el("importJson").addEventListener("click", () => el("importFile").click());

el("importFile").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) importJson(file);
  event.target.value = "";
});

el("resetFilters").addEventListener("click", () => {
  state.ui = { ...DEFAULT_UI };
  syncUi();
  render();
  saveState();
});

el("resetAll").addEventListener("click", () => {
  state.items = {};
  saveState();
  render();
  toast("Progress cleared");
});

function syncUi() {
  el("search").value = state.ui.query;
  el("windowFilter").value = state.ui.window;
  el("sort").value = state.ui.sort;
  document
    .querySelectorAll("[data-filter]")
    .forEach((button) => button.classList.toggle("is-active", button.dataset.filter === state.ui.filter));
  document
    .querySelectorAll("[data-view]")
    .forEach((button) => button.classList.toggle("is-active", button.dataset.view === state.ui.view));
}

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
    event.preventDefault();
    el("search").focus();
  }
  if (event.key === "Escape" && document.activeElement === el("search")) {
    el("search").value = "";
    state.ui.query = "";
    render();
    saveState();
    el("search").blur();
  }
});

/* --------------------------------------------------------------------- boot */

loadState();
syncUi();
render();

/* ------------------------------------------------------- motion (rebuild) */
/* Snow preview rebuild: snowfall, hero parallax, live countdown, deadline
   ticker, scroll-reveal and card stagger. Nothing here changes the data,
   the storage key, or any tracker behaviour above. If motion is disabled
   or this block fails, the tracker still renders in full. */
(function motion() {
  try {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("js-motion");
    if (reduceMotion) return;

    /* Snowfall — light, fixed, pointer-transparent, aria-hidden in HTML. */
    const snowfall = el("snowfall");
    if (snowfall) {
      for (let i = 0; i < 26; i++) {
        const flake = document.createElement("span");
        flake.className = "snowfall__flake";
        const size = 3 + Math.random() * 5;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.opacity = String(0.35 + Math.random() * 0.55);
        flake.style.animationDuration = `${9 + Math.random() * 12}s, ${2 + Math.random() * 3}s`;
        flake.style.animationDelay = `${-Math.random() * 18}s, 0s`;
        snowfall.appendChild(flake);
      }
    }

    /* Hero parallax — moves the media frame, never the text, so no line
       can drift or clip. */
    const heroMedia = document.querySelector(".hero__media");
    if (heroMedia) {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 600);
          heroMedia.style.transform = `translateY(${y * 0.08}px)`;
          ticking = false;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* Deadline ticker — built from the same HACKATHONS data, duplicated
       once for a seamless loop. */
    const track = el("tickerTrack");
    if (track) {
      const items = [...HACKATHONS]
        .sort((a, b) => a.date.localeCompare(b.date))
        .map(
          (h) =>
            `<span class="ticker__item"><b>${escapeHtml(h.name)}</b> — ${escapeHtml(
              formatDate(h.date),
            )}${h.prize ? ` · <i>${escapeHtml(h.prize)}</i>` : ""}</span>`,
        )
        .join('<span class="ticker__item" aria-hidden="true">✦</span>');
      track.innerHTML = items + '<span class="ticker__item" aria-hidden="true">✦</span>' + items;
    }

    /* Live countdown to the next deadline, ticking every second. */
    const cd = { d: el("heroCdD"), h: el("heroCdH"), m: el("heroCdM"), s: el("heroCdS") };
    const note = el("heroCdNote");
    const nextLinkBtn = el("heroNextLink");
    const tick = () => {
      const upcoming = [...HACKATHONS]
        .map((h) => ({ h, end: new Date(`${h.date}T23:59:59`) }))
        .filter((x) => x.end.getTime() > Date.now())
        .sort((a, b) => a.end - b.end)[0];
      if (!upcoming || !cd.d) return;
      const diff = Math.max(0, upcoming.end.getTime() - Date.now());
      cd.d.textContent = String(Math.floor(diff / 86400000));
      cd.h.textContent = String(Math.floor(diff / 3600000) % 24).padStart(2, "0");
      cd.m.textContent = String(Math.floor(diff / 60000) % 60).padStart(2, "0");
      cd.s.textContent = String(Math.floor(diff / 1000) % 60).padStart(2, "0");
      if (note) {
        note.textContent = `Until ${upcoming.h.name} — ${formatDate(upcoming.h.date)}${
          upcoming.h.prize ? ` · ${upcoming.h.prize}` : ""
        }`;
      }
      if (nextLinkBtn) {
        const live = el("nextLink");
        if (live && live.href) nextLinkBtn.href = live.href;
      }
    };
    tick();
    setInterval(tick, 1000);

    /* Scroll-reveal for sections; cards get a stagger on each render. */
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    const watch = (root) => {
      root.querySelectorAll(".pulse__card, .month, .week, .hero__content").forEach((node) => {
        if (!node.classList.contains("reveal")) {
          node.classList.add("reveal");
          observer.observe(node);
        }
      });
      root.querySelectorAll(".card").forEach((node, i) => {
        node.style.animationDelay = `${Math.min(i % 12, 11) * 45}ms`;
      });
    };
    watch(document);
    new MutationObserver(() => watch(board)).observe(board, { childList: true, subtree: true });
  } catch {
    /* Motion is decoration — never let it break the tracker. */
  }
})();
