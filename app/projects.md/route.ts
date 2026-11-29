import { projectsMarkdown } from "@/utils/agent-markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(projectsMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
