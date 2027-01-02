import { canonicalUrl, markdownUrlForRoute, SITE_URL } from "@/lib/site-data";

export function portfolioMeta(title: string, description: string, path = "/") {
  const url = canonicalUrl(path);
  const markdownUrl = markdownUrlForRoute(path);
  const image = `${SITE_URL}/andy-jones.png`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: {
        "text/markdown": markdownUrl,
      },
    },
    openGraph: {
      type: "website" as const,
      title,
      description,
      url,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Andy Jones · Principal Engineer at Fanatics",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
    },
  };
}
