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
 *   note     string   free-text remark shown under the entry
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
    date: "2026-12-09",
    prize: "$35,000 prize pool",
    url: "https://redditgameofday2026.devpost.com/",
    tags: ["Reddit", "Games", "Devpost"],
    note: "Closes Wed 9 Dec, 03:00 WAT · 23 prizes incl ten $1,000 honourable mentions · app listing + demo post only, no video/repo, app must stay unpublished.",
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
    url: "https://www.encodeclub.com/programmes/concordium-trusted-agents-hackathon",
    tags: ["Concordium", "Agents", "Trusted"],
    note: "Submissions close Dec 9, 23:59 UTC (Dec 10, 00:59 WAT) · top 3 each win 1M CCD · build on Concordium testnet · public repo + demo video up to 3 min.",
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
  {
    id: 24,
    name: "Nervos — Fiber Network Product Hackathon",
    host: "Nervos / Fiber Network",
    date: "2026-12-18",
    prize: "$20,000 prize pool",
    url: "https://talk.nervos.org/t/show-me-the-use-case-fiber-network-product-hackathon-announcement/11371",
    tags: ["Nervos", "Fiber", "Payments"],
    note: "Registered Dec 1 · build 4–18 Dec · submissions close Dec 18, 23:59 UTC (Dec 19, 00:59 WAT) · submit via CKBoost.",
  },
  {
    id: 25,
    name: "Long Tail — CoinGecko API Hackathon on Solana",
    host: "CoinGecko API / Superteam",
    date: "2026-12-15",
    prize: "$100,000+ ($25,000 USDC + API plans)",
    url: "https://superteam.fun/earn/hackathon/long-tail",
    tags: ["Solana", "CoinGecko", "API"],
    note: "Build window 1–15 Dec · results Dec 22 · 4 tracks, 20 winners (5 per track) · free Analyst plan for registered builders.",
  },
  {
    id: 26,
    name: "OpenServ — SERV Hackathon 02: Expansion Round",
    host: "OpenServ",
    date: "2026-12-31",
    approx: true,
    url: "https://www.openserv.ai/hackathon-2-expansion-round",
    tags: ["OpenServ", "AI Agents", "Graph Sharding"],
    note: "Expansion round for Hackathon 02 builds only — run your 02 project through Graph Sharding and post on X · 10 winners · no deadline or prize amount published on the page.",
  },
  {
    id: 27,
    name: "Solana — Perps and Prediction Markets Hackathon",
    host: "Solana Foundation",
    date: "2026-12-08",
    prize: "$50,000 + sponsor bounties",
    url: "https://hackathons.solana.com/hackathons/perps-and-prediction-markets",
    tags: ["Solana", "Perps", "Prediction Markets"],
    note: "Submissions close Dec 8, 4:00pm ET (22:00 WAT) · judging through Dec 15 · 1st $9,900.",
  },
  {
    id: 28,
    name: "Twilio Voice AI Hackathon",
    host: "Twilio",
    date: "2027-01-25",
    prize: "$30,000 in prizes",
    url: "https://twilio.devpost.com/",
    tags: ["Twilio", "Voice AI", "Agents"],
    note: "Ends Jan 25, 2027, 8:00pm ET (Jan 26, 02:00 WAT) · winners Feb 19 · 2 tracks, 1st $7,500 each.",
  },
  {
    id: 29,
    name: "Cardano DevX Hackathon — Build DeFi on Cardano",
    host: "alwaystrue / Input Output",
    date: "2026-12-13",
    prize: "$20,000 in prizes",
    url: "https://alwaystrue.io/hackathon",
    tags: ["Cardano", "DeFi", "Aiken"],
    note: "Submission deadline Dec 13, 18:00 UTC (19:00 WAT) · build 10–14 Dec · must use cardano-init + ContractsLibrary · interview required.",
  },
  {
    id: 30,
    name: "Netlify Unwrapped",
    host: "Netlify",
    date: "2026-12-14",
    prize: "$5,500 overall + weekly cash & credits",
    url: "https://www.netlify.com/unwrapped/",
    tags: ["Netlify", "Web Apps", "Holiday"],
    note: "Two weeks, four themes · Week 1 (gifting or games) closes Dec 7, 11:59pm PT (Dec 8, 08:59 WAT) · Week 2 (work tools or year in review) closes Dec 14, 11:59pm PT (Dec 15, 08:59 WAT) · finale Dec 18 · 1st overall $3,000 · solo or teams of 2.",
  },
  {
    id: 31,
    name: "Codegeist 2026 — Atlassian Hackathon",
    host: "Atlassian",
    date: "2026-12-22",
    prize: "$120,000+ in prizes",
    url: "https://codegeist2026.devpost.com/",
    tags: ["Atlassian", "Forge", "AI Apps"],
    note: "Deadline Dec 23, 01:30 IST (Dec 22, 21:00 WAT) · 1st $15,000 (3 winners) · build with Atlassian Forge · demo video under 5 min · check country eligibility.",
  },
  {
    id: 32,
    name: "MLH Fellowship — Spring 2027",
    host: "Major League Hacking",
    date: "2027-01-04",
    prize: "Educational stipend",
    url: "https://fellowship.mlh.com",
    tags: ["MLH", "Fellowship", "Open Source"],
    note: "12-week program Jan 25–Apr 16, 2027 · fully remote · ~20h/week · application deadline Jan 4, 2027 · requires previous MLH Hackathon or Global Hack Week participation · APAC not eligible.",
  },
  {
    id: 33,
    name: "Rive Realm Challenge",
    host: "Rive / Contra",
    date: "2026-12-15",
    prize: "$10,000 cash prize",
    url: "https://contra.com/community/topic/riverealmchallenge",
    tags: ["Rive", "Animation", "Design"],
    note: "Enter by Dec 15, 11:59pm PST (Dec 16, 08:59 WAT) · $10K cash prize · build with Rive.",
  },
  {
    id: 34,
    name: "Build with CMC: API Hackathon, Round 2",
    host: "CoinMarketCap",
    date: "2026-12-09",
    prize: "$10K in prizes (API access + swag)",
    url: "https://coinmarketcap.com/api/resources/api-hackathon-2026-11/",
    tags: ["CoinMarketCap", "API", "Crypto"],
    note: "Submissions close Dec 9, 23:59 UTC (Dec 10, 00:59 WAT) · 4 tracks · top 3 win a year of CMC API access · public GitHub repo + demo + X post with #BuildwithCMC required · results Dec 30.",
  },
  {
    id: 35,
    name: "Google — Deck the Pixels",
    host: "Google",
    date: "2026-12-07",
    prize: "$25,000",
    url: "https://deckthepixels.devpost.com/",
    tags: ["Google", "Design", "Nano Banana"],
    note: "Ends Dec 7, 22:00 WAT · no coding needed — ugly sweater + holiday card in Photoshop with Nano Banana · Nigeria eligible · individual entries only · 1st $8,000.",
  },
  {
    id: 36,
    name: "PICO — Space Program",
    host: "PICO",
    date: "2027-02-01",
    prize: "$50,000",
    url: "https://pico-space-program.devpost.com/",
    tags: ["PICO", "XR", "Spatial"],
    note: "Ends Feb 1, 21:00 WAT · XR apps with AI agents, no headset needed (emulator) · Nigeria NOT eligible solo — only via a team with an eligible representative, prizes to eligible members only · top prize $10,000.",
  },
  {
    id: 37,
    name: "Cloud9 x JetBrains — Sky's The Limit",
    host: "Cloud9 x JetBrains",
    date: "2027-01-12",
    prize: "$25,000",
    url: "https://cloud9.devpost.com/",
    tags: ["Cloud9", "Esports", "JetBrains"],
    note: "Ends Jan 12, 20:00 WAT · AI scouting tools for esports teams, build with JetBrains tools · Nigeria eligible · best of category $6,000 + GDC trip.",
  },
  {
    id: 38,
    name: "Cognizant — Open Agentic Web Challenge",
    host: "Cognizant",
    date: "2027-01-11",
    prize: "$10,000+",
    url: "https://cognizant-agenticweb.devpost.com/",
    tags: ["Cognizant", "Agents", "Web"],
    note: "Ends Jan 11, 17:00 WAT · build an open agentic website per spec · video under 2 min, entrant must explain on camera · Nigeria eligible · 1st $5,000.",
  },
  {
    id: 39,
    name: "Stellar Hacks: Full Orbit",
    host: "Stellar",
    date: "2026-12-29",
    prize: "$10,000",
    url: "https://dorahacks.io/hackathon/stellar-hacks-full-orbit",
    tags: ["Stellar", "Soroban", "Payments"],
    note: "Ends Dec 29, 21:00 WAT · build anything on Stellar (Soroban, stablecoins, agents, ZK) · worldwide, 18+ · $10,000 in XLM to top 10, 1st $3,000.",
  },
  {
    id: 40,
    name: "Parano1d — Beyond Quantum",
    host: "Parano1d",
    date: "2027-01-14",
    prize: "$100,000+ in NOID",
    url: "https://hacklist.io/hackathon/52356315-214d-4840-a574-8f5eb4999175",
    tags: ["Parano1d", "Post-Quantum", "L1"],
    note: "Idea registration by Dec 31, build Jan 1–14 · post-quantum L1, five tracks · online worldwide · pays only in $NOID tokens, 1st per track $13,000 in NOID.",
  },
  {
    id: 41,
    name: "Pi Next — Pi Network Hackathon",
    host: "Pi Network",
    date: "2027-01-06",
    prize: "200,000 USDT",
    url: "https://minepi.com/pi-next/",
    tags: ["Pi", "AI Agents", "Apps"],
    note: "Ends Jan 6, 08:59 WAT · build a Pi app with AI agents (Developer Web Console) or a SoloHost app · worldwide · judges' 1st 25,000 USDT, community awards 150,000 USDT.",
  },
  {
    id: 42,
    name: "AWS — Amplify Your Ideas",
    host: "AWS",
    date: "2027-01-16",
    prize: "$100,000",
    url: "https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas",
    tags: ["AWS", "Amplify", "Web Apps"],
    note: "Ends Jan 16, 08:59 WAT (Jan 15, 11:59pm PT) · live web app on Amplify free tier + Agent Toolkit proof, repo, video, 500-word article · Nigeria eligible (not on exclusion list), 18+ · category champion $15,000.",
  },
  {
    id: 43,
    name: "BNB Chain — Privacy Hackathon",
    host: "BNB Chain",
    date: "2027-01-16",
    prize: "$65,000",
    url: "https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon",
    tags: ["BNB Chain", "Privacy", "HackQuest"],
    note: "Ends Jan 16, 00:59 WAT · privacy-first apps on BNB Chain, nine partner tracks · online, no country restriction stated · track pools $2,500–$10,000.",
  },
  {
    id: 44,
    name: "Bittensor — Global Hackathon",
    host: "Bittensor",
    date: "2027-01-19",
    prize: "$17,000",
    url: "https://www.hackquest.io/hackathons/2026-Bittensor-Global-Hackathon",
    tags: ["Bittensor", "AI", "Subnets"],
    note: "Ends Jan 19, 16:59 WAT · build a subnet, developer tools, or apps on subnets · open worldwide, 18+, teams 1–5 · USDC payouts.",
  },
  {
    id: 45,
    name: "Elysium Precompiles Hackathon",
    host: "Kinetiq",
    date: "2027-02-04",
    prize: "$100,000+",
    url: "https://taikai.network/kinetiq/hackathons/ElysiumPrecompilesHackathon",
    tags: ["Elysium", "Hyperliquid", "Kinetiq"],
    note: "Registration closes Jan 21, submissions due Feb 4 · apps using Elysium precompiles to interact with Hyperliquid · online · $100,000+ prizes plus developer benefits.",
  },
  {
    id: 46,
    name: "Arbitrum Open House São Paulo — Online Buildathon",
    host: "Arbitrum Foundation",
    date: "2027-03-01",
    prize: "$100,000 USDG",
    url: "https://www.hackquest.io/hackathons/Arbitrum-Open-House-Sao-Paulo-Online-Buildathon",
    tags: ["Arbitrum", "Stylus", "Buildathon"],
    note: "Build Feb 8–28, ends Mar 1, 03:59 WAT · build on Arbitrum One or Robinhood Chain, existing projects welcome · open worldwide (South America focus), 18+ · 1st $30,000 USDG, top 3 get Founder House São Paulo places, prizes milestone-based.",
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

function entryMarkup(item) {
  const saved = itemState(item);
  const urgencyInfo = urgency(item);
  const registration = registrationState(item);
  const date = parseISO(item.date);
  const deadline = `${formatDate(item.date)}${item.dateNote ? ` (${item.dateNote})` : ""}`;
  const approxMark = item.approx ? "~" : "";

  const whenLine =
    urgencyInfo.key === "overdue"
      ? `<p class="entry__when entry__when--overdue"><b>${urgencyInfo.label}</b> — ${escapeHtml(deadline)}</p>`
      : `<p class="entry__when"><b>${approxMark}${urgencyInfo.label}</b> — ${escapeHtml(deadline)}</p>`;

  return `
    <article class="entry reveal${saved.starred ? " is-starred" : ""}${DECIDED.has(saved.status) ? " is-done" : ""}" data-id="${item.id}">
      <div class="entry__date" aria-hidden="true">
        <span class="entry__day">${date.getDate()}</span>
        <span class="entry__month">${MONTHS[date.getMonth()].slice(0, 3)}</span>
      </div>
      <div class="entry__body">
        <h3 class="entry__name"><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)}</a></h3>
        <p class="entry__host">${escapeHtml(item.host)} · ${escapeHtml(formatDate(item.date))}${item.approx ? " (date unconfirmed)" : ""}</p>
        ${whenLine}
        ${item.prize ? `<p class="entry__prize">Prize — <b>${escapeHtml(item.prize)}</b></p>` : ""}
        ${registration.label ? `<p class="entry__reg">${escapeHtml(registration.label)}</p>` : ""}
        ${item.note ? `<p class="entry__note">${escapeHtml(item.note)}</p>` : ""}
        <div class="entry__controls">
          <label class="entry__status">
            <span>Status</span>
            <select data-act="status" aria-label="Status for ${escapeHtml(item.name)}">${statusOptions(saved.status)}</select>
          </label>
          <button class="textlink entry__save" type="button" data-act="star" aria-pressed="${saved.starred}" aria-label="Shortlist ${escapeHtml(item.name)}">${saved.starred ? "★ Saved" : "☆ Save"}</button>
        </div>
        <textarea class="entry__notes" data-act="notes" rows="1" placeholder="Idea, team, repo link…" aria-label="Notes for ${escapeHtml(item.name)}">${escapeHtml(saved.notes)}</textarea>
        <div class="entry__actions">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open listing ↗</a>
          <button class="textlink" type="button" data-act="ics" title="Add deadline to your calendar">Add to calendar</button>
          <label class="entry__regcheck"><input type="checkbox" data-act="reg" ${registration.closed ? "checked" : ""} /> Registration closed</label>
        </div>
      </div>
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
        <section class="season reveal">
          <header class="season__head">
            <h2 class="season__title">${monthLabel(key)}</h2>
            <span class="season__count">${group.length} ${group.length === 1 ? "hackathon" : "hackathons"}</span>
            <span class="season__range">${escapeHtml(deadlines[0])} → ${escapeHtml(deadlines[deadlines.length - 1])}</span>
          </header>
          <div class="entries">${group.map(entryMarkup).join("")}</div>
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
    <div class="weeks">
      ${[...groups.entries()]
        .map(
          ([key, group]) => `
        <section class="week-group reveal">
          <header class="week-group__head">
            <h2 class="week-group__title">${weekLabel(key)}</h2>
            <span class="week-group__count">${group.length} ${group.length === 1 ? "deadline" : "deadlines"}</span>
          </header>
          <div class="entries">${group.map(entryMarkup).join("")}</div>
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

  el("standing").innerHTML = counts
    .map(
      (entry) => `
      <div class="standing__row">
        <span>${entry.label}</span>
        <span class="standing__bar"><span class="standing__fill" style="width:${(entry.count / max) * 100}%"></span></span>
        <span class="standing__count">${entry.count}</span>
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
  observeReveals();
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

function updateStar(entry, id) {
  const saved = state.items[id];
  saved.starred = !saved.starred;
  saveState();
  entry.classList.toggle("is-starred", saved.starred);
  const button = entry.querySelector('[data-act="star"]');
  button.setAttribute("aria-pressed", String(saved.starred));
  button.textContent = saved.starred ? "★ Saved" : "☆ Save";
  renderStats(visibleItems());
}

function updateStatus(entry, id, value) {
  state.items[id].status = value;
  saveState();
  entry.classList.toggle("is-done", DECIDED.has(value));
  renderStats(visibleItems());
}

function updateRegistration(entry, id, closed) {
  state.items[id].regClosed = closed;
  saveState();
  renderStats(visibleItems());
}

board.addEventListener("click", (event) => {
  const entry = event.target.closest(".entry");
  if (!entry) return;
  const id = Number(entry.dataset.id);
  const action = event.target.closest("[data-act]")?.dataset.act;

  if (action === "star") updateStar(entry, id);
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
  const entry = event.target.closest(".entry");
  if (!entry) return;
  const id = Number(entry.dataset.id);
  const action = event.target.dataset.act;

  if (action === "status") updateStatus(entry, id, event.target.value);
  if (action === "reg") updateRegistration(entry, id, event.target.checked);
  if (action === "notes") {
    state.items[id].notes = event.target.value;
    clearTimeout(notesTimer);
    saveState();
  }
});

board.addEventListener("input", (event) => {
  if (event.target.dataset.act !== "notes") return;
  const entry = event.target.closest(".entry");
  const id = Number(entry.dataset.id);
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

el("searchJump").addEventListener("click", () => {
  el("search").scrollIntoView({ behavior: "smooth", block: "center" });
  el("search").focus({ preventScroll: true });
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

/* ------------------------------------------------- motion layer */
/* Scroll-reveal + real canvas snow + a man walking down the snow road.
   Motion only: no layout, copy, data or storage changes. Reveal styles
   live under html.motion in tracker.css, so without JS - or with reduced
   motion - everything is simply visible. The localStorage key is
   untouched (cyops.hackathon-tracker.v1).
   The hero is a video of the ORIGINAL man from the preview - back
   view, beige coat, unchanged - walking normally away down the snow
   road from where he is. He is not turned around and not redrawn.
   The video is assembled from base64 chunks and loops
   natively (initHeroVideo), and real canvas snow falls over
   the whole scene. */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;

function observeReveals() {
  const nodes = document.querySelectorAll(".reveal:not(.is-in)");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
  }
  nodes.forEach((node) => {
    /* Stagger cards inside a group so they arrive one after another. */
    if (node.classList.contains("entry") && node.parentElement) {
      const index = Array.from(node.parentElement.children).indexOf(node);
      node.style.transitionDelay = `${(index % 4) * 60}ms`;
    }
    revealObserver.observe(node);
  });
}

/* Real snow: a canvas over the hero with many flakes of varied size,
   speed, opacity and sideways drift. Near flakes are large, fast and
   bright; far flakes are small, slow and faint; every flake flutters
   side to side as it falls and drifts with the wind, then wraps to the
   top. Paused while the hero is off-screen or the tab is hidden, and
   never started at all with reduced motion. */
function initSnow() {
  if (prefersReducedMotion) return;
  const canvas = document.getElementById("heroSnow");
  const hero = document.querySelector(".hero");
  if (!canvas || !hero || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  let flakes = [];
  let heroVisible = true;
  let raf = 0;
  let running = false;

  function seed() {
    const w = canvas.width;
    const h = canvas.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const count = Math.round(Math.min(160, Math.max(60, w / dpr / 9)));
    flakes = Array.from({ length: count }, () => {
      const depth = Math.random(); // 0 = far, 1 = near
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: (0.8 + depth * 3.4) * dpr,
        speed: (0.35 + depth * 1.25) * dpr,
        sway: (0.3 + Math.random() * 0.9) * dpr,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.02,
        opacity: 0.45 + depth * 0.5,
        wind: (-0.25 + Math.random() * 0.5) * dpr,
      };
    });
  }

  function sizeCanvas() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    seed();
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    flakes.forEach((f) => {
      f.y += f.speed;
      f.phase += f.swaySpeed;
      f.x += f.wind + Math.sin(f.phase) * f.sway;
      if (f.y > h + f.r * 2) {
        f.y = -f.r * 2;
        f.x = Math.random() * w;
      }
      if (f.x > w + f.r * 2) f.x = -f.r * 2;
      if (f.x < -f.r * 2) f.x = w + f.r * 2;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 1.7, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96, 118, 138, ${0.18 * f.opacity})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.fill();
    });
  }

  function loop() {
    if (!document.hidden && heroVisible) draw();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  sizeCanvas();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
      },
      { threshold: 0 },
    ).observe(hero);
  }
  window.addEventListener("resize", sizeCanvas);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
  start();
}


/* Hero video: the original man walking down the snow road. It loops
   natively - no fade at the loop point, because fading the video out
   left the hero blank white for a beat every loop. The jump at the
   loop point (far man back to medium man, same snow road) is brief
   and the scene never goes blank. With reduced motion the video is
   paused on its first frame (the original photo). */
function initHeroVideo() {
  const video = document.querySelector(".hero__video");
  if (!video) return;
  if (prefersReducedMotion) {
    video.removeAttribute("autoplay");
    video.pause();
    return;
  }
  /* The walking video is stored as four small base64 text chunks
     (assets/hero-walk-*.txt) so it can be deployed as text files.
     Assemble them into a data URI, then play and loop. Until it
     loads, the video's poster - the original photo of the man -
     is what shows, so the hero is never blank. */
  const parts = (video.dataset.videoParts || "").split(",").filter(Boolean);
  if (parts.length) {
    Promise.all(parts.map((part) => fetch(part).then((r) => r.text())))
      .then((chunks) => {
        video.src = "data:video/mp4;base64," + chunks.join("");
        video.loop = true;
        return video.play();
      })
      .catch(() => {});
  } else {
    video.loop = true;
    video.play().catch(() => {});
  }
}

function initMotion() {
  if (prefersReducedMotion) {
    document.querySelectorAll(".reveal").forEach((node) => node.classList.add("is-in"));
    initHeroVideo();
    return;
  }
  document.documentElement.classList.add("motion");
  initHeroVideo();
  initSnow();

  /* Static sections reveal too, not just the rendered board. */
  [".brand", ".hero", ".intro", ".next", ".summary", ".standing", ".finder", ".footer"].forEach(
    (selector) => {
      const node = document.querySelector(selector);
      if (node) node.classList.add("reveal");
    },
  );
  observeReveals();
  /* No parallax, no photo drift: the landscape stays still so the
     walking man — not the photo — is the thing that moves. */
}

/* --------------------------------------------------------------------- boot */

loadState();
syncUi();
initMotion();
render();

/* ------------------------------------------------- next countdown */
/* One quiet line under the next deadline, ticking once a second. */
(function nextCountdown() {
  const node = el("nextCountdown");
  if (!node) return;
  const tick = () => {
    const upcoming = [...HACKATHONS]
      .map((h) => ({ h, end: new Date(`${h.date}T23:59:59`) }))
      .filter((x) => x.end.getTime() > Date.now())
      .sort((a, b) => a.end - b.end)[0];
    if (!upcoming) {
      node.textContent = "Every deadline in this list has passed.";
      return;
    }
    const diff = Math.max(0, upcoming.end.getTime() - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor(diff / 3600000) % 24;
    const m = Math.floor(diff / 60000) % 60;
    const sec = Math.floor(diff / 1000) % 60;
    node.textContent =
      `${d} ${d === 1 ? "day" : "days"}, ${h} ${h === 1 ? "hour" : "hours"}, ` +
      `${m} ${m === 1 ? "minute" : "minutes"}, ${sec} ${sec === 1 ? "second" : "seconds"} left`;
  };
  tick();
  setInterval(tick, 1000);
})();
