export type ProjectCategory = "product" | "experiment" | "web3" | "hackathon";

export interface Project {
  id?: string | number;
  title: string;
  description: string;
  year?: string;
  date?: string;
  demo?: string;
  demoLink?: string; // mapping for compatibility
  github?: string;
  githubLink?: string; // mapping for compatibility
  category?: string;
  categories?: ProjectCategory[];
  featured?: boolean;
  note?: string;
  techStack?: string[];
  tech?: string[]; // variant used in some entries
  image?: string;
  videoLink?: string;
  tag?: string[];
  isDapp?: boolean;
  isWeb2?: boolean;
  isOSS?: boolean;
  isFreelance?: boolean;
  users?: number;
  metrics?: string[];
}

export const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "React Native",
  "Node.js",
  "Rust",
  "Cloudflare",
];

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Sortable value from dates like "Mar, 2026", "September, 2026" or "2026". */
export const projectSortKey = (p: Project) => {
  const [first, second] = (p.date ?? "").split(",").map((s) => s.trim());
  const year = Number(second ?? first) || 0;
  const month = second ? MONTHS.indexOf(first.slice(0, 3).toLowerCase()) : -1;
  return year * 100 + month + 1;
};

// Mapping helper to ensure consistency
const mapProject = (p: Project): Project => ({
  ...p,
  year: p.date ? p.date.split(",")[1]?.trim() || p.date : "2024",
  demoLink: p.demo || p.demoLink,
  githubLink: p.github || p.githubLink,
  category: p.tag ? p.tag.join(" / ") : p.category || "Engineering",
});

export const RECENT_PROJECTS: Project[] = (
  [
    {
      id: 1243,
      title: "Pulse",
      description:
        "A native macOS activity monitor. See which apps cause spikes, save a moment, and keep your history on your Mac.",
      techStack: ["Swift", "SwiftUI", "Cloudflare Workers", "D1"],
      demo: "https://pulsemac.app",
      date: "Oct, 2026",
      metrics: ["50+ licenses sold"],
      tag: ["Personal", "Product"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1334,
      title: "beUI Icons",
      description:
        "3D icons for React in glass, clay, metal, stickers and more: 2,349 SVG icons in 9 styles. Copy the SVG or install with one command, free to start with lifetime access.",
      techStack: ["React", "SVG", "TypeScript"],
      demo: "https://icons.beui.dev",
      date: "Dec, 2026",
      tag: ["Personal", "Product"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1248,
      title: "Reaction Stock",
      description:
        "Silent, vertical reaction videos to open your app's TikToks, Reels and Shorts. 736 clips, 95 faces and 21 moods, with caption ideas per mood and an MCP server so agents can find clips and make slideshows. Pay once for lifetime access.",
      techStack: ["Next.js", "Motion", "Hono", "Cloudflare Workers", "Drizzle", "MCP"],
      demo: "https://reactionstock.com",
      date: "Dec, 2026",
      tag: ["Personal", "Product"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1247,
      title: "dotsafe",
      description:
        "A local-first, zero-knowledge secret manager for developers. Your .env files and API keys stay encrypted on your machine and sync through storage you already own. AI agents can run with your keys without ever seeing them.",
      techStack: ["Rust", "Tauri", "React", "Hono"],
      github: "https://github.com/starc007/dotsafe",
      demo: "https://dotsafe.dev",
      date: "Oct, 2026",
      tag: ["Personal", "Product"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1244,
      title: "Markd",
      description:
        "Local-first notes for people who write. Plain Markdown files on disk, a fast editor, todos, bookmarks, and a command palette. No account needed.",
      techStack: ["Tauri", "TypeScript", "React"],
      github: "https://github.com/starc007/markd",
      demo: "https://usemarkd.app",
      date: "Jan, 2026",
      tag: ["Personal", "Product"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1245,
      title: "Arbitrum MCP",
      description:
        "An MCP server that gives AI agents Arbitrum tools: balances, token prices, contract reads, swaps, bridging, deploys, and ERC-8004 registration.",
      techStack: ["TypeScript", "MCP", "viem"],
      github: "https://github.com/starc007/arbitrum-mcp",
      date: "April, 2026",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
    },
    {
      id: 1246,
      title: "MPP Gateway",
      description:
        "A NodeOps gateway that lets AI agents deploy code by paying stablecoins. Agents pay per request over HTTP 402.",
      techStack: ["TypeScript", "MPP"],
      demo: "https://mpp-createos.nodeops.network",
      date: "2026",
      tag: ["Work"],
      categories: ["web3"],
    },
    {
      id: 1242,
      title: "Tracwell",
      techStack: ["Next.js", "TypeScript", "Cloudflare Workers", "Hono", "ClickHouse"],
      description:
        "Agent-first product analytics. Your AI agent installs it, sets up goals and funnels, and tells you which traffic brings signups and payments.",
      demo: "https://tracwell.app",
      date: "Sep, 2026",
      tag: ["Personal", "Product"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1240,
      title: "beUI",
      users: 250000,
      metrics: ["3.2M+ page views"],
      description:
        "A free, open-source motion component library for React and Next.js. Ships polished primitives and product-ready blocks through shadcn-compatible registry endpoints, with agent-friendly docs and install routes.",
      techStack: ["React 19", "Next 15", "Tailwind v4", "Motion", "TypeScript"],
      github: "https://github.com/starc007/ui-components",
      demo: "https://beui.dev",
      date: "July, 2026",
      tag: ["Personal", "Open Source"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1241,
      title: "beUI Pro",
      metrics: ["$30k revenue in first 4 months"],
      description:
        "The premium companion to beUI: production-ready motion components and blocks for React and Next.js, sold with lifetime access.",
      techStack: ["React 19", "Next.js", "Tailwind CSS", "Motion", "TypeScript"],
      demo: "https://pro.beui.dev",
      date: "July, 2026",
      tag: ["Personal", "Product"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1223,
      title: "Hydra Agent",
      description:
        "Autonomous Uniswap v4 LP management - a multi-agent system on Cloudflare.",
      techStack: ["Typescript", "Uniswap v4", "Cloudflare Workers"],
      github: "https://github.com/starc007/hydra-agent",
      demo: "https://hydra-dashboard-81h.pages.dev",
      date: "May, 2026",
      tag: ["Hackathon"],
      categories: ["web3", "hackathon"],
      featured: true,
    },
    {
      id: 1225,
      title: "Programmable Virtual Addresses",
      description:
        "A smart contract on Tempo that splits any incoming token payment between multiple wallets, based on rules you set. Live on testnet.",
      techStack: [
        "Solidity",
        "Foundry",
        "Typescript",
        "Cloudflare Workers",
        "Tempo",
      ],
      github: "https://github.com/starc007/programmable-va",
      demo: "https://x.com/saurra3h/status/2050635146794340622?s=20",
      date: "May, 2026",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
      featured: true,
    },
    {
      id: 1226,
      title: "Sentinel",
      description:
        "A reputation system for AI agent wallets. New wallets get small spending limits. Clean transaction history grows the limits. Built for the OWS Hackathon.",
      techStack: ["Typescript", "Cloudflare Workers", "Hono", "OWS", "Allium"],
      github: "https://github.com/starc007/sentinel",
      demo: "https://x.com/saurra3h/status/2040056351452541020?s=20",
      date: "April, 2026",
      tag: ["Hackathon"],
      categories: ["web3", "hackathon"],
      featured: true,
    },
    {
      id: 1232,
      title: "agent-operator",
      description:
        "A TypeScript SDK that gives AI agents a wallet with safety rules. Set spending limits, get Telegram alerts, and approve big payments from your phone. No server needed.",
      techStack: ["Typescript", "MPP", "OWS", "Telegram", "Solana", "Base"],
      github: "https://github.com/starc007/agent-operator",
      demo: "https://x.com/saurra3h/status/2041203638727761984?s=20",
      date: "April, 2026",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
    },
    {
      id: 1227,
      title: "Edge OG",
      description:
        "A faster OG image generator on Cloudflare Workers. Skips the CSS engine and uses pure math, so cold starts are much smaller than vercel/og.",
      techStack: ["Typescript", "Cloudflare Workers", "Pretext", "Resvg", "R2"],
      github: "https://github.com/starc007/edge-og",
      date: "April, 2026",
      tag: ["Personal"],
      categories: ["experiment"],
    },
    {
      id: 1228,
      title: "Claude Command Center",
      description:
        "A native macOS app to see all your Claude Code sessions, kill stuck ports, track token costs, and manage MCP servers in one place.",
      techStack: ["Swift", "SwiftUI", "AppKit"],
      github: "https://github.com/starc007/claude-command-center",
      demo: "https://x.com/saurra3h/status/2046946888180727974?s=20",
      date: "April, 2026",
      tag: ["Personal"],
      categories: ["experiment"],
    },
    {
      id: 1229,
      title: "menutodo",
      description:
        "A small todo app that lives in your macOS menu bar. Saves to a local JSON file so Claude Code can read and write your todos directly.",
      techStack: ["Swift", "SwiftUI"],
      github: "https://github.com/starc007/menutodo",
      date: "April, 2026",
      tag: ["Personal"],
      categories: ["experiment"],
    },
    {
      id: 1230,
      title: "Merin",
      description:
        "An AI studio for creators. Make YouTube thumbnails, product photos, UGC videos, and short-form visuals from a prompt.",
      techStack: ["Next.js", "Typescript", "Gemini", "Veo", "Polar"],
      demo: "https://merin.app",
      date: "April, 2026",
      tag: ["SaaS"],
      categories: ["product"],
      featured: true,
    },
    {
      id: 1224,
      title: "Relay CLI",
      description:
        "CLI for the Relay cross-chain bridge/swap protocol. Bridge and swap assets across 85+ chains from your terminal.",
      techStack: ["Rust", "Relay APIs", "Shell"],
      github: "https://github.com/starc007/relay-cli",
      demo: "https://x.com/saurra3h/status/2049879109061558698?s=20",
      date: "May, 2026",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
      featured: true,
    },
    {
      id: 123,
      title: "MPP Playground",
      description:
        "A devtools-style playground for Tempo and MPP. Inspect any MPP endpoint, pay with a passkey-based Tempo Wallet, and generate hosted payment links, all in one place.",
      techStack: [
        "Solidity",
        "Typescript",
        "Foundry",
        "Cloudflare Workers",
        "Hono",
      ],
      github: "https://github.com/starc007/mpp-playground",
      demo: "https://mpp-playground.vercel.app/",
      date: "April, 2026",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
    },
    {
      id: 133,
      title: "StealthPay",
      description:
        "Stealth address protocol on Tempo (EVM) implementing EIP-5564 & EIP-6538. Send crypto privately - receiver publishes a stealth meta-address, sender derives a one-time address. Includes Solidity contracts, TypeScript SDK, and an MPP-gated API.",
      techStack: [
        "Solidity",
        "Typescript",
        "Foundry",
        "Cloudflare Workers",
        "Hono",
      ],
      github: "https://github.com/starc007/stealthpay",
      demo: "https://x.com/saurra3h/status/2037184598535528522?s=20",
      date: "Mar, 2026",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
      featured: true,
    },
    {
      id: 135,
      title: "mppx-proxy / mpp-solana",
      description:
        "Open-source MPP ecosystem tools. mppx-proxy is a self-hosted reverse proxy enabling AI agents to access any HTTP service via wallet-based identity and micropayments. mpp-solana bridges MPP payments to the Solana network.",
      techStack: ["Typescript", "Nodejs", "Solana", "MPP"],
      github: "https://github.com/starc007/mppx-proxy",
      date: "Mar, 2026",
      tag: ["Personal", "Hackathon"],
      categories: ["web3", "hackathon"],
    },
    {
      id: 132,
      title: "Crev",
      description:
        "AI code review from the command line. Runs locally via Ollama or with any cloud LLM.",
      techStack: ["Rust", "Ollama", "Sqllite"],
      github: "https://github.com/starc007/crev",
      videoLink: "",
      date: "Mar, 2026",
      tag: ["Personal"],
      categories: ["experiment"],
    },
    {
      id: 1332,
      title: "deadcheck",
      description:
        "Fast dead code detector for JavaScript and TypeScript projects .",
      techStack: ["Rust"],
      github: "https://github.com/starc007/deadcheck",
      videoLink: "",
      date: "Mar, 2026",
      tag: ["Personal"],
      categories: ["experiment"],
    },
    {
      id: 1333,
      title: "browser-sandbox",
      description:
        "Preview AI-generated code in the browser. No server, no Node, no local build. Built for quickly rendering and iterating on generated Vite-style projects.",
      techStack: ["Typescript"],
      github: "https://github.com/starc007/browser-sandbox",
      videoLink: "",
      date: "Feb, 2026",
      tag: ["Personal"],
      categories: ["experiment"],
    },
    {
      id: 2,
      title: "Solana Trading Bot",
      description:
        "A Solana-based trading bot that automatically monitors and trade trending tokens of Dexscreener using Jupiter's API.",
      techStack: ["Typescript", "Puppeteer", "Nodejs", "@solana/web3.js"],
      demo: "https://github.com/starc007/solana-trading-bot",
      github: "https://github.com/starc007/solana-trading-bot",
      image: "/sol-trading.png",
      videoLink: "",
      date: "Aug, 2025",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
    },
    {
      id: 3,
      title: "Wave App",
      description:
        "Social Wallet App on Solana. The best way to hang out on your phone. Send messages and crypto payments seamlessly.",
      techStack: ["React Native", "Solana", "Zustand", "Nodejs"],
      demo: "https://usewave.app",
      github: "https://github.com/usewave",
      image: "/sayhi.png",
      videoLink: "",
      date: "May, 2025",
      tag: ["Startup"],
      users: 300,
      categories: ["product", "web3"],
      featured: true,
      note: "Social wallet startup on Solana. 300+ users. App archived; site still live.",
    },
    {
      id: 4,
      title: "Wave Games",
      description:
        "Multiplayer play 2 earn games on Solana. Play with friends and win SOL",
      techStack: ["Nextjs", "Solana", "Tailwindcss", "Nodejs"],
      demo: "https://games.usewave.app",
      github: "",
      image: "/sayhi.png",
      videoLink: "https://x.com/saurra3h/status/1928822868193730740",
      date: "May, 2025",
      tag: ["Startup"],
      users: 200,
      categories: ["product", "web3"],
      note: "Part of Wave. P2E games sub-product. 200+ users.",
    },
    {
      id: 5,
      title: "DateMate",
      description:
        "A Telegram bot that helps users find and match with potential partners. Launched in Feb, 2025, got 200+ users in 3 days.",
      techStack: ["Reactjs", "Fuel", "Simplewebauthn", "Nodejs"],
      demo: "https://t.me/DateMateHQ_bot",
      github: "http://github.com/starc007/dateMate",
      image: "/sayhi.png",
      videoLink: "",
      date: "Feb, 2025",
      tag: ["Personal"],
      users: 1100,
      categories: ["product"],
      featured: true,
      note: "1,100+ users. Sunset in 2025.",
    },
    {
      id: 6,
      title: "GhostKey",
      description:
        "A privacy-focused wallet for the Fuel Network that generates unique addresses for each dApp connection. NEVER REVEAL YOUR MAIN WALLET TO ANYONE.",
      techStack: ["Reactjs", "Fuel", "Simplewebauthn", "Nodejs"],
      demo: "",
      github: "https://github.com/starc007/fuel-ghost-wallet/",
      image: "/sayhi.png",
      videoLink: "https://x.com/saurra3h/status/1885227733451759708",
      date: "Jan, 2025",
      tag: ["Personal"],
      categories: ["experiment", "web3"],
    },
  ] as Project[]
).map(mapProject);

export const ALL_PROJECTS: Project[] = (
  [
    {
      id: 0,
      title: "SayHi",
      description:
        "A chrome extension that helps generate personalized conversation starters for Twitter/X profiles using AI. Launched in Jan, 2025, got 10+ users in 1 day.",
      techStack: ["Typescript", "Reactjs", "Tailwindcss"],
      demo: "https://chromewebstore.google.com/detail/sayhi-twitter-conversatio/aclgcccecbcbmgnhgpiagboppajfpfmi?authuser=0&hl=en-GB",
      github: "https://github.com/starc007/sayhi",
      videoLink: "https://x.com/saurra3h/status/1873391948280852914",
      tag: ["Personal"],
      date: "Dec, 2024",
      categories: ["product"],
    },
    {
      id: 22,
      title: "myIntro",
      description:
        "Unlock Your Network's Hidden Potential - Find warm introductions on Twitter in seconds",
      techStack: ["React", "Typescript", "Tailwindcss", "Nodejs", "MongoDB"],
      demo: "https://myintro.vercel.app",
      github: "",
      videoLink: "https://x.com/saurra3h/status/1835008256466460834",
      tag: ["Personal"],
      date: "Dec, 2024",
      categories: ["product"],
      note: "Found warm intros via Twitter graph. No longer maintained.",
    },
    {
      id: 33,
      title: "Love Language",
      description:
        "Love Language is a fun, love-themed programming language that brings romance to coding! Express your algorithms with affection using love-themed keywords and operators.",
      techStack: ["Rust"],
      demo: "https://github.com/starc007/love-language/",
      github: "https://github.com/starc007/love-language/",
      image: "/love-language.png",
      videoLink: "https://x.com/saurra3h/status/1854868774161137762",
      tag: ["Personal"],
      date: "Nov, 2024",
      categories: ["experiment"],
    },
    {
      id: 44,
      title: "EchoId",
      description:
        "EchoId is a Solana-based decentralized identity system enabling user-owned, cross-chain identities with compressed metadata and integrated reputation. This project is built using the Anchor framework. Built this in Solana Radar Hackathon 2024.",
      techStack: ["Rust", "React", "Solana", "Nodejs"],
      demo: "https://www.echoid.xyz/",
      github: "https://github.com/starc007/echo-id-contract",

      videoLink: "",
      tag: ["Personal", "Hackathon"],
      date: "Oct, 2024",
      categories: ["web3", "hackathon"],
    },
    {
      id: 55,
      title: "Image Compressor - Rust",
      description:
        "A command-line tool for compressing and resizing images in bulk. This tool can process entire directories, including nested folders, and maintains the original folder structure in the output.",
      techStack: ["Rust"],
      demo: "https://github.com/starc007/Image-compression",
      github: "https://github.com/starc007/Image-compression",

      videoLink: "https://x.com/saurra3h/status/1832036469147332662",
      tag: ["Personal"],
      date: "Sept, 2024",
      categories: ["experiment"],
    },
    {
      id: 66,
      title: "BenGrid",
      description: "Open-source tool to create and export bento grid layouts",
      techStack: ["Next.js", "TailwindCSS"],
      demo: "https://tailwind-bento.vercel.app/",
      github: "https://github.com/starc007/tailwind-bento",
      isOSS: true,
      isWeb2: true,
      videoLink: "",
      tag: ["Personal"],
      date: "Dec, 2024",
      categories: ["experiment"],
    },
    {
      title: "Stylr",
      description:
        "Make your beautiful forms in one click. Launched in Aug, 2024, got 500+ users in 1 month.",
      techStack: [
        "Next.js",
        "TailwindCSS",
        "Nodejs",
        "Express",
        "Framer Motion",
      ],
      demo: "https://www.stylr.xyz/",
      github: "https://www.stylr.xyz/",
      isWeb2: true,
      videoLink: "https://x.com/saurra3h/status/1823375367081738640",
      tag: ["Personal", "SaaS"],
      users: 500,
      date: "Aug, 2024",
      categories: ["product"],
      note: "500+ users in first month. Sunset in 2025; site still live.",
    },
    {
      title: "walletwit",
      description:
        "Smart crypto analytics with a humorous twist. Track transactions, balances,and more in a fun and simplified way. Built this in Talent Olympics 2024.",
      techStack: ["Next.js", "TailwindCSS", "Solana"],
      demo: "https://walletwit.vercel.app/",
      github: "https://github.com/starc007/walletwit",
      isDapp: true,
      videoLink: "",
      tag: ["Personal", "Hackathon"],
      date: "July, 2024",
      categories: ["web3", "hackathon"],
    },
    {
      title: "Sanchar",
      description:
        "A Professional Networking Platform. Used by 5000+ users. Built this product from scratch. (Frontend + Backend)",
      techStack: ["Nextjs", "Typescript", "Tailwindcss", "Nodejs"],
      github: "https://github.com/starc007/piqr-frontend",
      demo: "https://sanchar.vercel.app/",
      videoLink: "",
      isWeb2: true,
      tag: ["Personal", "Startup"],
      users: 5000,
      date: "June, 2023",
      categories: ["product"],
      featured: true,
      note: "Built the tech alone with a non-tech cofounder. Scaled to 5,000+ users. Sunset in 2024.",
    },
    {
      id: 77,
      title: "Readmi",
      description:
        "A Open Source Github readme builder. Use prebuilt templates, sections or create a new one.",
      techStack: ["React", "Typescript", "Tailwindcss"],
      github: "https://github.com/starc007/readmi",
      demo: "https://readmi.xyz/",
      isOSS: true,
      videoLink: "",
      tag: ["Personal", "Open Source"],
      date: "Nov, 2022",
      categories: ["experiment"],
    },
    {
      title: "Vakya AI Extension",
      description:
        "An AI extension that helps you to write coverletter in upwork and freelancer.",
      github:
        "https://chrome.google.com/webstore/detail/vakya-your-ai-assistant/dhlkjfbdgcljpkcbmagccimbeolgiane",
      demo: "https://chrome.google.com/webstore/detail/vakya-your-ai-assistant/dhlkjfbdgcljpkcbmagccimbeolgiane",
      tech: ["Javascript", "React", "Tailwindcss", "Webpack"],
      videoLink: "",
      isWeb2: true,
      tag: ["Personal", "Freelance"],
      date: "May, 2023",
      categories: ["experiment"],
    },
  ] as Project[]
).map(mapProject);

/** Every project, newest first. */
export const EVERY_PROJECT: Project[] = [...RECENT_PROJECTS, ...ALL_PROJECTS].sort(
  (a, b) => projectSortKey(b) - projectSortKey(a),
);

export const findProject = (title: string) =>
  EVERY_PROJECT.find((p) => p.title === title);
