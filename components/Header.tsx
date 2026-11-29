"use client";

import { motion } from "motion/react";
import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { TextReveal } from "./beui/TextReveal";
import { RotatingWord } from "./RotatingWord";
import { LinkButton } from "./LinkButton";
import { HeroMist } from "./HeroMist";
import { EASE_OUT } from "@/utils/motion";

const NOW_BUILDING = [
  { label: "dotsafe", href: "https://dotsafe.dev" },
  { label: "Tracwell", href: "https://tracwell.app" },
  { label: "beUI Pro", href: "https://pro.beui.dev" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE_OUT, delay },
});

export default function Header() {
  return (
    <section className="relative mb-20 pt-6 sm:mb-24 sm:pt-14" aria-label="Intro" id="home">
      <motion.div
        className="hero-field absolute left-1/2 -top-48 h-[calc(100%+16rem)] w-screen -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.2 }}
      >
        <HeroMist className="size-full" />
      </motion.div>

      <div className="relative">
        <h1 className="sr-only">Saurabh, design engineer and product builder</h1>
        <TextReveal
          as="p"
          text={["I build products", "people use and pay for."]}
          stagger={0.06}
          blur={10}
          yOffset="35%"
          className="text-[26px] font-medium leading-[1.15] tracking-[-0.035em] text-ink sm:text-[32px]"
        />

        <motion.p {...fadeUp(0.5)} className="mt-6 max-w-[30rem] text-[15px] leading-[1.7] text-ink-2">
          Design / Frontend Engineer based in India, previously at NodeOps. I ship analytics, developer
          tools, and UI kits, and lately I&apos;m building with AI agents and payments.
        </motion.p>

        <motion.p {...fadeUp(0.6)} className="mt-4 flex items-center gap-2 text-[14px] text-ink-2">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="live-ping absolute inset-0 rounded-full bg-accent" />
            <span className="relative size-2 rounded-full bg-accent" />
          </span>
          Now building <RotatingWord items={NOW_BUILDING} />
        </motion.p>

        <motion.div {...fadeUp(0.7)} className="mt-8 flex flex-wrap items-center gap-2">
          <LinkButton href="https://cal.com/saurra3h/30min" variant="primary">
            <CalendarDays size={14} strokeWidth={2} aria-hidden="true" />
            Book a call
          </LinkButton>
          <LinkButton href="mailto:saurabh10102@gmail.com" className="bg-canvas/70 backdrop-blur">
            <Mail size={14} strokeWidth={2} aria-hidden="true" />
            Email
          </LinkButton>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-link ml-1.5 text-[13px] text-ink-2">
            Résumé <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
