import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";
import {
  JavaScriptIcon,
  HTML5Icon,
  CSS3Icon,
  ExpressIcon,
  SQLiteIcon,
  RustIcon,
  CppIcon,
  GitIcon,
  LinuxIcon,
  VSCodeIcon,
  PostmanIcon,
  CanvaIcon,
  SolidityIcon,
  AutoCADIcon,
  RESTAPIsIcon,
  SorobanIcon,
  CompactIcon,
  SOLIDWORKSIcon,
  Fusion360Icon,
  AutodeskInventorIcon,
} from "@/components/ui/svgs/skills-icons";

export const DATA = {
  name: "Ahir Sarkar",
  initials: "AS",
  url: "https://www.ahirrr.in/",
  location: "Kolkata, India",
  locationLink: "https://www.google.com/maps/place/Kolkata",
  description: "Ahir Sarkar is a developer in Kolkata focused on blockchain protocols, backend systems, and data tooling.",
  summary:
    "I'm a computer science student at _IEM Kolkata_. I started in CAD, where a design is only useful if the parts fit. I bring that same approach to software: define what each component is responsible for, then test what happens when something fails. My current focus is _Rust and TypeScript_ for backend and protocol work, especially escrow, settlement, and data validation.",
  avatarUrl: "/me.png",
  skills: {
    "Frontend": [
      { name: "React", icon: ReactLight },
      { name: "Next.js", icon: NextjsIconDark },
      { name: "TypeScript", icon: Typescript },
      { name: "JavaScript", icon: JavaScriptIcon },
      { name: "Tailwind CSS", icon: Icons.tailwindcss },
      { name: "HTML5", icon: HTML5Icon },
      { name: "CSS3", icon: CSS3Icon },
    ],
    "Backend": [
      { name: "Node.js", icon: Nodejs },
      { name: "Express.js", icon: ExpressIcon },
      { name: "PostgreSQL", icon: Postgresql },
      { name: "SQLite", icon: SQLiteIcon },
      { name: "REST APIs", icon: RESTAPIsIcon },
    ],
    "Blockchain": [
      { name: "Soroban", icon: SorobanIcon },
      { name: "Solidity", icon: SolidityIcon },
      { name: "Compact", icon: CompactIcon },
      { name: "Rust", icon: RustIcon },
    ],
    "Languages": [
      { name: "C++", icon: CppIcon },
      { name: "Python", icon: Python },
      { name: "Java", icon: Java },
    ],
    "CAD & Design": [
      { name: "Fusion 360", icon: Fusion360Icon },
      { name: "SOLIDWORKS", icon: SOLIDWORKSIcon },
      { name: "AutoCAD", icon: AutoCADIcon },
      { name: "Autodesk Inventor", icon: AutodeskInventorIcon },
    ],
    "Tools": [
      { name: "Git", icon: GitIcon },
      { name: "GitHub", icon: Icons.github },
      { name: "Docker", icon: Docker },
      { name: "Postman", icon: PostmanIcon },
      { name: "Notion", icon: Icons.notion },
      { name: "Canva", icon: CanvaIcon },
    ],
  },
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "ahirsarkar2022@gmail.com",
    tel: "+919123846131",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/wolf1276",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ahir-sarkar/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ahirgrinds",
        icon: Icons.x,

        navbar: true,
      },
      Medium: {
        name: "Medium",
        url: "https://medium.com/@ahirsarkar2022",
        icon: Icons.medium,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:ahirsarkar2022@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Stellar Development Foundation",
      href: "https://stellar.org",
      badges: [],
      location: "Remote",
      title: "Stellar Ambassador",
      logoUrl: "/stellar.png",
      start: "Present",
      end: "Present",
      description:
        "Support developers building on Stellar through workshops, hackathons, and technical education.",
    },
    {
      company: "Midnight",
      href: "https://midnight.network",
      badges: [],
      location: "Remote",
      title: "Midnight Ambassador",
      logoUrl: "/midnight.png",
      start: "Present",
      end: "Present",
      description:
        "Help developers learn about Midnight and privacy-preserving contracts through community sessions.",
    },
    {
      company: "Builder Base",
      badges: [],
      location: "Remote",
      title: "Core Team Member",
      logoUrl: "/builderbase.png",
      start: "Present",
      end: "Present",
      description:
        "Help organize developer events and workshops with the Builder Base core team.",
    },
    {
      company: "Freelance",
      badges: [],
      location: "Remote",
      title: "CAD Designer",
      logoUrl: "/solidworks.png",
      start: "2022",
      end: "Present",
      description:
        "Design functional 3D models and prototypes, turning engineering requirements into buildable geometry.",
    },
  ],
  education: [
    {
      school: "Institute of Engineering & Management (IEM), Kolkata",
      href: "https://iem.edu.in/",
      degree: "B.Tech in Computer Science & Engineering (AI)",
      logoUrl: "/iem-logo.png",
      start: "Jul 2024",
      end: "Jun 2028",
      description:
        "CGPA: 8.20 | Coursework: Web Development, CAD Design, Web3, Data Structures & Algorithms",
    },
  ],
  projects: [
    {
      title: "Voyra",
      label: "Voyra",
      implementation: "The app combines trip planning, saved locations, map markers, and shared itinerary views. The source and public web demo are linked below.",
      href: "https://github.com/wolf1276/travel",
      dates: "Couples Travel Planner",
      active: true,
      description:
        "A shared travel planner that brings saved places, map markers, and itineraries into one trip workspace.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wolf1276/travel",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://travel-clarion-fry.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/travel-banner.png",
      video: "",
    },
    {
      title: "Doodle",
      label: "PayGig",
      implementation: "PayGig, previously shown here as Doodle, separates job records, custody, and reputation into Anchor programs. The repository documents local tests and implementation status; disputes are not implemented.",
      href: "https://github.com/wolf1276/doodle-hexafalls",
      dates: 'Solana Milestone Escrow',
      active: true,
      description:
        "A Solana protocol prototype for milestone-based freelance payments. Program-derived vaults hold funds, and on-chain rules govern payouts. Not yet deployed.",
      technologies: [
        "Rust",
        "Anchor",
        "Solana",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wolf1276/doodle-hexafalls",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/doodle-banner.png",
      video: "",
    },
    {
      title: "ZEKURA",
      label: "Zekura",
      implementation: "A Compact contract handles order commitments, while an off-chain matcher sees order contents and proposes fills. The design documents this trust boundary in the public repository.",
      href: "https://github.com/wolf1276/ZEKURA",
      dates: "Privacy-Preserving DeFi",
      active: true,
      description:
        "A confidential decentralized exchange built on Midnight, designed to enable privacy-first trading and secure on-chain interactions. It keeps order details off the public ledger while posting commitments and settlement state to Midnight.",
      technologies: [
        "Midnight",
        "Compact",
        "TypeScript",
        "React",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wolf1276/ZEKURA",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/zekura-banner.png",
      video: "",
    },
    {
      title: "Kairos",
      label: "Kairos",
      implementation: "An agent proposes actions off-chain. The smart wallet and policy contracts check delegation, spend limits, and permitted assets before execution.",
      href: "https://github.com/wolf1276/kairos",
      dates: "Autonomous Capital Management",
      active: true,
      description:
        "A Soroban smart wallet that gives trading agents revocable, limited permissions without sharing private keys. The current flow uses testnet and paper trading.",
      technologies: [
        "React",
        "TypeScript",
        "Stellar",
        "Soroban",
        "Node.js",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wolf1276/kairos",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/kairos-banner.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "IDE Bootcamp",
      dates: "2025",
      location: "Ranchi",
      win: "Finalist",
      description:
        "Selected as a finalist for presenting an innovative startup and technology solution during the IDE Bootcamp.",
      image: "/ide-bootcamp.png",
      links: [],
    },
    {
      title: "IEEE YESIST12",
      dates: "2025",
      location: "Malaysia",
      win: "International Finalist",
      description:
        "Represented the project internationally as a finalist at IEEE YESIST12, showcasing innovative engineering and technology solutions.",
      image: "/yesist12.png",
      links: [],
    },
    {
      title: "IEEE Robotics Competition",
      dates: "2025",
      location: "",
      win: "3rd Place",
      description:
        "Secured 3rd place by designing and presenting an engineering-focused robotics solution.",
      image: "/ieee.png",
      links: [],
    },
    {
      title: "Axiora Robotics Track",
      dates: "2026",
      location: "",
      win: "Winner",
      description:
        "Won the Robotics Track by designing and presenting an innovative robotics project.",
      image: "/axiora.png",
      links: [],
    },
    {
      title: "GeeksforGeeks Classroom Hacks",
      dates: "2026",
      location: "",
      win: "Winner",
      description:
        "Won the GeeksforGeeks Classroom Hacks competition by building an innovative software solution.",
      image: "/gfg.svg",
      links: [],
    },
    {
      title: "Hexafalls Season 2",
      dates: "2026",
      location: "",
      win: "MLH × Solana Track Winner & 3rd Place Overall",
      description:
        "Won the MLH × Solana track and placed third overall at Hexafalls Season 2.",
      image: "/hexafalls.png",
      links: [],
    },
  ],
} as const;
