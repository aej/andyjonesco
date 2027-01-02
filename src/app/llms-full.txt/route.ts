import { createMarkdownResponse, renderLlmsFullTxt } from "@/lib/markdown";

export function GET() {
  return createMarkdownResponse(renderLlmsFullTxt());
}
