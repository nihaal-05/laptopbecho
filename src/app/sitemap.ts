import { MetadataRoute } from "next";
import { BRANDS_DATA } from "@/data/brandsData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://laptopbecho.in";

  const lastModDate = new Date("2026-10-25T00:00:00.000Z");

  // Core Pages
  const coreRoutes = [
    {
      url: `${baseUrl}`,
      lastModified: lastModDate,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/sell`,
      lastModified: lastModDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/what-we-buy`,
      lastModified: lastModDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/the-becho-way`,
      lastModified: lastModDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/help`,
      lastModified: lastModDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: lastModDate,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: lastModDate,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  // All 10 Dedicated Laptop Manufacturer Landing Pages
  const brandRoutes = Object.values(BRANDS_DATA).map((brand) => ({
    url: `${baseUrl}${brand.route}`,
    lastModified: lastModDate,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...coreRoutes, ...brandRoutes];
}
