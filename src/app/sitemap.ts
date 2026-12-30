import type { MetadataRoute } from "next";
import { getContent, locales, pathFor, SITE_URL } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
    return locales.flatMap((locale) =>
        ["", ...getContent(locale).details.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: `${SITE_URL}${pathFor(locale, path)}` })),
    );
}
