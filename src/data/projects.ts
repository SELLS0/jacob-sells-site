export type ProjectId = "stratum" | "kite" | "coasty";

export const projects: Record<
  ProjectId,
  {
    name: string;
    tagline: string;
    accent: string;
    problem: string;
    solution: string;
    result: string;
    future: string;
    demoLabel: string;
  }
> = {
  stratum: {
    name: "Stratum",
    tagline: "Construction ticket scanning & material logging",
    accent: "#f97316",
    problem:
      "Contractors scan material delivery tickets to Dropbox but never enter them into Excel, or enter them wrong. A ticket workflow that should take minutes was consuming up to a week of engineering time per job.",
    solution:
      "An AI-powered platform that reads incoming tickets, flags duplicates, and drops clean rows into a searchable, exportable material log, with role-based access for office and field teams.",
    result:
      "Thousands of tickets processed. A week-long manual workflow reduced to minutes.",
    future: "Growing into a complete construction operations platform.",
    demoLabel: "Drag a scanned ticket into the log",
  },
  kite: {
    name: "Kite",
    tagline: "Long-term investment planning & portfolio analytics",
    accent: "#22c55e",
    problem:
      "Investors struggle to visualize what long-term, disciplined investing actually looks like. It's hard to stay convicted in a portfolio you can't see compounding.",
    solution:
      "Interactive dashboards that model portfolio growth, dividend income, and bear/base/bull scenarios, so investors can build conviction before volatility tests it.",
    result:
      "A planning tool built around staying disciplined, not a trading app built around reacting.",
    future: "Expanding scenario modeling and per-holding conviction journaling.",
    demoLabel: "Build a portfolio and project it forward",
  },
  coasty: {
    name: "Coasty",
    tagline: "Bar & restaurant customer engagement platform",
    accent: "#eab308",
    problem:
      "Restaurants and bars struggle to create customer engagement beyond simply serving food and drinks. There's no easy way to turn a slow Tuesday table into a returning customer.",
    solution:
      "A scan-to-play platform: guests scan a table code, pick a character, and jump into bar trivia and party games while the venue collects real engagement data and issues loyalty rewards automatically.",
    result: "Digital engagement and loyalty running on tables that used to just hold coasters.",
    future: "Expanding the game library and venue reward automation.",
    demoLabel: "Scan in, pick a character, and play",
  },
};
