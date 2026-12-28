import { Suspense } from "react";
import { notFound } from "next/navigation";

import { books } from "@/data/books";
import BookDetails from "@/components/books/BookDetails";

import "@/styles/book-details.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000";

// Generate book URL

function getBookUrl(id) {
  return new URL(
    `/books/${encodeURIComponent(id)}`,
    siteUrl
  ).href;
}

// Generate static routes for all books

export function generateStaticParams() {
  return books.map((book) => ({
    id: book.id,
  }));
}

// Find book by ID

function getBook(id) {
  const book = books.find((item) => item.id === id);

  if (!book) {
    notFound();
  }

  return book;
}

// Dynamic SEO metadata

export async function generateMetadata({ params }) {
  const { id } = await params;

  const book = getBook(id);

  return {
    title: book.title,

    description: book.description,

    alternates: {
      canonical: getBookUrl(id),
    },

    keywords: [
      book.title,
      book.author,
      book.category,
      "اردو ادب",
      "اردو کتابیں",
      "ورق",
      ...(book.keywords || []),
    ],

    authors: [
      {
        name: book.author,
      },
    ],
  };
}

// Book structured data

function generateBookSchema(book) {
  return {
    "@context": "https://schema.org",
    "@type": "Book",

    name: book.title,

    description: book.description,

    genre: book.category,

    inLanguage: "ur-PK",

    url: getBookUrl(book.id),

    image: book.cover
      ? new URL(book.cover, siteUrl).href
      : undefined,

    bookFormat: "https://schema.org/EBook",
  };
}

// Loading fallback

function BookDetailsLoading() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        backgroundColor: "var(--color-ivory)",
        color: "var(--color-maroon)",
      }}
    >
      <p
        role="status"
        style={{
          fontSize: "22px",
          lineHeight: 2.5,
        }}
      >
        کتاب کھل رہی ہے۔۔۔
      </p>
    </main>
  );
}

// Dynamic book content

async function BookContent({ params }) {
  const { id } = await params;

  const book = getBook(id);

  const bookSchema = generateBookSchema(book);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bookSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <BookDetails book={book} />
    </>
  );
}

// Main book details page

export default function BookDetailsPage({ params }) {
  return (
    <Suspense fallback={<BookDetailsLoading />}>
      <BookContent params={params} />
    </Suspense>
  );
}