import { LINKS as PROFILE } from "@/utils/profile";
import { FooterWordmark } from "./FooterWordmark";

const LINKS = [
  { href: `mailto:${PROFILE.email}`, label: "Email" },
  { href: PROFILE.github, label: "GitHub" },
  { href: PROFILE.x, label: "X" },
  { href: PROFILE.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-5 text-[12px] text-ink-2">
        <p>© {new Date().getFullYear()} Saurabh Chauhan</p>
        <div className="flex items-center gap-4">
          {LINKS.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-link"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
