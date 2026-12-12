import { ArrowUpRight } from "lucide-react";
import { LinkButton } from "../LinkButton";
import { BIO, HEADLINE, LINKS, NOW_BUILDING } from "@/utils/profile";
import { SITE } from "@/utils/site";
import { layer } from "@/utils/layer";

const [first, ...rest] = HEADLINE.split(" people ");

export function Intro() {
  return (
    <section aria-label="Intro">
      <div {...layer("Header", "image", 0.3)} className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.png" alt="" width={40} height={40} className="size-10 rounded-full" />
        <div className="min-w-0">
          <h1 className="text-[14px] font-medium leading-tight tracking-[-0.02em]">{SITE.name}</h1>
          <p className="text-[13px] leading-tight text-ink-2">{SITE.role}</p>
        </div>
      </div>

      <p {...layer("Headline", "text", 0.38)} className="mt-6 text-[24px] font-medium leading-[1.15] tracking-[-0.035em] sm:text-[28px]">
        {first} <span className="text-accent">people {rest.join(" people ")}</span>
      </p>
      <p {...layer("Bio", "text", 0.44)} className="mt-3 max-w-[30rem] text-[14px] leading-[1.6] text-ink-2">
        {BIO}
      </p>

      <p {...layer("Now building", "text", 0.5)} className="mt-3 flex items-center gap-2 text-[13px] text-ink-2">
        <span className="relative flex size-2" aria-hidden="true">
          <span className="live-ping absolute inset-0 rounded-full bg-accent" />
          <span className="relative size-2 rounded-full bg-accent" />
        </span>
        Now building
        <a href={NOW_BUILDING[0].href} target="_blank" rel="noopener noreferrer" className="text-link text-ink">
          {NOW_BUILDING[0].label}
        </a>
      </p>

      <div {...layer("Actions", "frame", 0.56)} className="mt-5 flex flex-wrap items-center gap-2">
        <LinkButton href={LINKS.calendar} variant="primary" className="pr-3.5">
          Book a call
          <span className="btn-chip">30 min</span>
        </LinkButton>
        <LinkButton href={`mailto:${LINKS.email}`}>Email</LinkButton>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-link ml-1.5 text-[13px] text-ink-2">
          Résumé <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
