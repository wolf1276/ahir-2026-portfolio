export const person = {
  name: "Ahir Sarkar",
  site: "https://www.ahirrr.in",
  github: "https://github.com/wolf1276",
  linkedin: "https://www.linkedin.com/in/ahir-sarkar/",
  x: "https://x.com/ahirgrinds",
  medium: "https://medium.com/@ahirsarkar2022",
  email: "mailto:ahirsarkar2022@gmail.com",
  description: "Ahir Sarkar is a developer in Kolkata building blockchain protocols, data tools, and backend systems in Rust, TypeScript, and Python.",
} as const;

export type Project = {
  slug: string;
  name: string;
  area: string;
  status: string;
  summary: string;
  challenge: string;
  decisions: readonly { title: string; text: string }[];
  verification: string;
  stack: readonly string[];
  flow: readonly string[];
  source: string;
  tint: "mint" | "gold" | "blue";
  image?: string;
  demo?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "aftertrace", name: "Aftertrace", area: "Data infrastructure", status: "Local prototype",
    summary: "A workbench for tracing data incidents through schema, lineage, and executable checks.",
    challenge: "An incident investigator needs to know what a dataset is supposed to contain and what depends on it. Yesterday’s answer is not evidence that today’s data is correct.",
    decisions: [
      { title: "Separate context from execution", text: "HydraDB holds the catalog and lineage. Diagnostic queries run against a disposable DuckDB fixture, not against the context store or a production warehouse." },
      { title: "Start with reproducible failures", text: "A seeded fulfillment fixture models healthy, duplicate, and stale data. Executable invariants check event identity and accounting before any repair workflow is in scope." },
    ],
    verification: "The repository documents 11 executable invariants and a 41-test baseline with opt-in HydraDB checks enabled. No hosted product or automated repair is claimed.",
    stack: ["Python", "DuckDB", "HydraDB", "Docker"], flow: ["Warehouse fixture", "Lineage graph", "Invariant checks"],
    source: "https://github.com/wolf1276/aftertrace", tint: "mint",
  },
  {
    slug: "avensdex", name: "Avensdex", area: "Exchange infrastructure", status: "Fuji · paused",
    summary: "A deterministic order matcher and signed settlement path for a perpetual exchange prototype.",
    challenge: "Matching an order off-chain is cheap, but the contract still has to enforce who authorized the trade, how much was filled, and whether collateral balances reconcile.",
    decisions: [
      { title: "Match off-chain, settle on-chain", text: "A TypeScript matcher orders requests deterministically. EIP-712 signatures bind each side of a trade, and the contracts enforce cumulative fills and cancellation." },
      { title: "Keep a single collateral ledger", text: "The vault accounts for free collateral, order escrow, margins, and fees together so the settlement path can check exact balance changes." },
    ],
    verification: "The public repository records the Fuji deployment and binding transactions. The contracts are paused, mainnet is disabled, and there are no public fills.",
    stack: ["TypeScript", "Solidity", "Foundry", "Avalanche"], flow: ["Signed orders", "Off-chain matcher", "Vault settlement"],
    source: "https://github.com/wolf1276/avensdex", tint: "gold",
  },
  {
    slug: "doodle", name: "PayGig", area: "Payment protocols", status: "Pre-deployment",
    summary: "A Solana escrow prototype that releases freelance payments against explicit milestones.",
    challenge: "A client needs proof that their money is held for the job, while a freelancer needs to know the payout rules cannot change halfway through.",
    decisions: [
      { title: "Keep job metadata out of the vault", text: "Separate Anchor programs own job records and custody. Program-derived token vaults hold milestone funds without a private-key holder who can withdraw them at will." },
      { title: "Make reputation reproducible", text: "Reputation derives from on-chain activity instead of trusting a platform’s private score. The repository documents payout rules and their test coverage." },
    ],
    verification: "Previously shown here as Doodle, the repository is now named PayGig. It documents local tests and an implementation matrix. The contracts are not deployed to devnet or mainnet, and disputes are not implemented.",
    stack: ["Rust", "Anchor", "Solana"], flow: ["Client funds", "Milestone vault", "Rule-based payout"],
    source: "https://github.com/wolf1276/doodle-hexafalls", tint: "blue",
  },
  {
    slug: "shadowcompute", name: "ShadowCompute", area: "Private payments", status: "Local/testnet prototype",
    summary: "Prepaid AI credits with private spending on Midnight and a refund path for unused credits.",
    challenge: "An inference gateway needs to check that a request was paid for without publishing the user’s entire credit history.",
    decisions: [
      { title: "Separate the treasury and credit ledger", text: "An EVM test treasury holds deposits. Midnight tracks credit entitlements, credit spends, and refund proofs." },
      { title: "Treat the bridge trust as explicit", text: "The prototype uses a trusted relay, not a trustless bridge. The inference gateway checks finalized one-use receipts before consuming a credit." },
    ],
    verification: "The demo depends on local services and a valueless test token. A hosted interface does not mean the inference backend or bridge is publicly deployed.",
    stack: ["Midnight", "Compact", "Solidity", "TypeScript"], flow: ["Test treasury", "Private credit", "Inference receipt"],
    source: "https://github.com/wolf1276/shadowcompute", tint: "mint",
  },
  {
    slug: "kairos", name: "Kairos", area: "Stellar applications", status: "Testnet / paper trading",
    summary: "A Soroban smart wallet that constrains what a trading agent can propose and execute.",
    challenge: "A wallet owner needs a way to delegate limited actions without handing over a private key or trusting the agent to enforce its own rules.",
    decisions: [
      { title: "Make the agent advisory", text: "The off-chain pipeline proposes an action. Wallet and policy contracts enforce revocable delegation, spend limits, asset filters, and time restrictions." },
    ],
    verification: "The repository documents a Stellar testnet and paper-trading flow. Live on-chain trading is still in development.",
    stack: ["Stellar", "Soroban", "TypeScript"], flow: ["Proposal", "Policy check", "Smart wallet"],
    source: "https://github.com/wolf1276/kairos", image: "/kairos-banner.png", tint: "gold",
  },
  {
    slug: "zekura", name: "Zekura", area: "Privacy engineering", status: "Prototype",
    summary: "A confidential limit-order exchange using commitments on Midnight and off-chain matching.",
    challenge: "A public order book can expose the price and size of an unfilled order before the trader wants that information revealed.",
    decisions: [
      { title: "Keep orders off the public ledger", text: "The chain records order commitments and lifecycle state. A matcher handles order contents off-chain, while settlement checks the relevant proofs." },
    ],
    verification: "The public repository documents the contract, matcher, and web app. This portfolio does not claim production liquidity or independent security assurance.",
    stack: ["Midnight", "Compact", "TypeScript"], flow: ["Order commitment", "Matcher", "Settlement"],
    source: "https://github.com/wolf1276/ZEKURA", image: "/zekura-banner.png", tint: "blue",
  },
  {
    slug: "voyra", name: "Voyra", area: "Full-stack applications", status: "Web demo",
    summary: "A shared travel planner for saving meaningful places and assembling trips together.",
    challenge: "When plans are scattered between chat, maps and notes, it is hard for two people to share one useful itinerary.",
    decisions: [
      { title: "Keep planning and discovery together", text: "The interface brings saved places, custom markers, and shared itineraries into one trip workspace." },
    ],
    verification: "The project has a public source repository and web demo. No usage or adoption figures are claimed.",
    stack: ["React", "TypeScript", "Node.js"], flow: ["Save places", "Build itinerary", "Share trip"],
    source: "https://github.com/wolf1276/travel", demo: "https://travel-clarion-fry.vercel.app/", image: "/travel-banner.png", tint: "mint",
  },
];
