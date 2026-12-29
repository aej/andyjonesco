export function portfolioMeta(title: string, description: string, path = "/") {
  const url = new URL(path, "https://andyjones.co").href;
  const image = "https://andyjones.co/andy-jones.png";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      title, description, url,
      images: [{ url: image, width: 1200, height: 630, alt: "Andy Jones · Principal Engineer at Fanatics" }],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [image] },
  };
}
