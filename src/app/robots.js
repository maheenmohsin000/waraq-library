export default function robots() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    "http://localhost:3000";

  return {
    rules: {
      userAgent: "*",

      allow: "/",

      disallow: [
        "/print/",
        "/api/",
      ],
    },

    sitemap: new URL(
      "/sitemap.xml",
      siteUrl
    ).toString(),
  };
}