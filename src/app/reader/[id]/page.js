import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";

import { books } from "@/data/books";
import BookReader from "@/components/reader/BookReader";

import "@/styles/reader.css";

// ========================================
// GENERATE STATIC ROUTES
// ========================================

export function generateStaticParams() {
  return books.map((book) => ({
    id: book.id,
  }));
}

// ========================================
// FIND BOOK
// ========================================

function getBook(id) {
  const book = books.find(
    (item) => item.id === id
  );

  if (!book) {
    notFound();
  }

  return book;
}

// ========================================
// DYNAMIC METADATA
// ========================================

export async function generateMetadata({ params }) {
  const { id } = await params;

  const book = getBook(id);

  return {
    title: `مطالعہ — ${book.title}`,

    description: `${book.author} کی کتاب ${book.title} کا آن لائن مطالعہ کریں۔`,

    authors: [
      {
        name: book.author,
      },
    ],

    robots: {
      index: false,
      follow: true,
    },
  };
}

// ========================================
// READER LOADING SCREEN
// ========================================

function ReaderLoading() {
  return (
    <main
      className="reader-loading"
      dir="rtl"
    >
      <BookOpen
        size={48}
        strokeWidth={1.3}
        aria-hidden="true"
      />

      <p role="status">
        کتاب کھل رہی ہے۔۔۔
      </p>
    </main>
  );
}

// ========================================
// DYNAMIC READER CONTENT
// ========================================

async function ReaderContent({ params }) {
  const { id } = await params;

  const book = getBook(id);

  return <BookReader book={book} />;
}

// ========================================
// MAIN READER PAGE
// ========================================

export default function ReaderPage({ params }) {
  return (
    <Suspense fallback={<ReaderLoading />}>
      <ReaderContent params={params} />
    </Suspense>
  );
}