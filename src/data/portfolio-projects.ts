import { DATA } from "@/data/resume";

export const portfolioProjects = [
  {
    title: "Doodle",
    summary: "A Solana escrow prototype for freelance milestone payments.",
    detail: "An Anchor program holds funds in program-controlled vaults and releases them on approval or timeout. The prototype is not deployed.",
    screenshot: null,
  },
  {
    title: "ZEKURA",
    summary: "A Midnight exchange prototype that keeps order details off the public ledger.",
    detail: "A Compact contract records order commitments. An off-chain matcher sees the orders and proposes fills.",
    screenshot: { width: 1440, height: 900, alt: "Zekura trading screen with a price chart and order panel" },
  },
  {
    title: "Kairos",
    summary: "A Stellar smart wallet that gives trading agents limited, revocable access.",
    detail: "Soroban contracts check spend limits and allowed assets before approving actions. The demo uses testnet and paper trading.",
    screenshot: { width: 2308, height: 1247, alt: "Kairos project homepage" },
  },
  {
    title: "Voyra",
    summary: "A shared trip planner for saving places and building itineraries.",
    detail: "Collaborators collect places in a shared trip workspace, see them on a map, and organize them into an itinerary.",
    screenshot: { width: 1397, height: 755, alt: "Voyra trip page with the trip overview and activity cards" },
  },
].map(entry => {
  const project = DATA.projects.find(project => project.title === entry.title);
  if (!project) throw new Error(`Missing project: ${entry.title}`);
  return { ...project, ...entry };
});
