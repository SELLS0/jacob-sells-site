export type KiteStock = {
  ticker: string;
  name: string;
  sector: string;
  expectedReturn: number;
  color: string;
};

export const kiteStocks: KiteStock[] = [
  { ticker: "VTI", name: "Total US Market", sector: "Broad Index", expectedReturn: 8, color: "#22c55e" },
  { ticker: "NVDA", name: "NVIDIA", sector: "Semiconductors", expectedReturn: 18, color: "#16a34a" },
  { ticker: "SCHD", name: "Schwab Dividend ETF", sector: "Dividend Income", expectedReturn: 9, color: "#4ade80" },
  { ticker: "MSFT", name: "Microsoft", sector: "Software", expectedReturn: 12, color: "#15803d" },
  { ticker: "V", name: "Visa", sector: "Payments", expectedReturn: 11, color: "#86efac" },
  { ticker: "AAPL", name: "Apple", sector: "Consumer Tech", expectedReturn: 13, color: "#166534" },
  { ticker: "GOOGL", name: "Alphabet", sector: "Internet", expectedReturn: 12, color: "#4d7c0f" },
  { ticker: "AMZN", name: "Amazon", sector: "E-Commerce", expectedReturn: 14, color: "#65a30d" },
];

export const MAX_HOLDINGS = 5;
export const STARTING_VALUE = 10000;
export const PROJECTION_YEARS = 20;
