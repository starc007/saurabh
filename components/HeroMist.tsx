"use client";

import { kindDefaults } from "@/lib/gradient-engine";
import { GradientBackground } from "./gradients/gradient-surface";

// Paper Crease from gradients.sh (the mist kind), recoloured in grays.
// Colours are CSS tokens, so the engine re-reads them when the theme flips.
const defaults = kindDefaults("mist");

export function HeroMist({ className }: { className?: string }) {
  return (
    <GradientBackground
      defaults={defaults}
      className={className}
      colors={["var(--mist-1)", "var(--mist-2)", "var(--mist-3)", "var(--mist-4)"]}
      background="var(--mist-bg)"
      speed={0.6}
      loopSeconds={16}
      scale={0.8}
      warp={0.4}
      blur={0.65}
      grain={0.22}
      seed={4}
      interaction={{ pointer: 0.25, scroll: 0.15 }}
    />
  );
}
