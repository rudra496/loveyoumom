import { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://rudrasarker.is-a.dev/loveyoumom/";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes = [
    "",
    "/timeline",
    "/gallery",
    "/voices",
    "/wisdom",
    "/card",
    "/collage",
    "/love-letter",
    "/coupons",
    "/quiz",
    "/photo-booth",
    "/gift-box",
    "/memory-jar",
    "/recipes",
    "/gratitude",
    "/family-tree",
    "/promises",
    "/celebration",
    "/bucket-list",
    "/bedtime",
  ];

  return routes.map((path) => ({
    url: path === "" ? SITE_URL : `${SITE_URL}${path.slice(1)}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1.0 : 0.7,
  }));
}
