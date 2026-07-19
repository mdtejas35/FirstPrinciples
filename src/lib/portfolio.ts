// ============================================================================
// PORTFOLIO DATA — single source of truth.
// Update these numbers each quarter and the whole site refreshes.
// Values sourced from Consolidated_Portfolio.xlsx.
// ============================================================================

export const meta = {
  asOf: "July 2026",
  currency: "INR",
};

export const totals = {
  netWorth: 7_177_475,
  invested: 6_119_446,
  pnl: 1_058_029,
  pnlPct: 17.3,
};

// Category colors reused across every chart so the site reads as one system.
export const palette = {
  emerald: "#10b981",
  sky: "#0ea5e9",
  amber: "#f59e0b",
  violet: "#8b5cf6",
  zinc: "#a1a1aa",
  rose: "#f43f5e",
};

export type Slice = {
  name: string;
  sub?: string;
  current: number; // ₹
  currentPct: number; // %
  targetPct: number; // %
  color: string;
};

export type ReasonBlock = {
  heading: string;
  body: string | string[]; // one string (split on blank lines) or an array of paragraphs
  bullets?: string[];
  links?: { label: string; url: string }[];
  video?: { title: string; id: string }; // YouTube video id
};

export type Breakdown = {
  id: string;
  title: string;
  kicker: string;
  theme: string; // section accent color (hex)
  basis: string; // "% of net worth" | "% of equity"
  insight: string;
  slices: Slice[];
  reasoning?: ReasonBlock[]; // "the why" — the personal reasoning
  gap: string[]; // "how I'll close the gap" steps
};

// ---------------------------------------------------------------------------
// §1 — Asset allocation (% of net worth)
// ---------------------------------------------------------------------------
export const assetClass: Breakdown = {
  id: "asset-class",
  title: "Asset allocation",
  kicker: "Section 1",
  theme: "#10b981",
  basis: "% of net worth",
  insight:
    "On paper I'd be 100% equity. The only reason I'm not is a small arbitrage sleeve for short-term goals and my emergency fund.",
  slices: [
    { name: "Equity", current: 5_462_467, currentPct: 76.1, targetPct: 85, color: palette.emerald },
    { name: "Debt (Arbitrage)", current: 842_000, currentPct: 11.7, targetPct: 10, color: palette.sky },
    { name: "FD", current: 360_000, currentPct: 5.0, targetPct: 0, color: palette.amber },
    { name: "Cash", current: 250_000, currentPct: 3.5, targetPct: 3.5, color: palette.zinc },
    { name: "Others", sub: "Gold · NPS · Alt", current: 263_008, currentPct: 3.7, targetPct: 1.5, color: palette.violet },
  ],
  reasoning: [
    {
      heading: "Why not just 100% equity?",
      body:
        [
          "Academically, an all-equity portfolio is the right call for money I won't touch for 10+ years, and the research backs it.",
          "But I have short-term goals and need an emergency fund, and that money can't sit in equity that might be down 30% the year I need it.",
          "So I keep a small debt sleeve just for those needs. It isn't a hedge on my equity; it's a separate bucket with a short horizon.",
        ],
      links: [{ label: "The research (SSRN paper)", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4590406" }],
      video: { title: "The case for 100% equities", id: "-nPon8Ad_Ug" },
    },
    {
      heading: "The debt sleeve is pure arbitrage",
      body:
        [
          "It's all arbitrage funds, not fixed deposits. Arbitrage is taxed like equity, so it does an FD's job far more tax-efficiently.",
          "I looked at hybrid SIFs too, but those suit longer horizons, and this money is explicitly short-term, for goals and emergencies.",
          "So I keep it simple: arbitrage for the debt sleeve, pure equity funds for everything else. No hybrids trying to be both.",
        ],
    },
    {
      heading: "Little to no gold",
      body:
        [
          "I already hold close to ₹1 crore of gold through family jewellery, so adding more inside this portfolio makes no sense; the exposure is already there.",
          "Gold has also been a mediocre long-run asset, and after its recent run-up, expected returns look even lower.",
          "The plan is to sell the small gold holdings here and move the proceeds into equity.",
        ],
      video: { title: "Has gold actually been a good investment?", id: "ulgqlQWlPbo" },
    },
  ],
  gap: [
    "Divert every new rupee of savings into whichever asset class is below target — grow into the allocation instead of selling to rebalance.",
    "Move the maturing FD out of fixed deposits and into the arbitrage sleeve, which does the same job more tax-efficiently.",
    "Sell the gold held in this portfolio and redirect it into equity.",
  ],
};

// ---------------------------------------------------------------------------
// §2 — Direct stocks vs Mutual funds (% of equity)
// ---------------------------------------------------------------------------
export const directIndirect: Breakdown = {
  id: "direct-vs-mf",
  title: "Direct stocks vs Mutual funds",
  kicker: "Section 2",
  theme: "#8b5cf6",
  basis: "% of equity",
  insight:
    "Funds do the heavy lifting. My direct stocks are a handful of old winners I'm holding, not adding to, because I don't have the time or the risk appetite to run a concentrated stock book.",
  slices: [
    { name: "Direct stocks", current: 1_110_722, currentPct: 20.3, targetPct: 20, color: palette.emerald },
    { name: "Mutual funds / ETFs", current: 4_351_745, currentPct: 79.7, targetPct: 80, color: palette.sky },
  ],
  reasoning: [
    {
      heading: "Why mostly funds, not stocks",
      body:
        [
          "Two reasons. First, time. Picking and tracking individual stocks properly is a full-time job, and I don't have the hours for it. Funds keep me diversified without that overhead.",
          "Second, risk. I'm already close to 100% equity, and concentrated single-stock bets stack more risk on top of that. I'm comfortable with equity risk; I'm not looking to amplify it by running a stock-picking portfolio.",
          "My one hard rule: no single stock goes past 10% of the book.",
        ],
      video: { title: "On the risk of concentrated stock bets", id: "RxCqxhRsHiY" },
    },
    {
      heading: "The direct book is old winners I just hold",
      body:
        [
          "Every direct position is at least two years old, and all of them have at least doubled.",
          "I'm not adding to direct stocks right now, and I'm not selling the rest either. They're doing fine, so I let them run and send new money to funds instead.",
        ],
    },
    {
      heading: "Aster DM: a healthcare pivot (and a Goa story)",
      body:
        [
          "I've held Aster DM for over three years, from back when roughly 70% of its revenue came from the Gulf, a business they've since sold.",
          "At some point it paid me ₹60,000 in dividends, and I blew every rupee of it on my bachelor party in Goa. Best money I've ever spent. Money is just a tool for happiness and for hitting your goals.",
        ],
    },
    {
      heading: "Narayana Hrudayalaya: my highest-conviction position",
      body:
        [
          "NH is the big one. A genuinely unique business model, a strong pedigree and reputation, and now expanding into the UK.",
          "It's the position I've studied most deeply, and it deserves a proper write-up of its own — so I'll publish a separate deep-dive on how I analysed it. (That's a record of my process, not a recommendation.)",
        ],
    },
  ],
  gap: [
    "Already at target, so there's nothing to force. New money flows to funds and keeps the split near 20/80.",
    "Not adding to direct stocks for now. I'll only ever add on real conviction, never to hit a number.",
    "Hard rule: no single stock goes past 10% of the book.",
  ],
};

// ---------------------------------------------------------------------------
// §3 — Active vs Passive (% of equity)
// ---------------------------------------------------------------------------
export const activePassive: Breakdown = {
  id: "active-vs-passive",
  title: "Active vs Passive",
  kicker: "Section 3",
  theme: "#f59e0b",
  basis: "% of equity",
  insight:
    "A passive index core keeps costs low and captures the market; active satellites (direct stocks + select funds) are where I try to add edge. Nudging slightly toward passive over time.",
  slices: [
    { name: "Active", sub: "Direct stocks + active funds", current: 3_411_245, currentPct: 62.4, targetPct: 60, color: palette.violet },
    { name: "Passive", sub: "Index funds + ETFs", current: 2_051_222, currentPct: 37.6, targetPct: 40, color: palette.emerald },
  ],
  gap: [
    "Route a larger share of new SIPs into index funds/ETFs.",
    "Trim or hold active funds that don't justify their fee.",
  ],
};

// ---------------------------------------------------------------------------
// §5 — Geography (% of equity), wrapper-based, unified 4-way split
// ---------------------------------------------------------------------------
export const geography: Breakdown = {
  id: "geography",
  title: "Geography",
  kicker: "Section 5",
  theme: "#0ea5e9",
  basis: "% of equity",
  insight:
    "Going global isn't about chasing US returns. Over the long run, domestic and world stocks are less correlated than stocks and bonds, so global equity is my best tool for smoothing volatility.",
  slices: [
    { name: "India", current: 4_386_562, currentPct: 80.3, targetPct: 60, color: palette.emerald },
    { name: "US", current: 439_262, currentPct: 8.0, targetPct: 20, color: palette.sky },
    { name: "Developed ex-US", current: 363_567, currentPct: 6.7, targetPct: 15, color: palette.violet },
    { name: "Emerging (ex-India)", current: 269_231, currentPct: 4.9, targetPct: 5, color: palette.amber },
  ],
  reasoning: [
    {
      heading: "Why go global at all",
      body:
        [
          "Global diversification is the most underrated tool I know of for long-term investing.",
          "The insight that sold me: over long horizons, domestic and global stocks have historically been less correlated with each other than stocks are with bonds. In plain terms, spreading equity across the world smooths the ride more effectively than the textbook move of adding bonds.",
          "So if I want to dampen volatility without giving up equity's returns, global equity is a better lever than bonds. And I do it through broad ETFs rather than foreign direct stocks, so the diversification is real and the upkeep is low.",
        ],
      links: [{ label: "AQR — International Diversification Works (Eventually)", url: "https://www.aqr.com/Insights/Research/Journal-Article/International-Diversification-Works-Eventually" }],
    },
    {
      heading: "Why not just buy one whole-world index?",
      body:
        [
          "The obvious move is to buy a single total-world index fund and call it a day. Honestly, that's a good option, and for most people it's plenty.",
          "But there's a nuance worth teaching. Decades of research, summed up in the Fama-French five-factor model, show that certain kinds of stocks have earned better returns with lower volatility over the long run: smaller companies, cheaper 'value' companies, and financially strong businesses that are profitable and conservative with how they deploy capital.",
          "A plain market-cap index just gives you the market. A factor-tilted approach leans, gently and systematically, toward those better-rewarded corners of it.",
        ],
      links: [{ label: "Fama & French (2015) — A Five-Factor Asset Pricing Model", url: "https://www.sciencedirect.com/science/article/abs/pii/S0304405X14002323" }],
    },
    {
      heading: "Why Dimensional and Avantis",
      body: "These two fund houses are how I get that factor tilt without betting on a star manager. What I like about them:",
      bullets: [
        "Pedigree. They're built directly on the academic research, not on marketing.",
        "Low intervention. They tilt toward the factors systematically and otherwise stay out of the way.",
        "They don't blindly track an index. A hyped name doesn't get bought just because it entered a benchmark (think SpaceX) unless it meets their criteria first, which avoids overpaying at index inclusion.",
        "Real diversification. Each fund holds thousands of companies and is far less top-heavy than a cap-weighted index. The 'Magnificent Seven' mega-caps are about a third of the S&P 500 today, and the top ten names sit near 40% of it; in a broadly spread, value-tilted fund like these, that same group carries a much smaller weight.",
        "Cost is about as low as this style gets.",
      ],
    },
    {
      heading: "Why five funds, not one",
      body:
        "I split the global sleeve across five ETFs by region (US large, US small-cap value, developed ex-US, and emerging markets) instead of one world fund. The reason is control. Holding the regions separately lets me deliberately go overweight or underweight as valuations shift. Right now, for example, emerging markets look heated and US large-caps look stretched, so I'd rather underweight both than be forced to own them at index weight.",
    },
    {
      heading: "How I actually invest abroad",
      body: "Getting money into foreign ETFs from India has a few wrinkles. Here's the practical tour of what I've figured out:",
      bullets: [
        "Brokers. IndMoney, Vested, and Interactive Brokers (IBKR) are the usual routes. IBKR is powerful and even lets you buy Irish-domiciled ETFs, but opening an IBKR account and setting up the wire transfer is a real hassle. I already had an IndMoney account, so for me it was an easy call. I pair it with ICICI Bank for the transfer; the rates are good and the flow is genuinely easy.",
        "Tax declaration. You have to declare foreign assets when you file taxes. IndMoney gives you all the data automatically, which kills most of the hassle.",
        "US-listed vs Irish ETFs. US-listed ETFs are obligated to pay dividends, and the US withholds tax on them before you receive them (reclaimable at filing, but a pain). IBKR lets you buy Irish-domiciled ETFs that accumulate instead of paying dividends, sidestepping that. The US funds I hold pay only low dividends, so for me it's a minor drag.",
        "The remittance limit. You can send up to ₹10 lakh abroad in a financial year with no tax collected at source. Above that, investment remittances attract 20% TCS on the excess (as of 2026). It isn't really a cost, though: the TCS is adjustable against your income tax, so you get it back when you file.",
        "My routine. Invest up to ₹10 lakh a year through IndMoney and max it out across the year. I'm about ₹6.25 lakh in so far, with the rest still to go.",
      ],
      links: [{ label: "TCS on foreign remittances (ClearTax)", url: "https://cleartax.in/s/tax-on-foreign-remittance" }],
    },
  ],
  gap: [
    "Send up to ₹10 lakh a year abroad via IndMoney, split across the five-fund ladder until each reaches its target weight.",
    "Let India's share drift down naturally as global contributions grow, instead of selling Indian holdings.",
    "Tilt each year's contributions by region: lean away from what looks expensive (EM, US large-cap) and toward what doesn't.",
  ],
};

// Fund-level target ladder inside the global sleeve (% of equity)
export type LadderRow = { fund: string; symbol: string; tier: string; current: number; currentPct: number; targetPct: number };
export const globalLadder: LadderRow[] = [
  { fund: "Avantis U.S. Equity ETF", symbol: "AVUS", tier: "US", current: 122_174, currentPct: 2.2, targetPct: 10 },
  { fund: "Avantis U.S. Small Cap Value", symbol: "AVUV", tier: "US", current: 256_668, currentPct: 4.7, targetPct: 10 },
  { fund: "Dimensional Intl Core Equity", symbol: "DFAI", tier: "Developed ex-US", current: 190_295, currentPct: 3.5, targetPct: 7.5 },
  { fund: "Avantis Intl Small Cap Value", symbol: "AVDV", tier: "Developed ex-US", current: 186_314, currentPct: 3.4, targetPct: 7.5 },
  { fund: "Avantis Emerging Markets Equity", symbol: "AVEM", tier: "Emerging", current: 259_170, currentPct: 4.7, targetPct: 5 },
];

export const breakdowns: Breakdown[] = [assetClass, directIndirect, activePassive, geography];

// ---------------------------------------------------------------------------
// Long-run projection (from the Calculator sheet, 15-year horizon)
// ---------------------------------------------------------------------------
export const projection = {
  horizonYears: 15,
  assumedEquityCagr: 12,
  endValue: 34_500_072,
  // [year, total net worth ₹]
  series: [
    [0, 7_177_475],
    [1, 7_948_152],
    [2, 8_805_461],
    [3, 9_759_405],
    [4, 10_821_159],
    [5, 12_003_209],
    [6, 13_319_510],
    [7, 14_785_657],
    [8, 16_419_079],
    [9, 18_239_262],
    [10, 20_267_986],
    [11, 22_529_601],
    [12, 25_051_333],
    [13, 27_863_623],
    [14, 31_000_514],
    [15, 34_500_072],
  ] as [number, number][],
};

// ---------------------------------------------------------------------------
// Formatting helpers (Indian numbering)
// ---------------------------------------------------------------------------
export function inrShort(n: number): string {
  if (Math.abs(n) >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (Math.abs(n) >= 1_00_000) return `₹${(n / 1_00_000).toFixed(1)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

export function inrFull(n: number): string {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

export function pct(n: number): string {
  return `${n.toFixed(1)}%`;
}
