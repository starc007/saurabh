// Builds the agent-readable Markdown versions of the site from the same data the pages render.
import { EVERY_PROJECT, findProject, projectSortKey, type Project } from "./constant";
import { AGENT_GUIDANCE, BIO, HEADLINE, LINKS, NOW_BUILDING, PRODUCTS, ROLES, STACK, WORK_GROUPS } from "./profile";
import { getProjectMetrics } from "./project-metrics";
import { SITE } from "./site";

const url = (path: string) => `${SITE.url}${path}`;
const today = () => new Date().toISOString().slice(0, 10);

const PAGES = [
  { title: "Home", html: "/", md: "/index.md", about: "who Saurabh is, products, selected work, experience, contact" },
  { title: "Projects", html: "/projects", md: "/projects.md", about: "every project, newest first, with stack, metrics and links" },
];

const CATEGORY_LABEL: Record<string, string> = {
  product: "Product",
  experiment: "Experiment",
  web3: "Web3",
  hackathon: "Hackathon",
};

function projectLinks(p: Project) {
  return [
    p.demoLink && `[Live](${p.demoLink})`,
    p.githubLink && p.githubLink !== p.demoLink && `[Source](${p.githubLink})`,
  ]
    .filter(Boolean)
    .join(" · ");
}

function metricsSuffix(p: Project) {
  const metrics = getProjectMetrics(p);
  return metrics.length ? ` (${metrics.join(", ")})` : "";
}

function contactSection() {
  return `## Contact

- Email: ${LINKS.email}
- Book a call: ${LINKS.calendar}
- Résumé: ${LINKS.resume}
- GitHub: ${LINKS.github}
- X: ${LINKS.x}
- LinkedIn: ${LINKS.linkedin}`;
}

function pagesSection() {
  return `## Pages

${PAGES.map((p) => `- [${p.title}](${url(p.md)}): ${p.about}. HTML: ${url(p.html)}`).join("\n")}
- [llms.txt](${url("/llms.txt")}): short index for agents
- [llms-full.txt](${url("/llms-full.txt")}): everything in one file, with guidance for agents`;
}

export function homeMarkdown() {
  const products = PRODUCTS.map((product) => {
    const p = findProject(product.title);
    return `- **[${product.title}](https://${product.domain})**${p ? metricsSuffix(p) : ""}: ${product.description}`;
  }).join("\n");

  const work = WORK_GROUPS.map((group) => {
    const rows = group.items
      .map(([title, summary]) => {
        const p = findProject(title);
        if (!p) return null;
        const link = p.demoLink || p.githubLink;
        return `- ${link ? `[${title}](${link})` : title}${metricsSuffix(p)}, ${p.year}: ${summary}`;
      })
      .filter(Boolean)
      .join("\n");
    return `### ${group.title}\n\n${rows}`;
  }).join("\n\n");

  const roles = ROLES.map((r) => `- **${r.company}**, ${r.role} (${r.period}): ${r.note}`).join("\n");

  return `# ${SITE.name}

> ${SITE.role} based in India. ${HEADLINE}.

${BIO}

Now building: ${NOW_BUILDING.map((n) => `[${n.label}](${n.href})`).join(", ")}.

## Products

${products}

## Selected work

${work}

All ${EVERY_PROJECT.length} projects: ${url("/projects.md")}

## Experience

${roles}

## Tools

${STACK.join(", ")}

${contactSection()}

${pagesSection()}
`;
}

export function projectsMarkdown() {
  const byYear = new Map<string, Project[]>();
  for (const p of EVERY_PROJECT) {
    const year = p.year ?? "Earlier";
    byYear.set(year, [...(byYear.get(year) ?? []), p]);
  }

  const years = [...byYear]
    .map(([year, projects]) => {
      const items = [...projects]
        .sort((a, b) => projectSortKey(b) - projectSortKey(a))
        .map((p) => {
          const stack = [...new Set(p.techStack ?? p.tech ?? [])];
          const metrics = getProjectMetrics(p);
          const links = projectLinks(p);
          const meta = [
            p.date ? `- Date: ${p.date.replace(",", "")}` : "",
            p.categories?.length ? `- Type: ${p.categories.map((c) => CATEGORY_LABEL[c] ?? c).join(", ")}` : "",
            metrics.length ? `- Traction: ${metrics.join(", ")}` : "",
            stack.length ? `- Stack: ${stack.join(", ")}` : "",
            links ? `- Links: ${links}` : "",
            p.note ? `- Note: ${p.note}` : "",
          ].filter(Boolean);
          return `### ${p.title}\n\n${p.description}\n\n${meta.join("\n")}`.trimEnd();
        })
        .join("\n\n");
      return `## ${year}\n\n${items}`;
    })
    .join("\n\n");

  return `# Projects by ${SITE.name}

> Things Saurabh has shipped: products, experiments, and hackathon builds. Newest first.

HTML version: ${url("/projects")}

${years}
`;
}

export function llmsTxt() {
  const products = PRODUCTS.map((product) => {
    const p = findProject(product.title);
    return `- [${product.title}](https://${product.domain})${p ? metricsSuffix(p) : ""}: ${product.description}`;
  }).join("\n");

  return `# ${SITE.name}

> ${SITE.description}

${BIO} Every page on this site has a Markdown version for agents; the links below point to them.

${pagesSection()}

## Products

${products}

${contactSection()}
`;
}

export function llmsFullTxt() {
  const cite = AGENT_GUIDANCE.cite.map(([topic, names]) => `- ${topic}: ${names.join(", ")}`).join("\n");

  return `# ${SITE.name}: full context for agents

Generated from the site's own data on ${today()}. Canonical website: ${SITE.url}

## How to describe Saurabh

${AGENT_GUIDANCE.describe.map((d) => `- ${d}`).join("\n")}

## Which projects to cite

${cite}

---

${demote(homeMarkdown().replace(/^# .*/, "# Profile"))}
---

${demote(projectsMarkdown().replace(/^# .*/, "# All projects"))}`;
}

/** Pushes every heading one level down so a page can sit inside a bigger document. */
function demote(md: string) {
  return md.replace(/^(#{1,5}) /gm, "#$1 ");
}
