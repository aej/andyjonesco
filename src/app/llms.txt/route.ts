import { createMarkdownResponse, renderLlmsTxt } from "@/lib/markdown";

export function GET() {
  return createMarkdownResponse(renderLlmsTxt());
}
