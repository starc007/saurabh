import Image from "next/image";
import CustomSection from "./CustomSection";

const ROLES = [
  {
    company: "NodeOps",
    role: "Frontend Engineer",
    icon: "/companies/nodeops.png",
    period: "2024 – 2026",
    url: "https://nodeops.network",
    note: "Built the Console UI from scratch and a component library shared across products. Left in Nov 2026.",
  },
  {
    company: "Bitbns",
    role: "SDE 2, Frontend",
    icon: "/companies/bitbns.png",
    period: "2022 – 2024",
    url: "https://bitbns.com",
    note: "Led the Bitdroplet DApp and built Playota, an on-chain fantasy game.",
  },
  {
    company: "Linkedphone",
    role: "Full Stack Developer",
    period: "2021 – 2022",
    note: "Support ticketing and real-time APIs on AWS.",
  },
];

const STACK = ["React", "Next.js", "TypeScript", "Tailwind", "Motion", "React Native", "Swift", "Rust", "Cloudflare", "Solana", "Tempo"];

export default function About() {
  return (
    <CustomSection title="Experience" id="about">
      <ol className="space-y-5">
        {ROLES.map((r) => {
          const name = r.url ? (
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-link">
              {r.company}
            </a>
          ) : (
            r.company
          );
          return (
            <li key={r.company} className="flex gap-3">
              {r.icon ? (
                <Image unoptimized src={r.icon} alt="" width={28} height={28} className="size-7 shrink-0 rounded-full" />
              ) : (
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-canvas-raised text-[11px] font-medium text-ink-2" aria-hidden="true">
                  {r.company[0]}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[13px] font-medium text-ink">
                    {name}
                    <span className="ml-2 font-normal text-ink-2">{r.role}</span>
                  </p>
                  <span className="shrink-0 font-mono text-[10px] text-ink-3">{r.period}</span>
                </div>
                <p className="mt-0.5 text-[12px] leading-[1.6] text-ink-2">{r.note}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-8 text-[12px] leading-6 text-ink-3">
        <span className="text-ink-2">Tools I reach for: </span>
        {STACK.join(" · ")}
      </p>
    </CustomSection>
  );
}
