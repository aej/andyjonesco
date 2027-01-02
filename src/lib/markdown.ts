import { allArticles, type Article } from "contentlayer/generated";
import {
  CAREER_SUMMARY,
  SELECTED_PROJECTS,
  SITE_PROFILE,
  SITE_URL,
  WORK_ENTRIES,
  canonicalUrl,
  markdownUrlForRoute,
} from "./site-data";

export function getSortedArticles(): Article[] {
  return [...allArticles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function findArticleBySlug(slug: string): Article | undefined {
  return allArticles.find((article) => article.slug === slug);
}

export function estimateMarkdownTokens(markdown: string): string {
  return String(Math.ceil(markdown.length / 4));
}

export function renderHomeMarkdown(): string {
  const projectLines = SELECTED_PROJECTS.map((project) => {
    const links = project.links
      .map((link) => `[${link.label}](${link.href})`)
      .join(" · ");
    const status = project.status ? ` (${project.status})` : "";
    return `### ${project.name}${status}\n\n${project.description}\n\n${links}`;
  }).join("\n\n");

  const careerLines = CAREER_SUMMARY.map(
    (item) => `- **${item.period}**: ${item.role}`
  ).join("\n");

  return `# ${SITE_PROFILE.name}

> ${SITE_PROFILE.tagline}

${SITE_PROFILE.intro}

## Selected projects

${projectLines}

## Career

${careerLines}

More about my work: [Work and projects](${markdownUrlForRoute("/work")})

## Articles

Read technical writing: [Articles](${markdownUrlForRoute("/articles")})

## Contact & Links

- Email: [${SITE_PROFILE.email}](mailto:${SITE_PROFILE.email})
- GitHub: [${SITE_PROFILE.links.github}](${SITE_PROFILE.links.github})
- LinkedIn: [${SITE_PROFILE.links.linkedin}](${SITE_PROFILE.links.linkedin})
`;
}

export function renderWorkMarkdown(): string {
  const entries = WORK_ENTRIES.map((entry) => {
    const heading = entry.heading ?? entry.name;
    const body = entry.paragraphs.join("\n\n");
    const roles = entry.roles?.length
      ? "\n\n" + entry.roles.map((role) => `- ${role}`).join("\n")
      : "";
    return `## ${heading}\n\n${body}${roles}`;
  }).join("\n\n");

  return `# Work and projects

> My engineering work at Fanatics, from real-time commerce architecture to developer automation, plus earlier work in product discovery and finance.

${entries}

---

Back to [${SITE_PROFILE.name}](${markdownUrlForRoute("/")})
`;
}

export function renderArticlesIndexMarkdown(): string {
  const articles = getSortedArticles();
  const list = articles
    .map(
      (article) =>
        `- [${article.title}](${markdownUrlForRoute(`/articles/${article.slug}`)}) (${article.publishedAt}): ${article.summary}`
    )
    .join("\n");

  return `# Articles

> Technical writing by ${SITE_PROFILE.name}.

${list}

---

Back to [${SITE_PROFILE.name}](${markdownUrlForRoute("/")})
`;
}

export function renderArticleMarkdown(article: Article): string {
  return `# ${article.title}

> ${article.summary}

Published: ${article.publishedAt}
Canonical URL: ${canonicalUrl(`/articles/${article.slug}`)}

${article.body.raw.trim()}
`;
}

export function renderLlmsTxt(): string {
  const articles = getSortedArticles();
  const articleLinks = articles
    .map(
      (article) =>
        `- [${article.title}](${markdownUrlForRoute(`/articles/${article.slug}`)}): ${article.summary}`
    )
    .join("\n");

  const projectLinks = SELECTED_PROJECTS.map((project) => {
    const primaryLink = project.links[0];
    return `- [${project.name}](${primaryLink.href}): ${project.description}`;
  }).join("\n");

  return `# ${SITE_PROFILE.name}

> ${SITE_PROFILE.tagline}

## Pages

- [Home](${markdownUrlForRoute("/")}): Overview, selected independent projects, career summary, and contact links.
- [Work and projects](${markdownUrlForRoute("/work")}): Engineering work at Fanatics, Fern Technologies, and earlier roles in fintech and consulting.
- [Articles](${markdownUrlForRoute("/articles")}): Index of technical articles.

## Articles

${articleLinks}

## Independent Projects

${projectLinks}

## Optional

- [Full site content](${SITE_URL}/llms-full.txt): Complete Markdown aggregation of all public pages and articles.
`;
}

export function renderLlmsFullTxt(): string {
  const articles = getSortedArticles();
  const sections = [
    renderHomeMarkdown().trim(),
    renderWorkMarkdown().trim(),
    renderArticlesIndexMarkdown().trim(),
    ...articles.map((article) => renderArticleMarkdown(article).trim()),
  ];

  return `${sections.join("\n\n---\n\n")}\n`;
}

export type ResolvedMarkdownRoute = {
  markdown: string;
  canonical: string;
  markdownUrl: string;
  includeVaryAccept: boolean;
};

/**
 * Resolve a public HTML route path (`/`, `/work`, `/articles`, `/articles/:slug`)
 * to its canonical URL, companion Markdown URL, and rendered Markdown.
 */
export function resolvePublicPage(pathname: string): ResolvedMarkdownRoute | null {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  if (normalized === "/") {
    return {
      markdown: renderHomeMarkdown(),
      canonical: canonicalUrl("/"),
      markdownUrl: markdownUrlForRoute("/"),
      includeVaryAccept: true,
    };
  }

  if (normalized === "/work") {
    return {
      markdown: renderWorkMarkdown(),
      canonical: canonicalUrl("/work"),
      markdownUrl: markdownUrlForRoute("/work"),
      includeVaryAccept: true,
    };
  }

  if (normalized === "/articles") {
    return {
      markdown: renderArticlesIndexMarkdown(),
      canonical: canonicalUrl("/articles"),
      markdownUrl: markdownUrlForRoute("/articles"),
      includeVaryAccept: true,
    };
  }

  if (normalized.startsWith("/articles/")) {
    const slug = normalized.slice("/articles/".length);
    if (!slug || slug.includes("/")) return null;
    const article = findArticleBySlug(slug);
    if (!article) return null;

    return {
      markdown: renderArticleMarkdown(article),
      canonical: canonicalUrl(`/articles/${article.slug}`),
      markdownUrl: markdownUrlForRoute(`/articles/${article.slug}`),
      includeVaryAccept: true,
    };
  }

  return null;
}

/**
 * Resolve a direct `.md` companion URL (`/index.md`, `/work.md`, `/articles.md`,
 * `/articles/:slug.md`) to its Markdown content and canonical URL.
 */
export function resolveMarkdownCompanionPath(
  pathname: string
): ResolvedMarkdownRoute | null {
  if (pathname === "/index.md") {
    const resolved = resolvePublicPage("/");
    return resolved ? { ...resolved, includeVaryAccept: false } : null;
  }

  if (!pathname.endsWith(".md")) return null;
  const pagePath = pathname.slice(0, -3) || "/";
  const resolved = resolvePublicPage(pagePath);
  return resolved ? { ...resolved, includeVaryAccept: false } : null;
}

export function createMarkdownResponse(
  markdown: string,
  options?: {
    canonical?: string;
    includeVaryAccept?: boolean;
  }
): Response {
  const headers = new Headers({
    "Content-Type": "text/markdown; charset=utf-8",
    "x-markdown-tokens": estimateMarkdownTokens(markdown),
  });

  if (options?.includeVaryAccept) {
    headers.set("Vary", "Accept");
  }

  if (options?.canonical) {
    headers.set("Link", `<${options.canonical}>; rel="canonical"`);
  }

  return new Response(markdown, { status: 200, headers });
}
