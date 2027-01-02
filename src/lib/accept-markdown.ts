/**
 * Determine whether an HTTP `Accept` header explicitly prefers `text/markdown`
 * over `text/html` (with `q > 0`).
 *
 * Standard browser `Accept` headers do not include `text/markdown` (they only
 * include `* / *` as a wildcard), so browsers always receive HTML.
 */
export function acceptsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;

  let markdownQ = -1;
  let htmlQ = -1;

  for (const part of acceptHeader.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    const [rawType, ...params] = trimmed.split(";");
    const mediaType = rawType.trim().toLowerCase();

    if (mediaType !== "text/markdown" && mediaType !== "text/html") {
      continue;
    }

    let q = 1;
    for (const param of params) {
      const [rawKey, rawVal] = param.split("=");
      if (rawKey?.trim().toLowerCase() === "q" && rawVal !== undefined) {
        const parsed = Number.parseFloat(rawVal.trim());
        if (!Number.isNaN(parsed)) {
          q = Math.max(0, Math.min(1, parsed));
        }
        break;
      }
    }

    if (mediaType === "text/markdown") {
      markdownQ = Math.max(markdownQ, q);
    } else if (mediaType === "text/html") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  if (markdownQ <= 0) return false;
  if (htmlQ >= 0 && markdownQ < htmlQ) return false;

  return true;
}
