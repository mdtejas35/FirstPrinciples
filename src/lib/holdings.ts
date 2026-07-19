export type Holding = {
  name: string;
  symbol?: string;
  assetClass: "Equity" | "Debt" | "FD" | "Cash" | "Others";
  kind: "Direct" | "Fund" | "Other";
  style?: "Active" | "Passive";
  region?: "India" | "US" | "Developed ex-US" | "Emerging";
  marketCap?: string;
  sector?: string;
  invested: number;
  value: number;
  pnlPct: number;
};

export const holdings: Holding[] = [
  { name: "Narayana Hrudayalaya", symbol: "NH", assetClass: "Equity", kind: "Direct", style: "Active", region: "India", marketCap: "Mid Cap", sector: "Healthcare", invested: 433517, value: 610158, pnlPct: 40.7 },
  { name: "Larsen & Toubro", symbol: "LT", assetClass: "Equity", kind: "Direct", style: "Active", region: "India", marketCap: "Large Cap", sector: "Industrials", invested: 33502, value: 78916, pnlPct: 135.6 },
  { name: "Karur Vysya Bank", symbol: "KARURVYSYA", assetClass: "Equity", kind: "Direct", style: "Active", region: "India", marketCap: "Small Cap", sector: "Financials", invested: 48825, value: 148240, pnlPct: 203.6 },
  { name: "Aster DM Healthcare", symbol: "ASTERDM", assetClass: "Equity", kind: "Direct", style: "Active", region: "India", marketCap: "Mid Cap", sector: "Healthcare", invested: 66890, value: 273408, pnlPct: 308.7 },
  { name: "Mirae Smallcap250", symbol: "SMALL250", assetClass: "Equity", kind: "Fund", style: "Passive", region: "India", marketCap: "Small Cap", sector: "Diversified", invested: 188772, value: 222460, pnlPct: 17.8 },
  { name: "Mirae Nifty Midcap150", symbol: "MIDCAPETF", assetClass: "Equity", kind: "Fund", style: "Passive", region: "India", marketCap: "Mid Cap", sector: "Diversified", invested: 185832, value: 214882, pnlPct: 15.6 },
  { name: "Mirae Nifty Midcap150 Bees", symbol: "MID150BEES", assetClass: "Equity", kind: "Fund", style: "Passive", region: "India", marketCap: "Mid Cap", sector: "Diversified", invested: 66715, value: 132469, pnlPct: 98.6 },
  { name: "Motilal Nifty500 / Nifty500 ETF", symbol: "MONIFTY500", assetClass: "Equity", kind: "Fund", style: "Passive", region: "India", marketCap: "Multi-Cap", sector: "Diversified", invested: 277084, value: 278501, pnlPct: 0.5 },
  { name: "Mirae Nifty50", symbol: "NIFTYETF", assetClass: "Equity", kind: "Fund", style: "Passive", region: "India", marketCap: "Large Cap", sector: "Diversified", invested: 97043, value: 95820, pnlPct: -1.3 },
  { name: "PSU Bank Bees", symbol: "PSUBNKBEES", assetClass: "Equity", kind: "Fund", style: "Passive", region: "India", marketCap: "Sectoral", sector: "Financials", invested: 14342, value: 31185, pnlPct: 117.4 },
  { name: "Avantis U.S. Equity ETF", symbol: "AVUS", assetClass: "Equity", kind: "Fund", style: "Passive", region: "US", marketCap: "Large Cap (broad)", sector: "Diversified", invested: 122499, value: 122174, pnlPct: -0.3 },
  { name: "Avantis U.S. Small Cap Value", symbol: "AVUV", assetClass: "Equity", kind: "Fund", style: "Passive", region: "US", marketCap: "Small Cap", sector: "Diversified", invested: 257231, value: 256668, pnlPct: -0.2 },
  { name: "Motilal Oswal Nasdaq 100", symbol: "MON100", assetClass: "Equity", kind: "Fund", style: "Passive", region: "US", marketCap: "Large Cap", sector: "Technology", invested: 18375, value: 61286, pnlPct: 233.5 },
  { name: "Dimensional Intl Core Equity", symbol: "DFAI", assetClass: "Equity", kind: "Fund", style: "Passive", region: "Developed ex-US", marketCap: "Large Cap", sector: "Diversified", invested: 191445, value: 190295, pnlPct: -0.6 },
  { name: "Avantis Intl Small Cap Value", symbol: "AVDV", assetClass: "Equity", kind: "Fund", style: "Passive", region: "Developed ex-US", marketCap: "Small/Mid Cap", sector: "Diversified", invested: 191661, value: 186314, pnlPct: -2.8 },
  { name: "Avantis Emerging Markets Equity ETF", symbol: "AVEM", assetClass: "Equity", kind: "Fund", style: "Passive", region: "Emerging", marketCap: "Multi-Cap", sector: "Diversified", invested: 267774, value: 259170, pnlPct: -3.2 },
  { name: "Quant Multi Asset Allocation Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Multi-Asset", sector: "Diversified", invested: 498816, value: 533659, pnlPct: 7.0 },
  { name: "Quant Quantamental Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Multi-Cap", sector: "Diversified", invested: 428000, value: 427410, pnlPct: -0.1 },
  { name: "Quant Value Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Multi-Cap", sector: "Diversified", invested: 381000, value: 375080, pnlPct: -1.6 },
  { name: "Quant ELSS Tax Saver Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Multi-Cap", sector: "Diversified", invested: 124994, value: 166563, pnlPct: 33.3 },
  { name: "DSP Small Cap Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Small Cap", sector: "Diversified", invested: 296000, value: 297540, pnlPct: 0.5 },
  { name: "WhiteOak Capital Mid Cap Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Mid Cap", sector: "Diversified", invested: 240000, value: 240653, pnlPct: 0.3 },
  { name: "Mirae Asset ELSS Tax Saver Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Multi-Cap", sector: "Diversified", invested: 61997, value: 100130, pnlPct: 61.5 },
  { name: "Parag Parikh ELSS Tax Saver Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Multi-Cap", sector: "Diversified", invested: 44999, value: 41912, pnlPct: -6.9 },
  { name: "UTI Transportation & Logistics Fund", assetClass: "Equity", kind: "Fund", style: "Active", region: "India", marketCap: "Sectoral", sector: "Auto/Transport", invested: 55997, value: 117576, pnlPct: 110.0 },
  { name: "Mirae Asset Arbitrage Fund", assetClass: "Debt", kind: "Fund", invested: 825000, value: 842000, pnlPct: 2.1 },
  { name: "Gold ETF (ICICI Pru)", symbol: "GOLDIETF", assetClass: "Others", kind: "Fund", sector: "Gold", invested: 54538, value: 103830, pnlPct: 90.4 },
  { name: "Gold Bees", symbol: "GOLDBEES", assetClass: "Others", kind: "Fund", sector: "Gold", invested: 26600, value: 71002, pnlPct: 166.9 },
  { name: "NPS - ICICI Pension Fund", assetClass: "Others", kind: "Other", sector: "Retirement (Equity+Debt+Gov Bonds)", invested: 50000, value: 51176, pnlPct: 2.4 },
  { name: "Alternative Investment (type TBC)", assetClass: "Others", kind: "Other", sector: "Unspecified", invested: 40000, value: 37000, pnlPct: -7.5 },
  { name: "Savings Account", assetClass: "Cash", kind: "Other", invested: 250000, value: 250000, pnlPct: 0.0 },
  { name: "Fixed Deposit (bank not specified)", assetClass: "FD", kind: "Other", invested: 280000, value: 360000, pnlPct: 28.6 },
];

export type ComponentTab = { label: string; holdings: Holding[] };

export function componentsFor(id: string): ComponentTab[] {
  const eq = holdings.filter((h) => h.assetClass === "Equity");
  switch (id) {
    case "asset-class":
      return (["Equity", "Debt", "FD", "Cash", "Others"] as const)
        .map((c) => ({ label: c, holdings: holdings.filter((h) => h.assetClass === c) }))
        .filter((t) => t.holdings.length > 0);
    case "direct-vs-mf":
      return [
        { label: "Direct stocks", holdings: eq.filter((h) => h.kind === "Direct") },
        { label: "Mutual funds & ETFs", holdings: eq.filter((h) => h.kind === "Fund") },
      ];
    case "active-vs-passive":
      return [
        { label: "Active", holdings: eq.filter((h) => h.style === "Active") },
        { label: "Passive", holdings: eq.filter((h) => h.style === "Passive") },
      ];
    case "geography":
      return (["India", "US", "Developed ex-US", "Emerging"] as const)
        .map((r) => ({ label: r, holdings: eq.filter((h) => h.region === r) }))
        .filter((t) => t.holdings.length > 0);
    default:
      return [];
  }
}
