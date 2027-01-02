import { NextRequest, NextResponse } from "next/server";
import { acceptsMarkdown } from "@/lib/accept-markdown";
import {
  createMarkdownResponse,
  resolveMarkdownCompanionPath,
  resolvePublicPage,
} from "@/lib/markdown";

export function middleware(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Direct `.md` companion URLs (e.g. /index.md, /work.md, /articles.md, /articles/:slug.md)
  if (pathname.endsWith(".md")) {
    const companion = resolveMarkdownCompanionPath(pathname);
    if (companion) {
      const response = createMarkdownResponse(companion.markdown, {
        canonical: companion.canonical,
        includeVaryAccept: false,
      });
      if (request.method === "HEAD") {
        return new Response(null, { status: 200, headers: response.headers });
      }
      return response;
    }
    return NextResponse.next();
  }

  // Public HTML pages: support Accept: text/markdown content negotiation
  const page = resolvePublicPage(pathname);
  if (!page) {
    return NextResponse.next();
  }

  const isRscRequest =
    request.headers.has("rsc") || request.headers.has("next-router-state-tree");

  if (!isRscRequest && acceptsMarkdown(request.headers.get("accept"))) {
    const response = createMarkdownResponse(page.markdown, {
      canonical: page.canonical,
      includeVaryAccept: true,
    });
    if (request.method === "HEAD") {
      return new Response(null, { status: 200, headers: response.headers });
    }
    return response;
  }

  // Standard HTML response: advertise Markdown alternate and Vary: Accept
  const response = NextResponse.next();
  response.headers.set("Vary", "Accept");
  response.headers.append(
    "Link",
    `<${page.markdownUrl}>; rel="alternate"; type="text/markdown"`
  );
  return response;
}

export const config = {
  matcher: [
    "/",
    "/index.md",
    "/work",
    "/work.md",
    "/articles",
    "/articles.md",
    "/articles/:slug*",
  ],
};
