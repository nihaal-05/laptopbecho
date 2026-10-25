import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/sell/confirmation",
          "/admin/",
        ],
      },
    ],
    sitemap: "https://laptopbecho.in/sitemap.xml",
  };
}
