import { CalendarDays, Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { GradientCard } from "./gradients/gradient-card";

// Mercury preset from gradients.sh, with its palette pulled to pure grays.
const MERCURY = {
  colors: ["#8f8f8f", "#ffffff", "#4d4d4d"] as [string, string, string],
  background: "#0a0a0a",
  speed: 0.2,
  scale: 0.6,
  warp: 0.9,
  grain: 0.06,
};

export default function Contact() {
  return (
    <section aria-label="Contact" className="mb-16">
      <Reveal>
        <GradientCard
          kind="chrome"
          {...MERCURY}
          className="min-h-[280px] px-6 py-7 sm:min-h-[320px] sm:px-8 sm:py-9"
        >
          <div className="max-w-[24rem]">
            <h2 className="text-[24px] font-medium leading-tight tracking-[-0.035em] text-white">Have something in mind?</h2>
            <p className="mt-2 text-[13px] leading-[1.7] text-white/75">
              I&apos;m open to design engineering work, product builds, and good conversations.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="https://cal.com/saurra3h/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-medium text-neutral-900 transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.97]"
              >
                <CalendarDays size={14} strokeWidth={2} aria-hidden="true" />
                Book a call
              </a>
              <a
                href="mailto:saurabh10102@gmail.com"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3.5 text-[13px] font-medium text-white backdrop-blur transition-[background-color,transform] duration-150 ease-out hover:bg-white/15 active:scale-[0.97]"
              >
                <Mail size={14} strokeWidth={2} aria-hidden="true" />
                Email me
              </a>
            </div>
          </div>
        </GradientCard>
      </Reveal>
    </section>
  );
}
