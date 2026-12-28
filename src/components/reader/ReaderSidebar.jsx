"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  X,
  BookOpen,
  Check,
  ChevronLeft,
  ListOrdered,
  ArrowUpLeft,
  Feather,
} from "lucide-react";

import { toUrduNumber } from "@/lib/readerStorage";

export default function ReaderSidebar({
  book,
  isOpen,
  onClose,
  currentChapterId,
  onChapterSelect,
  progress = 0,
}) {
  const dialogRef = useRef(null);

  const activeChapterRef = useRef(null);

  const currentChapterIndex = book.chapters.findIndex(
    (chapter) =>
      String(chapter.id) === String(currentChapterId)
  );

  const safeProgress = Number.isFinite(progress)
    ? Math.min(100, Math.max(0, Math.round(progress)))
    : 0;

  // Open and close sidebar

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  // Scroll to active chapter

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      activeChapterRef.current?.scrollIntoView({
        behavior: "instant",
        block: "nearest",
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [isOpen, currentChapterId]);

  // Select chapter

  function handleChapterSelect(chapterId) {
    onChapterSelect(chapterId);
    onClose();
  }

  // Close on backdrop click

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      const rect =
        event.currentTarget.getBoundingClientRect();

      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) {
        onClose();
      }
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id="reader-chapters-panel"
      className="reader-sidebar"
      dir="rtl"
      aria-labelledby="reader-sidebar-title"
      onClick={handleBackdropClick}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      data-lenis-prevent=""
    >
      <div className="reader-sidebar-inner">
        {/* Sidebar header */}

        <div className="reader-sidebar-header">
          <div className="reader-sidebar-heading">
            <ListOrdered
              size={22}
              strokeWidth={1.5}
            />

            <h2 id="reader-sidebar-title">
              فہرستِ مضامین
            </h2>
          </div>

          <button
            type="button"
            className="reader-sidebar-close"
            onClick={onClose}
            aria-label="فہرست بند کریں"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {/* Book information */}

        <div className="reader-sidebar-book">
          <div className="reader-sidebar-cover">
            <Image
              src={book.cover}
              alt={`${book.title} کا سرورق`}
              width={90}
              height={135}
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <div className="reader-sidebar-book-info">
            <span className="reader-sidebar-category">
              {book.category}
            </span>

            <h3>{book.title}</h3>

            <div className="reader-sidebar-author">
              <Feather
                size={15}
                strokeWidth={1.5}
              />

              <span>{book.author}</span>
            </div>

            <span className="reader-sidebar-year">
              {toUrduNumber(book.year)}
            </span>
          </div>
        </div>

        {/* Reading progress */}

        <div className="reader-sidebar-progress">
          <div className="reader-progress-label">
            <span>مطالعے کی پیش رفت</span>

            <span>
              {toUrduNumber(safeProgress)}٪
            </span>
          </div>

          <div
            className="reader-progress-track"
            role="progressbar"
            aria-label="مطالعے کی پیش رفت"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={safeProgress}
          >
            <div
              className="reader-progress-fill"
              style={{
                width: `${safeProgress}%`,
              }}
            />
          </div>

          <div className="reader-sidebar-progress-info">
            <BookOpen
              size={15}
              strokeWidth={1.5}
            />

            <span>
              باب{" "}
              {toUrduNumber(
                Math.max(0, currentChapterIndex + 1)
              )}
              {" از "}
              {toUrduNumber(book.chapters.length)}
            </span>
          </div>
        </div>

        {/* Decorative divider */}

        <div
          className="reader-sidebar-divider"
          aria-hidden="true"
        >
          <span />
          <span>◆</span>
          <span />
        </div>

        {/* Chapter navigation */}

        <nav
          className="reader-sidebar-navigation"
          aria-label="کتاب کے ابواب"
          data-lenis-prevent=""
        >
          <div className="reader-sidebar-list-heading">
            <span>تمام ابواب</span>

            <span>
              {toUrduNumber(
                String(book.chapters.length).padStart(
                  2,
                  "0"
                )
              )}
            </span>
          </div>

          <ol className="reader-sidebar-list">
            {book.chapters.map((chapter, index) => {
              const isActive =
                String(chapter.id) ===
                String(currentChapterId);

              return (
                <li
                  key={chapter.id}
                  className="reader-sidebar-item"
                >
                  <button
                    ref={
                      isActive
                        ? activeChapterRef
                        : null
                    }
                    type="button"
                    className={`reader-sidebar-chapter ${
                      isActive ? "is-active" : ""
                    }`}
                    onClick={() =>
                      handleChapterSelect(chapter.id)
                    }
                    aria-current={
                      isActive ? "location" : undefined
                    }
                  >
                    <span className="reader-sidebar-number">
                      {toUrduNumber(
                        String(index + 1).padStart(
                          2,
                          "0"
                        )
                      )}
                    </span>

                    <span className="reader-sidebar-chapter-info">
                      <span className="reader-sidebar-chapter-title">
                        {chapter.title}
                      </span>

                      {isActive && (
                        <span className="reader-active-label">
                          زیرِ مطالعہ
                        </span>
                      )}
                    </span>

                    <span
                      className="reader-sidebar-chapter-icon"
                      aria-hidden="true"
                    >
                      {isActive ? (
                        <Check
                          size={18}
                          strokeWidth={1.7}
                        />
                      ) : (
                        <ChevronLeft
                          size={18}
                          strokeWidth={1.5}
                        />
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Sidebar footer */}

        <div className="reader-sidebar-footer">
          <Link
            href={`/books/${book.id}`}
            className="reader-sidebar-details-link"
            onClick={onClose}
          >
            <BookOpen
              size={18}
              strokeWidth={1.5}
            />

            <span>کتاب کی تفصیلات</span>

            <ArrowUpLeft
              size={17}
              strokeWidth={1.5}
            />
          </Link>

          <Link
            href="/library"
            className="reader-sidebar-library-link"
            onClick={onClose}
          >
            کتب خانے میں واپس جائیں
          </Link>
        </div>
      </div>
    </dialog>
  );
}