import { JsonLd } from "@/components/json-ld";
import PageHeader from "@/components/page-header";
import { getSortedArticles } from "@/lib/markdown";
import { SITE_PROFILE, SITE_URL, canonicalUrl } from "@/lib/site-data";
import { portfolioMeta } from "../portfolio-meta";

export const metadata = portfolioMeta(
  "Articles · Andy Jones",
  "Technical writing by Andy Jones on Elixir, AWS, Terraform, React, and software engineering.",
  "/articles"
);

type ArticleProps = {
  title: string;
  subtitle: string;
  href: string;
};

const sortedArticles = getSortedArticles();

const articlesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  url: canonicalUrl("/articles"),
  name: `Articles · ${SITE_PROFILE.name}`,
  author: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_PROFILE.name,
    url: SITE_URL,
  },
  blogPost: sortedArticles.map((article) => ({
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    url: canonicalUrl(`/articles/${article.slug}`),
  })),
};

function Article(props: ArticleProps) {
  return (
    <div className="space-y-2">
      <a
        href={props.href}
        className="hover:underline transition-colors hover:text-foreground text-foreground text-xl"
      >
        {props.title}
      </a>
      <p className="text-foreground/60">{props.subtitle}</p>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd data={articlesJsonLd} />
      <PageHeader title="Articles" />
      <div className="mt-16 space-y-10">
        {sortedArticles.map((article) => (
          <Article
            key={article.slug}
            title={article.title}
            subtitle={article.summary}
            href={`/articles/${article.slug}`}
          />
        ))}
      </div>
    </>
  );
}
