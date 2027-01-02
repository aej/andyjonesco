import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Mdx } from "@/components/mdx";
import PageHeader from "@/components/page-header";
import { findArticleBySlug } from "@/lib/markdown";
import {
  SITE_PROFILE,
  SITE_URL,
  canonicalUrl,
  markdownUrlForRoute,
} from "@/lib/site-data";
import { allArticles } from "contentlayer/generated";
import { notFound } from "next/navigation";
import ReactAwsTerraformGithubActions from "@/content/react-aws-terraform-github-actions.mdx";
import SimpleElixirWebserver from "@/content/simple-elixir-webserver.mdx";

const articleComponents = {
  "react-aws-terraform-github-actions": ReactAwsTerraformGithubActions,
  "simple-elixir-webserver": SimpleElixirWebserver,
};

export function generateStaticParams() {
  return allArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(props: {
  params: { slug: string } | Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await Promise.resolve(props.params);
  const article = findArticleBySlug(slug);
  if (!article) return {};

  const path = `/articles/${article.slug}`;
  const url = canonicalUrl(path);
  const markdownUrl = markdownUrlForRoute(path);

  return {
    title: `${article.title} · ${SITE_PROFILE.name}`,
    description: article.summary,
    alternates: {
      canonical: url,
      types: {
        "text/markdown": markdownUrl,
      },
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      url,
      publishedTime: article.publishedAt,
    },
  };
}

export default async function Article(props: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const { slug } = await Promise.resolve(props.params);
  const article = findArticleBySlug(slug);

  if (!article) {
    return notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    url: canonicalUrl(`/articles/${article.slug}`),
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_PROFILE.name,
      url: SITE_URL,
    },
  };

  return (
    <section>
      <JsonLd data={articleJsonLd} />
      <PageHeader title={article.title} />
      <div className="mt-16 space-y-10">
        <Mdx
          Component={
            articleComponents[article.slug as keyof typeof articleComponents]
          }
        />
      </div>
    </section>
  );
}
