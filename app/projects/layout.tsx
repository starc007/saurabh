import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EVERY_PROJECT } from "@/utils/constant";

const description = `${EVERY_PROJECT.length} projects by Saurabh Chauhan since 2022: products like Tracwell, beUI and dotsafe, plus experiments with AI agents, payments, Rust CLIs and hackathon builds.`;

// Setting openGraph here replaces the inherited one, so point back at the root image.
const ogImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Saurabh Chauhan, Design / Frontend Engineer" };

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects", types: { "text/markdown": "/projects.md" } },
  openGraph: { url: "/projects", title: "Projects · Saurabh Chauhan", description, images: [ogImage] },
  twitter: { card: "summary_large_image", title: "Projects · Saurabh Chauhan", description, images: [ogImage] },
};

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
