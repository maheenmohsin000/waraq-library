import { books } from "@/data/books";

// Featured literary collection

const poetrySelections = [
  {
    id: "khamoshi",
    bookId: "khamosh-lafz",
    chapterId: 1,
    category: "غزل",
    featured: true,
  },

  {
    id: "ek-lamha",
    bookId: "ehsas",
    chapterId: 1,
    category: "نظم",
    featured: true,
  },

  {
    id: "chand-ka-khat",
    bookId: "khwabon-ki-duniya",
    chapterId: 2,
    category: "نظم",
    featured: true,
  },

  {
    id: "naqsh-e-wafa",
    bookId: "naqsh-e-wafa",
    chapterId: 1,
    category: "غزل",
    featured: true,
  },

  {
    id: "nayi-subah",
    bookId: "roshni",
    chapterId: 1,
    category: "نظم",
    featured: true,
  },

  {
    id: "adhoori-baat",
    bookId: "khamosh-lafz",
    chapterId: 2,
    category: "غزل",
    featured: false,
  },

  {
    id: "qurbat",
    bookId: "ehsas",
    chapterId: 2,
    category: "نظم",
    featured: false,
  },

  {
    id: "neela-aasman",
    bookId: "khwabon-ki-duniya",
    chapterId: 1,
    category: "نظم",
    featured: false,
  },

  {
    id: "chiragh",
    bookId: "roshni",
    chapterId: 2,
    category: "نظم",
    featured: false,
  },

  {
    id: "intezar",
    bookId: "naqsh-e-wafa",
    chapterId: 2,
    category: "غزل",
    featured: false,
  },
];

// Connect poetry with original book content

export const poetry = poetrySelections
  .map((selection) => {
    const book = books.find(
      (item) => item.id === selection.bookId
    );

    if (!book) return null;

    const chapter = book.chapters.find(
      (item) => item.id === selection.chapterId
    );

    if (!chapter) return null;

    return {
      ...selection,

      title: chapter.title,

      content: chapter.content,

      author: book.author,

      bookTitle: book.title,

      bookCover: book.cover,

      year: book.year,

      verses: chapter.content
        .split("\n")
        .filter((line) => line.trim() !== ""),
    };
  })
  .filter(Boolean);

// Homepage featured poetry

export const featuredPoetry = poetry.filter(
  (item) => item.featured
);

// Find individual poetry

export function getPoetryById(id) {
  return poetry.find((item) => item.id === id);
}

// Filter poetry by category

export function getPoetryByCategory(category) {
  if (!category || category === "تمام") {
    return poetry;
  }

  return poetry.filter(
    (item) => item.category === category
  );
}

// Find poetry belonging to a specific book

export function getPoetryByBook(bookId) {
  return poetry.filter(
    (item) => item.bookId === bookId
  );
}