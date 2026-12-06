export const projectCaseStudies = {
  doodle: {
    name: "PayGig",
    label: "Solana milestone escrow",
    description: "PayGig is Ahir Sarkar’s Solana escrow prototype for freelance milestones, using Rust and Anchor. It is not deployed.",
    implementation: "An Anchor program holds funds in program-controlled vaults. Approval or a timeout can release payment under the protocol rules. The source repository documents the local tests and which features are implemented.",
    technologies: ["Rust", "Anchor", "Solana"],
    imageWidth: 3167, imageHeight: 1712, imageAlt: "Landing page for the PayGig project under its former name, Doodle",
  },
  zekura: {
    name: "Zekura",
    label: "Private order matching on Midnight",
    description: "Zekura is a Midnight exchange prototype that records order commitments on-chain while matching orders off-chain.",
    implementation: "A Compact contract records order commitments and settlement state. The off-chain matcher sees the order contents and proposes fills. Order details are kept off the public ledger, not hidden from the matcher.",
    technologies: ["Midnight", "Compact", "TypeScript", "React"],
    imageWidth: 1440, imageHeight: 900, imageAlt: "Zekura trading interface with price chart and order panel",
  },
  kairos: {
    name: "Kairos",
    label: "Policy-controlled wallet on Stellar",
    description: "Kairos is a Stellar smart wallet prototype that gives trading agents limited, revocable permissions. It uses testnet and paper trading.",
    implementation: "The agent proposes trades off-chain. Soroban contracts check delegation, spend limits, and allowed assets before execution. Users can revoke permissions without handing over their private keys.",
    technologies: ["Stellar", "Soroban", "TypeScript", "React", "Node.js"],
    imageWidth: 2308, imageHeight: 1247, imageAlt: "Kairos project landing page",
  },
  voyra: {
    name: "Voyra",
    label: "Shared trip planner",
    description: "Voyra is a travel planning app for saving places, seeing them on a map, and building a shared trip itinerary.",
    implementation: "Voyra brings saved locations, map markers, and itinerary views into a shared trip workspace. The public demo and source repository are linked below.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    imageWidth: 1397, imageHeight: 755, imageAlt: "Voyra trip overview and activity cards",
  },
} as const;

export function getCaseStudy(slug: string) {
  return Object.hasOwn(projectCaseStudies, slug)
    ? projectCaseStudies[slug as keyof typeof projectCaseStudies]
    : undefined;
}
