import { Fragment } from "react";

import { normalizeSearchText } from "@/lib/searchEngine";

// ========================================
// WARAQ — SEARCH HIGHLIGHT
// ========================================

export default function SearchHighlight({
  text = "",
  query = "",
  className = "",
}) {
  const originalText = String(text ?? "");

  const normalizedQuery = normalizeSearchText(query);

  // Return original text for empty searches

  if (!originalText || !normalizedQuery) {
    return (
      <span className={className}>
        {originalText}
      </span>
    );
  }

  // Extract unique search words

  const searchWords = [
    ...new Set(
      normalizedQuery
        .split(/\s+/)
        .filter(Boolean)
    ),
  ];

  // Preserve Urdu text, punctuation and spaces

  const textParts = originalText.split(
    /([^\p{L}\p{M}\p{N}\u200B-\u200F\uFEFF]+)/gu
  );

  return (
    <span className={className}>
      {textParts.map((part, index) => {
        const normalizedPart =
          normalizeSearchText(part);

        const isMatch =
          normalizedPart.length > 0 &&
          searchWords.some((word) =>
            normalizedPart.includes(word)
          );

        if (!isMatch) {
          return (
            <Fragment key={index}>
              {part}
            </Fragment>
          );
        }

        return (
          <mark
            key={index}
            className="search-highlight"
          >
            {part}
          </mark>
        );
      })}
    </span>
  );
}