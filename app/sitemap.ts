import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dsc-itn.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/explore", "/guides", "/about", "/for-businesses", "/contact", "/privacy", "/eldoret-services"];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/explore" ? 0.9 : 0.6
  }));
}
