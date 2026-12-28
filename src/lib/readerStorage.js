// ========================================
// WARAQ — READER STORAGE
// ========================================

const SETTINGS_KEY = "waraq-reader-settings";
const PROGRESS_KEY = "waraq-reading-progress";
const HISTORY_KEY = "waraq-reading-history";

export const DEFAULT_READER_SETTINGS = {
  theme: "sepia",
  fontSize: 24,
  lineHeight: 2.8,
  readingWidth: "medium",
};

export const READER_THEMES = [
  {
    id: "light",
    label: "روشن",
    background: "#FFFFFF",
    text: "#1C1917",
  },
  {
    id: "sepia",
    label: "کاغذی",
    background: "#F5F0E6",
    text: "#36291F",
  },
  {
    id: "dark",
    label: "تاریک",
    background: "#191718",
    text: "#F1E8D8",
  },
];

export const MIN_FONT_SIZE = 16;
export const MAX_FONT_SIZE = 40;
export const FONT_SIZE_STEP = 2;

// ========================================
// STORAGE HELPERS
// ========================================

function readStorage(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const stored = window.localStorage.getItem(key);

    if (!stored) {
      return fallback;
    }

    return JSON.parse(stored) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    window.localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;
  } catch {
    return false;
  }
}

function isObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
  );
}

function clamp(value, min, max, fallback) {
  if (!Number.isFinite(value)) {
    return fallback;
  }

  return Math.min(max, Math.max(min, value));
}

// ========================================
// READER SETTINGS
// ========================================

function normalizeSettings(settings) {
  const saved = isObject(settings) ? settings : {};

  const validTheme = READER_THEMES.some(
    (theme) => theme.id === saved.theme
  );

  const validWidths = [
    "narrow",
    "medium",
    "wide",
  ];

  return {
    theme: validTheme
      ? saved.theme
      : DEFAULT_READER_SETTINGS.theme,

    fontSize: clamp(
      saved.fontSize,
      MIN_FONT_SIZE,
      MAX_FONT_SIZE,
      DEFAULT_READER_SETTINGS.fontSize
    ),

    lineHeight: clamp(
      saved.lineHeight,
      2,
      3.6,
      DEFAULT_READER_SETTINGS.lineHeight
    ),

    readingWidth: validWidths.includes(
      saved.readingWidth
    )
      ? saved.readingWidth
      : DEFAULT_READER_SETTINGS.readingWidth,
  };
}

export function getReaderSettings() {
  const saved = readStorage(SETTINGS_KEY, {});

  return normalizeSettings(saved);
}

export function saveReaderSettings(settings) {
  const updatedSettings = normalizeSettings({
    ...getReaderSettings(),
    ...settings,
  });

  return writeStorage(
    SETTINGS_KEY,
    updatedSettings
  );
}

export function resetReaderSettings() {
  return writeStorage(
    SETTINGS_KEY,
    DEFAULT_READER_SETTINGS
  );
}

// ========================================
// READING PROGRESS
// ========================================

function getAllReadingProgress() {
  const progress = readStorage(PROGRESS_KEY, {});

  return isObject(progress) ? progress : {};
}

export function getReadingProgress(bookId) {
  const progress = getAllReadingProgress();

  if (!Object.hasOwn(progress, bookId)) {
    return null;
  }

  const saved = progress[bookId];

  if (!isObject(saved)) {
    return null;
  }

  return {
    bookId,
    chapterId: saved.chapterId ?? null,

    scrollPosition: clamp(
      saved.scrollPosition,
      0,
      Number.MAX_SAFE_INTEGER,
      0
    ),

    percentage: clamp(
      saved.percentage,
      0,
      100,
      0
    ),

    updatedAt: saved.updatedAt ?? null,
  };
}

export function saveReadingProgress(
  bookId,
  chapterId,
  scrollPosition = 0,
  percentage = 0
) {
  if (!bookId || chapterId == null) {
    return false;
  }

  const progress = getAllReadingProgress();

  const updatedProgress = {
    ...progress,

    [bookId]: {
      bookId,
      chapterId,

      scrollPosition: clamp(
        scrollPosition,
        0,
        Number.MAX_SAFE_INTEGER,
        0
      ),

      percentage: Math.round(
        clamp(percentage, 0, 100, 0)
      ),

      updatedAt: new Date().toISOString(),
    },
  };

  return writeStorage(
    PROGRESS_KEY,
    updatedProgress
  );
}

export function clearReadingProgress(bookId) {
  const progress = getAllReadingProgress();

  delete progress[bookId];

  return writeStorage(PROGRESS_KEY, progress);
}

// ========================================
// READING HISTORY
// ========================================

export function getReadingHistory() {
  const history = readStorage(HISTORY_KEY, []);

  if (!Array.isArray(history)) {
    return [];
  }

  return history.filter(
    (item) =>
      isObject(item) &&
      typeof item.bookId === "string"
  );
}

export function addToReadingHistory(bookId) {
  if (!bookId) {
    return false;
  }

  const history = getReadingHistory();

  const filteredHistory = history.filter(
    (item) => item.bookId !== bookId
  );

  const updatedHistory = [
    {
      bookId,
      lastRead: new Date().toISOString(),
    },

    ...filteredHistory,
  ].slice(0, 20);

  return writeStorage(
    HISTORY_KEY,
    updatedHistory
  );
}

export function removeFromReadingHistory(bookId) {
  const history = getReadingHistory();

  const updatedHistory = history.filter(
    (item) => item.bookId !== bookId
  );

  return writeStorage(
    HISTORY_KEY,
    updatedHistory
  );
}

// ========================================
// URDU NUMBER FORMAT
// ========================================

export function toUrduNumber(value) {
  return String(value).replace(
    /\d/g,
    (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
  );
}