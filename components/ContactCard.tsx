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
    <section
      aria-labelledby="contact"
      {...layer("Contact", "component", 0.9)}
      className="mt-14 flex flex-col items-center px-5 py-10 text-center sm:py-12"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/profile.png"
        alt=""
        width={48}
        height={48}
        className="size-12 rounded-full shadow-[0_0_0_4px_var(--canvas),0_0_0_5px_var(--edge)]"
      />
      <h2
        id="contact"
        className="mt-5 text-[24px] font-medium leading-tight tracking-[-0.035em] sm:text-[26px]"
      >
        Have something in mind?
      </h2>
      <p className="mt-2 max-w-[22rem] text-[13px] leading-[1.6] text-ink-2">
        I&apos;m open to design engineering work, product builds, and good
        conversations.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <LinkButton
          href={LINKS.calendar}
          variant="primary"
          className="h-9 pl-4 pr-3.5"
        >
          Book a call
          <span className="btn-chip">30 min</span>
        </LinkButton>
        <button
          type="button"
          onClick={copy}
          className="btn btn-outline h-9 px-4"
          aria-label={`Copy email address ${LINKS.email}`}
        >
          <span className="font-mono text-[12px] font-normal">
            {LINKS.email}
          </span>
        </button>
      </div>
      <Toast message={copied ? "Email copied" : null} />
    </section>
  );
}
