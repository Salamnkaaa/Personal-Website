import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "",
  "/projects/talqa-operations",
  "/projects/grow-together",
  "/projects/live-chat-system",
  "/projects/nashmi-cx",
  "/projects/bike-powered-car-wash-mvp",
  "/projects/b2b-express-delivery",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
