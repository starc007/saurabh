"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CustomSection from "./CustomSection";
import { SharedLayoutBg } from "./beui/SharedLayoutBg";
import { WorkRow } from "./WorkRow";
import { EVERY_PROJECT, findProject } from "@/utils/constant";

const GROUPS: { title: string; items: [string, string][] }[] = [
  {
    title: "Agents and payments",
    items: [
      ["Hydra Agent", "Autonomous liquidity management for Uniswap v4."],
      ["agent-operator", "Wallets for AI agents, with limits and phone approvals."],
      ["Programmable Virtual Addresses", "Rule-based payment splits on Tempo."],
      ["StealthPay", "Private payments on Tempo with stealth addresses."],
      ["Arbitrum MCP", "Arbitrum tools for any MCP-compatible agent."],
    ],
  },
  {
    title: "Developer tools",
    items: [
      ["Relay CLI", "Bridge and swap across 85+ chains from your terminal."],
      ["Claude Command Center", "One Mac app for Claude Code sessions, ports, and costs."],
      ["Edge OG", "OG images on Cloudflare Workers with small cold starts."],
      ["Crev", "AI code review from the command line."],
    ],
  },
  {
    title: "Earlier products",
    items: [
      ["Wave App", "A social wallet on Solana."],
      ["DateMate", "A Telegram matchmaking bot."],
      ["Stylr", "Beautiful forms in one click."],
      ["Sanchar", "A professional network, built solo from scratch."],
    ],
  },
];

export default function ProjectSection() {
  return (
    <CustomSection
      title="Selected work"
      id="work"
      action={
        <Link href="/projects" className="text-link group text-[12px] text-ink-2">
          All {EVERY_PROJECT.length} projects
          <ArrowRight size={12} className="transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      }
    >
      <div className="space-y-8">
        {GROUPS.map((group) => (
          <div key={group.title} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <h3 className="pt-2.5 text-[12px] text-ink-3">{group.title}</h3>
            <SharedLayoutBg inset={10}>
              {group.items.map(([title, summary]) => {
                const project = findProject(title);
                return project ? (
                  <div key={title}>
                    <WorkRow project={project} summary={summary} />
                  </div>
                ) : null;
              })}
            </SharedLayoutBg>
          </div>
        ))}
      </div>
    </CustomSection>
  );
}
