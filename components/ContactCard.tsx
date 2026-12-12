"use client";

import { useEffect, useState } from "react";
import { LinkButton } from "./LinkButton";
import { Toast } from "./Toast";
import { LINKS } from "@/utils/profile";
import { layer } from "@/utils/layer";

/** Closing call to action on every page: book a call, or copy the email address. */
export function ContactCard() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <section aria-labelledby="contact" {...layer("Contact", "component", 0.9)} className="mt-12 overflow-hidden rounded-2xl border border-edge">
      {/* A patch of the desk's dot grid, fading out from the top right corner. */}
      <div
        aria-hidden="true"
        className="desk pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_60%)]"
      />
      <div className="relative p-5 sm:p-6">
        <p className="flex items-center gap-2 text-[12px] text-ink-2">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="live-ping absolute inset-0 rounded-full bg-accent" />
            <span className="relative size-2 rounded-full bg-accent" />
          </span>
          Open to new work
        </p>
        <h2 id="contact" className="mt-3 text-[22px] font-medium leading-tight tracking-[-0.03em]">
          Have something in mind?
        </h2>
        <p className="mt-1.5 max-w-[26rem] text-[13px] leading-[1.6] text-ink-2">
          I&apos;m open to design engineering work, product builds, and good conversations.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <LinkButton href={LINKS.calendar} variant="primary" className="h-9 pl-4 pr-3.5">
            Book a call
            <span className="btn-chip">30 min</span>
          </LinkButton>
          <button type="button" onClick={copy} className="btn btn-outline h-9 px-4" aria-label={`Copy email address ${LINKS.email}`}>
            <span className="font-mono text-[12px] font-normal">{LINKS.email}</span>
          </button>
        </div>
      </div>
      <Toast message={copied ? "Email copied" : null} />
    </section>
  );
}
