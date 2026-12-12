import { LINKS as PROFILE } from "@/utils/profile";
import { layer } from "@/utils/layer";

const LINKS = [
  { href: PROFILE.github, label: "GitHub" },
  { href: PROFILE.x, label: "X" },
  { href: PROFILE.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer
      {...layer("Footer", "text", 1)}
      className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-edge pt-4 text-[12px] text-ink-2"
    >
      <p>© {new Date().getFullYear()} Saurabh Chauhan</p>
      {LINKS.map(({ href, label }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-link">
          {label}
        </a>
      ))}
      <a href={`mailto:${PROFILE.email}`} className="text-link sm:ml-auto">
        {PROFILE.email}
      </a>
    </footer>
  );
}
