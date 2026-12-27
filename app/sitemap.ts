import type { MetadataRoute } from "next"

import { siteConfig } from "lib/site"

export const dynamic = "force-static"

const staticPaths = ["", "/collaborations"]

export default function sitemap(): MetadataRoute.Sitemap {
  return staticPaths.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }))
}
