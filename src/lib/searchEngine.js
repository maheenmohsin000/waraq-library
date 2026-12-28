// ========================================
// WARAQ — ADVANCED SEARCH ENGINE
// ========================================

import { books } from "../data/books.js";

// ========================================
// ROMAN URDU SEARCH ALIASES
// ========================================

const romanUrduAliases = {
  "khamosh-lafz": [
    "khamosh lafz",
    "khamosh alfaaz",
    "khamosh lafaz",
  ],

  "yadon-ka-safar": [
    "yadon ka safar",
    "yaadon ka safar",
    "yadoon ka safar",
  ],

  ehsas: [
    "ehsas",
    "ehsaas",
    "ahsas",
  ],

  "dil-ki-baat": [
    "dil ki baat",
    "dil ki bat",
  ],

  "khwabon-ki-duniya": [
    "khwabon ki duniya",
    "khwabo ki dunya",
    "khwabon ki dunya",
    "khawabon ki duniya",
  ],

  "bikhre-lamhe": [
    "bikhre lamhe",
    "bikhray lamhay",
    "bikhre lamhay",
  ],

  roshni: [
    "roshni",
    "roshani",
  ],

  "naqsh-e-wafa": [
    "naqsh e wafa",
    "naqsh wafa",
    "naksh e wafa",
  ],
};

const authorAliases = {
  "مہر آرا سحر": [
    "mehr ara sahar",
    "mehar ara sahar",
    "mehr aara sahar",
    "mehr ara sehar",
    "mehar ara sehar",
  ],
};

const categoryAliases = {
  غزل: ["ghazal", "gazal", "ghazals"],
  نظم: ["nazm", "nazam", "poem"],
  نثر: ["nasr", "nasar", "prose"],
};

// ========================================
// NORMALIZE TEXT
// ========================================

export function normalizeSearchText(value = "") {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[\u200B-\u200F\uFEFF]/g, "")
    .replace(/ي|ى/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/أ|إ|ٱ/g, "ا")
    .replace(/ه/g, "ہ")
    .replace(/ـ/g, "")
    .replace(
      /[۰-۹]/g,
      (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(
      /[٠-٩]/g,
      (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    )
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ========================================
// SEARCH TEXT MATCHING
// ========================================

function matchesQuery(text, query) {
  const normalizedText = normalizeSearchText(text);

  if (!query) {
    return false;
  }

  const words = query.split(" ");

  return words.every((word) =>
    normalizedText.includes(word)
  );
}

// ========================================
// SEARCH RELEVANCE SCORE
// ========================================

function calculateScore(text, query) {
  const normalizedText = normalizeSearchText(text);

  if (!normalizedText || !query) {
    return 0;
  }

  if (normalizedText === query) {
    return 100;
  }

  if (normalizedText.startsWith(query)) {
    return 85;
  }

  if (normalizedText.includes(query)) {
    return 70;
  }

  if (matchesQuery(normalizedText, query)) {
    return 50;
  }

  return 0;
}

function bestAliasScore(aliases, query) {
  return Math.max(
    0,
    ...aliases.map((alias) =>
      calculateScore(alias, query)
    )
  );
}

// ========================================
// SEARCH EXCERPT
// ========================================

export function createSearchExcerpt(
  content,
  query,
  maxLength = 160
) {
  const text = Array.isArray(content)
    ? content.join(" ")
    : String(content ?? "");

  const cleanText = text
    .replace(/\s+/g, " ")
    .trim();

  if (cleanText.length <= maxLength) {
    return cleanText;
  }

  const searchWords = normalizeSearchText(query)
    .split(" ")
    .filter(Boolean);

  const words = cleanText.split(" ");

  let matchIndex = 0;
  let offset = 0;

  for (const word of words) {
    const normalizedWord =
      normalizeSearchText(word);

    if (
      searchWords.some((searchWord) =>
        normalizedWord.includes(searchWord)
      )
    ) {
      matchIndex = offset;
      break;
    }

    offset += word.length + 1;
  }

  const start = Math.max(
    0,
    Math.min(
      matchIndex - 45,
      cleanText.length - maxLength
    )
  );

  const end = start + maxLength;

  return (
    (start > 0 ? "۔۔۔ " : "") +
    cleanText.slice(start, end).trim() +
    (end < cleanText.length ? " ۔۔۔" : "")
  );
}

// ========================================
// BOOK SEARCH
// ========================================

export function searchBooks(query) {
  const normalizedQuery =
    normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  return books
    .map((book) => {
      const aliases = [
        book.id.replaceAll("-", " "),
        ...(romanUrduAliases[book.id] || []),
      ];

      const keywords = Array.isArray(book.keywords)
        ? book.keywords
        : [];

      const titleScore = calculateScore(
        book.title,
        normalizedQuery
      );

      const aliasScore = bestAliasScore(
        aliases,
        normalizedQuery
      );

      const authorScore = Math.max(
        calculateScore(
          book.author,
          normalizedQuery
        ),
        bestAliasScore(
          authorAliases[book.author] || [],
          normalizedQuery
        )
      );

      const categoryScore = Math.max(
        calculateScore(
          book.category,
          normalizedQuery
        ),
        bestAliasScore(
          categoryAliases[book.category] || [],
          normalizedQuery
        )
      );

      const descriptionScore = calculateScore(
        book.description,
        normalizedQuery
      );

      const keywordScore = bestAliasScore(
        keywords,
        normalizedQuery
      );

      const yearScore = calculateScore(
        book.year,
        normalizedQuery
      );

      const combinedText = [
        book.title,
        book.author,
        book.category,
        book.description,
        book.year,
        ...aliases,
        ...keywords,
        ...(authorAliases[book.author] || []),
        ...(categoryAliases[book.category] || []),
      ].join(" ");

      const combinedScore = matchesQuery(
        combinedText,
        normalizedQuery
      )
        ? 25
        : 0;

      const score = Math.max(
        titleScore,
        aliasScore,
        authorScore * 0.85,
        categoryScore * 0.75,
        keywordScore * 0.7,
        yearScore * 0.7,
        descriptionScore * 0.6,
        combinedScore
      );

      return {
        id: book.id,
        type: "book",
        title: book.title,
        author: book.author,
        category: book.category,
        cover: book.cover,
        year: book.year,
        description: book.description,
        href: `/books/${book.id}`,
        score,
      };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score);
}

// ========================================
// CHAPTER AND POETRY SEARCH
// ========================================

export function searchChapters(query) {
  const normalizedQuery =
    normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  const results = [];

  books.forEach((book) => {
    const chapters = book.chapters || [];

    chapters.forEach((chapter) => {
      const content = Array.isArray(chapter.content)
        ? chapter.content.join("\n")
        : String(chapter.content ?? "");

      const titleScore = calculateScore(
        chapter.title,
        normalizedQuery
      );

      const contentScore = calculateScore(
        content,
        normalizedQuery
      );

      const score = Math.max(
        titleScore,
        contentScore * 0.75
      );

      if (score === 0) {
        return;
      }

      const isPoetry =
        book.category === "غزل" ||
        book.category === "نظم";

      results.push({
        id: `${book.id}-${chapter.id}`,
        type: isPoetry ? "poetry" : "chapter",

        bookId: book.id,
        chapterId: chapter.id,

        title: chapter.title,
        bookTitle: book.title,
        author: book.author,
        category: book.category,

        cover: book.cover,

        excerpt: createSearchExcerpt(
          content,
          normalizedQuery
        ),

        href: `/reader/${book.id}?chapter=${encodeURIComponent(
          chapter.id
        )}`,

        score,
      });
    });
  });

  return results.sort(
    (a, b) => b.score - a.score
  );
}

// ========================================
// AUTHOR SEARCH
// ========================================

export function searchAuthors(query) {
  const normalizedQuery =
    normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  const authors = new Map();

  books.forEach((book) => {
    if (!book.author) {
      return;
    }

    if (authors.has(book.author)) {
      authors.get(book.author).bookCount += 1;
      return;
    }

    const score = Math.max(
      calculateScore(
        book.author,
        normalizedQuery
      ),
      bestAliasScore(
        authorAliases[book.author] || [],
        normalizedQuery
      )
    );

    if (score > 0) {
      authors.set(book.author, {
        id: book.author,
        type: "author",
        title: book.author,
        author: book.author,
        bookCount: 1,
        image: "/images/author/mehr-ara-sahar.jpg",
        href: "/about",
        score,
      });
    }
  });

  return Array.from(authors.values()).sort(
    (a, b) => b.score - a.score
  );
}

// ========================================
// COMPLETE SEARCH
// ========================================

export function searchLibrary(query) {
  const normalizedQuery =
    normalizeSearchText(query);

  if (!normalizedQuery) {
    return {
      query: "",
      books: [],
      poetry: [],
      chapters: [],
      authors: [],
      all: [],
      total: 0,
    };
  }

  const bookResults = searchBooks(normalizedQuery);

  const chapterResults =
    searchChapters(normalizedQuery);

  const authorResults =
    searchAuthors(normalizedQuery);

  const poetryResults = chapterResults.filter(
    (item) => item.type === "poetry"
  );

  const proseResults = chapterResults.filter(
    (item) => item.type === "chapter"
  );

  const allResults = [
    ...bookResults,
    ...chapterResults,
    ...authorResults,
  ].sort((a, b) => b.score - a.score);

  return {
    query: normalizedQuery,
    books: bookResults,
    poetry: poetryResults,
    chapters: proseResults,
    authors: authorResults,
    all: allResults,
    total: allResults.length,
  };
}

// ========================================
// SEARCH SUGGESTIONS
// ========================================

export function getSearchSuggestions(
  query,
  limit = 6
) {
  const normalizedQuery =
    normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  const results = searchLibrary(normalizedQuery);

  return results.all.slice(0, limit);
}

// ========================================
// RECENT SEARCHES
// ========================================

const RECENT_SEARCH_KEY = "waraq-recent-searches";

export function getRecentSearches() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const saved = JSON.parse(
      window.localStorage.getItem(
        RECENT_SEARCH_KEY
      ) || "[]"
    );

    if (!Array.isArray(saved)) {
      return [];
    }

    return saved
      .filter((item) => typeof item === "string")
      .slice(0, 8);
  } catch {
    return [];
  }
}

export function saveRecentSearch(query) {
  if (typeof window === "undefined") {
    return false;
  }

  const cleanQuery = String(query ?? "").trim();

  if (!normalizeSearchText(cleanQuery)) {
    return false;
  }

  try {
    const previous = getRecentSearches();

    const filtered = previous.filter(
      (item) =>
        normalizeSearchText(item) !==
        normalizeSearchText(cleanQuery)
    );

    const updated = [
      cleanQuery,
      ...filtered,
    ].slice(0, 8);

    window.localStorage.setItem(
      RECENT_SEARCH_KEY,
      JSON.stringify(updated)
    );

    return true;
  } catch {
    return false;
  }
}

export function removeRecentSearch(query) {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const updated = getRecentSearches().filter(
      (item) =>
        normalizeSearchText(item) !==
        normalizeSearchText(query)
    );

    window.localStorage.setItem(
      RECENT_SEARCH_KEY,
      JSON.stringify(updated)
    );

    return true;
  } catch {
    return false;
  }
}

export function clearRecentSearches() {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.removeItem(
      RECENT_SEARCH_KEY
    );

    return true;
  } catch {
    return false;
  }
}