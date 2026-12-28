// ========================================
// WARAQ — BOOKMARK STORAGE
// ========================================

const BOOKS_KEY = "waraq-book-bookmarks";
const POETRY_KEY = "waraq-poetry-bookmarks";

const BOOKS_EVENT = "waraq-books-updated";
const POETRY_EVENT = "waraq-poetry-updated";

// ========================================
// STORAGE HELPERS
// ========================================

function readStorage(key) {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const value = window.localStorage.getItem(key);

    if (!value) return [];

    const parsed = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return [
      ...new Set(
        parsed.filter(
          (id) =>
            typeof id === "string" &&
            id.trim().length > 0
        )
      ),
    ];
  } catch {
    return [];
  }
}

function writeStorage(key, values, eventName) {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.setItem(
      key,
      JSON.stringify(values)
    );

    window.dispatchEvent(
      new Event(eventName)
    );

    return true;
  } catch {
    return false;
  }
}

// ========================================
// BOOK BOOKMARKS
// ========================================

export function getBookBookmarks() {
  return readStorage(BOOKS_KEY);
}

export function isBookBookmarked(bookId) {
  return getBookBookmarks().includes(bookId);
}

export function addBookBookmark(bookId) {
  if (
    typeof bookId !== "string" ||
    !bookId.trim()
  ) {
    return false;
  }

  const bookmarks = getBookBookmarks();

  if (bookmarks.includes(bookId)) {
    return true;
  }

  return writeStorage(
    BOOKS_KEY,
    [bookId, ...bookmarks],
    BOOKS_EVENT
  );
}

export function removeBookBookmark(bookId) {
  const bookmarks = getBookBookmarks();

  const updatedBookmarks = bookmarks.filter(
    (id) => id !== bookId
  );

  return writeStorage(
    BOOKS_KEY,
    updatedBookmarks,
    BOOKS_EVENT
  );
}

export function toggleBookBookmark(bookId) {
  if (isBookBookmarked(bookId)) {
    return removeBookBookmark(bookId);
  }

  return addBookBookmark(bookId);
}

export function clearBookBookmarks() {
  return writeStorage(
    BOOKS_KEY,
    [],
    BOOKS_EVENT
  );
}

// ========================================
// POETRY BOOKMARKS
// ========================================

export function getPoetryBookmarks() {
  return readStorage(POETRY_KEY);
}

export function isPoetryBookmarked(poetryId) {
  return getPoetryBookmarks().includes(poetryId);
}

export function addPoetryBookmark(poetryId) {
  if (
    typeof poetryId !== "string" ||
    !poetryId.trim()
  ) {
    return false;
  }

  const bookmarks = getPoetryBookmarks();

  if (bookmarks.includes(poetryId)) {
    return true;
  }

  return writeStorage(
    POETRY_KEY,
    [poetryId, ...bookmarks],
    POETRY_EVENT
  );
}

export function removePoetryBookmark(poetryId) {
  const bookmarks = getPoetryBookmarks();

  const updatedBookmarks = bookmarks.filter(
    (id) => id !== poetryId
  );

  return writeStorage(
    POETRY_KEY,
    updatedBookmarks,
    POETRY_EVENT
  );
}

export function togglePoetryBookmark(poetryId) {
  if (isPoetryBookmarked(poetryId)) {
    return removePoetryBookmark(poetryId);
  }

  return addPoetryBookmark(poetryId);
}

export function clearPoetryBookmarks() {
  return writeStorage(
    POETRY_KEY,
    [],
    POETRY_EVENT
  );
}

// ========================================
// BOOKMARK STATISTICS
// ========================================

export function getBookmarkStats() {
  const books = getBookBookmarks();
  const poetry = getPoetryBookmarks();

  return {
    books: books.length,
    poetry: poetry.length,
    total: books.length + poetry.length,
  };
}

// ========================================
// REACT STORAGE SUBSCRIPTION
// ========================================

export function subscribeToBookmarks(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleStorage(event) {
    if (
      event.key === BOOKS_KEY ||
      event.key === POETRY_KEY ||
      event.key === null
    ) {
      callback();
    }
  }

  window.addEventListener(
    BOOKS_EVENT,
    callback
  );

  window.addEventListener(
    POETRY_EVENT,
    callback
  );

  window.addEventListener(
    "storage",
    handleStorage
  );

  return () => {
    window.removeEventListener(
      BOOKS_EVENT,
      callback
    );

    window.removeEventListener(
      POETRY_EVENT,
      callback
    );

    window.removeEventListener(
      "storage",
      handleStorage
    );
  };
}

// Stable snapshot for useSyncExternalStore

export function getBookmarksSnapshot() {
  return JSON.stringify({
    books: getBookBookmarks(),
    poetry: getPoetryBookmarks(),
  });
}

export function getServerBookmarksSnapshot() {
  return '{"books":[],"poetry":[]}';
}