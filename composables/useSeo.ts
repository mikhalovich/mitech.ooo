import { computed, unref, type MaybeRefOrGetter } from "vue";

export interface SeoOptions {
  title: MaybeRefOrGetter<string>;
  description: MaybeRefOrGetter<string>;
  ogType?: MaybeRefOrGetter<string>;
  ogImage?: MaybeRefOrGetter<string | undefined>;
  articleModifiedTime?: MaybeRefOrGetter<string | undefined>;
  jsonLd?: MaybeRefOrGetter<Record<string, unknown> | Array<Record<string, unknown>> | undefined>;
}

const resolve = <T>(val: MaybeRefOrGetter<T>): T =>
  typeof val === "function" ? (val as () => T)() : unref(val);

export function normalizeCanonical(siteUrl: string, path: string): string {
  const base = siteUrl.replace(/\/+$/, "");
  const cleanPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${base}${cleanPath}`;
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path?: string }>,
  siteUrl = "https://mitech.ooo",
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: normalizeCanonical(siteUrl, item.path) } : {}),
    })),
  };
}

export function useSeo(options: SeoOptions) {
  const config = useRuntimeConfig();
  const route = useRoute();
  const siteUrl = (config.public.siteUrl as string) || "https://mitech.ooo";

  useHead(() => {
    const title = resolve(options.title);
    const description = resolve(options.description);
    const ogType = options.ogType ? resolve(options.ogType) : "website";
    const ogImage =
      (options.ogImage ? resolve(options.ogImage) : undefined) ||
      `${siteUrl}/og-image.jpg`;
    const canonical = normalizeCanonical(siteUrl, route.path);
    const modifiedTime = options.articleModifiedTime
      ? resolve(options.articleModifiedTime)
      : undefined;
    const rawJsonLd = options.jsonLd ? resolve(options.jsonLd) : undefined;
    const jsonLdList = rawJsonLd
      ? Array.isArray(rawJsonLd)
        ? rawJsonLd
        : [rawJsonLd]
      : [];

    return {
      title,
      link: [{ rel: "canonical", href: canonical }],
      meta: [
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: ogType },
        { property: "og:url", content: canonical },
        { property: "og:image", content: ogImage },
        ...(modifiedTime
          ? [{ property: "article:modified_time", content: modifiedTime }]
          : []),
      ],
      script: jsonLdList.map((schema, idx) => ({
        key: `json-ld-${idx}`,
        type: "application/ld+json",
        innerHTML: JSON.stringify(schema),
      })),
    };
  });
}
