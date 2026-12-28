"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  List,
  Settings2,
  Maximize,
  Minimize,
  Minus,
  Plus,
  Sun,
  Moon,
  BookOpen,
  RotateCcw,
  X,
  Check,
  Columns2,
  AlignJustify,
} from "lucide-react";

import {
  READER_THEMES,
  MIN_FONT_SIZE,
  MAX_FONT_SIZE,
  FONT_SIZE_STEP,
  DEFAULT_READER_SETTINGS,
  toUrduNumber,
} from "@/lib/readerStorage";

const themeIcons = {
  light: Sun,
  sepia: BookOpen,
  dark: Moon,
};

const readingWidths = [
  {
    id: "narrow",
    label: "محدود",
  },
  {
    id: "medium",
    label: "درمیانی",
  },
  {
    id: "wide",
    label: "کشادہ",
  },
];

const lineHeights = [
  {
    value: 2.2,
    label: "کم",
  },
  {
    value: 2.8,
    label: "درمیانہ",
  },
  {
    value: 3.4,
    label: "زیادہ",
  },
];

export default function ReaderToolbar({
  book,
  settings,
  onSettingsChange,
  onToggleChapters,
  chaptersOpen,
  isFullscreen,
  onToggleFullscreen,
}) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  const settingsRef = useRef(null);
  const settingsButtonRef = useRef(null);

  // Close settings on outside click or Escape

  useEffect(() => {
    if (!settingsOpen) {
      return;
    }

    function handleOutsideClick(event) {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(event.target)
      ) {
        setSettingsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setSettingsOpen(false);
        settingsButtonRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [settingsOpen]);

  // Update individual settings

  function updateSettings(changes) {
    onSettingsChange({
      ...settings,
      ...changes,
    });
  }

  // Increase font size

  function increaseFontSize() {
    updateSettings({
      fontSize: Math.min(
        settings.fontSize + FONT_SIZE_STEP,
        MAX_FONT_SIZE
      ),
    });
  }

  // Decrease font size

  function decreaseFontSize() {
    updateSettings({
      fontSize: Math.max(
        settings.fontSize - FONT_SIZE_STEP,
        MIN_FONT_SIZE
      ),
    });
  }

  // Reset preferences

  function resetSettings() {
    onSettingsChange({
      ...DEFAULT_READER_SETTINGS,
    });
  }

  function closeSettings() {
    setSettingsOpen(false);
    settingsButtonRef.current?.focus();
  }

  return (
    <header
      className="reader-toolbar"
      dir="rtl"
    >
      <div className="reader-toolbar-inner">
        {/* Right side — Navigation */}

        <div className="reader-toolbar-navigation">
          <Link
            href={`/books/${book.id}`}
            className="reader-icon-button reader-back-button"
            aria-label="کتاب کی تفصیلات پر واپس جائیں"
            title="واپس جائیں"
          >
            <ArrowRight
              size={22}
              strokeWidth={1.6}
            />
          </Link>

          <span
            className="reader-toolbar-divider"
            aria-hidden="true"
          />

          <button
            type="button"
            className={`reader-icon-button ${
              chaptersOpen ? "is-active" : ""
            }`}
            onClick={() => {
              setSettingsOpen(false);
              onToggleChapters();
            }}
            aria-label="فہرستِ مضامین"
            aria-expanded={chaptersOpen}
            aria-controls="reader-chapters-panel"
            title="فہرستِ مضامین"
          >
            <List size={22} strokeWidth={1.6} />
          </button>
        </div>

        {/* Center — Book information */}

        <div className="reader-toolbar-book">
          <span className="reader-toolbar-title">
            {book.title}
          </span>

          <span className="reader-toolbar-author">
            {book.author}
          </span>
        </div>

        {/* Left side — Reader controls */}

        <div className="reader-toolbar-controls">
          <div
            className="reader-settings-wrapper"
            ref={settingsRef}
          >
            <button
              ref={settingsButtonRef}
              type="button"
              className={`reader-icon-button ${
                settingsOpen ? "is-active" : ""
              }`}
              onClick={() => {
                if (chaptersOpen) {
                  onToggleChapters();
                }

                setSettingsOpen((previous) => !previous);
              }}
              aria-label="مطالعے کی ترتیبات"
              aria-expanded={settingsOpen}
              aria-controls="reader-settings-panel"
              title="مطالعے کی ترتیبات"
            >
              <Settings2
                size={22}
                strokeWidth={1.6}
              />
            </button>

            {/* Settings dropdown */}

            {settingsOpen && (
              <section
                id="reader-settings-panel"
                className="reader-settings-panel"
                aria-label="مطالعے کی ترتیبات"
                data-lenis-prevent=""
              >
                <div className="reader-settings-header">
                  <h2>مطالعے کی ترتیبات</h2>

                  <button
                    type="button"
                    className="reader-settings-close"
                    onClick={closeSettings}
                    aria-label="ترتیبات بند کریں"
                  >
                    <X size={19} strokeWidth={1.6} />
                  </button>
                </div>

                {/* Theme selection */}

                <div className="reader-settings-group">
                  <h3>پس منظر کا رنگ</h3>

                  <div className="reader-theme-options">
                    {READER_THEMES.map((theme) => {
                      const Icon = themeIcons[theme.id];

                      const selected =
                        settings.theme === theme.id;

                      return (
                        <button
                          key={theme.id}
                          type="button"
                          className={`reader-theme-option ${
                            selected ? "is-selected" : ""
                          }`}
                          onClick={() =>
                            updateSettings({
                              theme: theme.id,
                            })
                          }
                          aria-pressed={selected}
                        >
                          <span
                            className="reader-theme-preview"
                            style={{
                              backgroundColor:
                                theme.background,
                              color: theme.text,
                            }}
                          >
                            <Icon
                              size={21}
                              strokeWidth={1.5}
                            />

                            {selected && (
                              <span className="reader-theme-check">
                                <Check
                                  size={12}
                                  strokeWidth={2}
                                />
                              </span>
                            )}
                          </span>

                          <span>{theme.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Font size */}

                <div className="reader-settings-group">
                  <h3>حروف کا سائز</h3>

                  <div className="reader-font-controls">
                    <button
                      type="button"
                      onClick={decreaseFontSize}
                      disabled={
                        settings.fontSize <= MIN_FONT_SIZE
                      }
                      aria-label="حروف چھوٹے کریں"
                    >
                      <Minus
                        size={20}
                        strokeWidth={1.7}
                      />
                    </button>

                    <span
                      className="reader-font-value"
                      aria-live="polite"
                    >
                      {toUrduNumber(settings.fontSize)}
                    </span>

                    <button
                      type="button"
                      onClick={increaseFontSize}
                      disabled={
                        settings.fontSize >= MAX_FONT_SIZE
                      }
                      aria-label="حروف بڑے کریں"
                    >
                      <Plus
                        size={20}
                        strokeWidth={1.7}
                      />
                    </button>
                  </div>

                  <input
                    type="range"
                    className="reader-font-slider"
                    min={MIN_FONT_SIZE}
                    max={MAX_FONT_SIZE}
                    step={FONT_SIZE_STEP}
                    value={settings.fontSize}
                    onChange={(event) =>
                      updateSettings({
                        fontSize: Number(
                          event.target.value
                        ),
                      })
                    }
                    aria-label="حروف کا سائز"
                  />
                </div>

                {/* Line spacing */}

                <div className="reader-settings-group">
                  <h3>
                    <AlignJustify
                      size={17}
                      strokeWidth={1.5}
                    />

                    <span>سطروں کا فاصلہ</span>
                  </h3>

                  <div className="reader-option-group">
                    {lineHeights.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        className={
                          settings.lineHeight ===
                          option.value
                            ? "is-selected"
                            : ""
                        }
                        onClick={() =>
                          updateSettings({
                            lineHeight: option.value,
                          })
                        }
                        aria-pressed={
                          settings.lineHeight ===
                          option.value
                        }
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reading width */}

                <div className="reader-settings-group">
                  <h3>
                    <Columns2
                      size={17}
                      strokeWidth={1.5}
                    />

                    <span>صفحے کی چوڑائی</span>
                  </h3>

                  <div className="reader-option-group">
                    {readingWidths.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        className={
                          settings.readingWidth ===
                          option.id
                            ? "is-selected"
                            : ""
                        }
                        onClick={() =>
                          updateSettings({
                            readingWidth: option.id,
                          })
                        }
                        aria-pressed={
                          settings.readingWidth ===
                          option.id
                        }
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reset settings */}

                <div className="reader-settings-footer">
                  <button
                    type="button"
                    className="reader-reset-button"
                    onClick={resetSettings}
                  >
                    <RotateCcw
                      size={17}
                      strokeWidth={1.6}
                    />

                    <span>
                      اصل ترتیبات بحال کریں
                    </span>
                  </button>
                </div>
              </section>
            )}
          </div>

          <span
            className="reader-toolbar-divider"
            aria-hidden="true"
          />

          {/* Fullscreen button */}

          <button
            type="button"
            className="reader-icon-button reader-fullscreen-button"
            onClick={onToggleFullscreen}
            aria-label={
              isFullscreen
                ? "مکمل اسکرین بند کریں"
                : "مکمل اسکرین"
            }
            title={
              isFullscreen
                ? "مکمل اسکرین بند کریں"
                : "مکمل اسکرین"
            }
          >
            {isFullscreen ? (
              <Minimize
                size={22}
                strokeWidth={1.6}
              />
            ) : (
              <Maximize
                size={22}
                strokeWidth={1.6}
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}