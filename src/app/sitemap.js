import { books } from "@/data/books";

export default function sitemap() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    "http://localhost:3000";

  const pages = [
    {
      path: "/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      path: "/library",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      path: "/poetry",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      path: "/about",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/contact",
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const staticPages = pages.map((page) => ({
    url: new URL(page.path, siteUrl).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const bookPages = books.map((book) => ({
    url: new URL(
      `/books/${encodeURIComponent(book.id)}`,
      siteUrl
    ).toString(),

    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...bookPages];
}