"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  ArrowUpLeft,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import MagneticButton from "@/components/ui/MagneticButton";
import SearchOverlay from "@/components/layout/SearchOverlay";

import "@/styles/search-overlay.css";

gsap.registerPlugin(useGSAP);

const navigationLinks = [
  { title: "ورق", href: "/" },
  { title: "کتب خانہ", href: "/library" },
  { title: "شاعری", href: "/poetry" },
  { title: "مصنفہ کا تعارف", href: "/about" },
  { title: "محفوظ صفحات", href: "/bookmarks" },
];

export default function Navbar() {
  const pathname = usePathname();

  const navbarRef = useRef(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const timelineRef = useRef(null);
  const openSearchAfterClose = useRef(false);

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isDisabled =
    pathname.startsWith("/reader/") ||
    pathname === "/print";

  // Sticky navigation

  useEffect(() => {
    if (isDisabled) return;

    function handleScroll() {
      setIsScrolled(window.scrollY > 40);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isDisabled]);

  // Desktop animation

  useGSAP(
    () => {
      if (isDisabled) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".navbar-item", {
            y: -18,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: navbarRef,
      dependencies: [isDisabled],
      revertOnUpdate: true,
    }
  );

  // Mobile menu animation

  useGSAP(
    () => {
      const menu = menuRef.current;

      if (!menu || isDisabled) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const links = menu.querySelectorAll(
            ".mobile-nav-item"
          );

          const closeIcon = menu.querySelector(
            ".mobile-close-button"
          );

          const timeline = gsap.timeline({
            paused: true,

            onReverseComplete: () => {
              menu.close();
            },
          });

          timeline
            .fromTo(
              menu,
              {
                clipPath: "inset(0% 0% 100% 0%)",
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.65,
                ease: "power4.inOut",
              }
            )

            .fromTo(
              closeIcon,
              {
                rotation: -90,
                opacity: 0,
              },
              {
                rotation: 0,
                opacity: 1,
                duration: 0.4,
                ease: "power3.out",
              },
              0.3
            )

            .fromTo(
              links,
              {
                y: 35,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                stagger: 0.065,
                ease: "power3.out",
              },
              0.3
            );

          timelineRef.current = timeline;

          return () => {
            timelineRef.current = null;
          };
        }
      );

      return () => media.revert();
    },
    {
      dependencies: [isDisabled],
      revertOnUpdate: true,
    }
  );

  // Background scroll protection

  useEffect(() => {
    if (!menuOpen || isDisabled) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen, isDisabled]);

  // Responsive menu handling

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1101px)"
    );

    function handleResize(event) {
      if (event.matches && menuRef.current?.open) {
        timelineRef.current?.pause(0);
        menuRef.current.close();
      }
    }

    desktop.addEventListener("change", handleResize);

    return () => {
      desktop.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  function openMenu() {
    const menu = menuRef.current;

    if (!menu || menu.open) return;

    menu.showModal();

    setMenuOpen(true);

    timelineRef.current?.timeScale(1).restart();
  }

  function closeMenu() {
    const timeline = timelineRef.current;

    if (timeline && timeline.progress() > 0) {
      timeline.timeScale(1.6).reverse();
    } else {
      menuRef.current?.close();
    }
  }

  function handleMenuClose() {
    setMenuOpen(false);

    if (openSearchAfterClose.current) {
      openSearchAfterClose.current = false;

      requestAnimationFrame(() => {
        navbarRef.current
          ?.querySelector(".search-trigger")
          ?.click();
      });

      return;
    }

    menuButtonRef.current?.focus();
  }

  function handleNavigation() {
    timelineRef.current?.pause(0);

    menuRef.current?.close();

    setMenuOpen(false);
  }

  function handleMobileSearch() {
    openSearchAfterClose.current = true;

    closeMenu();
  }

  function handleEscape(event) {
    event.preventDefault();

    closeMenu();
  }

  function isActive(href) {
    if (href === "/library") {
      return (
        pathname === "/library" ||
        pathname.startsWith("/books/")
      );
    }

    return pathname === href;
  }

  if (isDisabled) return null;

  return (
    <>
      <header
        ref={navbarRef}
        className={`waraq-navbar ${
          isScrolled ? "navbar-scrolled" : ""
        }`}
      >
        <div className="navbar-container">

          {/* Brand logo */}

          <Link
            href="/"
            className="navbar-logo navbar-item"
            aria-label="ورق کا مرکزی صفحہ"
          >
            <Image
              src="/icons/waraq-logo.svg"
              alt=""
              width={52}
              height={52}
            />

            <span>ورق</span>
          </Link>

          {/* Desktop navigation */}

          <nav
            className="desktop-navigation"
            aria-label="مرکزی مینو"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`navbar-link navbar-item ${
                  isActive(link.href) ? "active" : ""
                }`}
                aria-current={
                  pathname === link.href
                    ? "page"
                    : undefined
                }
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {/* Navigation actions */}

          <div className="navbar-actions">

            {/* Functional search overlay */}

            <SearchOverlay />

            <span className="navbar-separator" />

            <div className="navbar-contact navbar-item">
              <MagneticButton
                href="/contact"
                className="btn-primary"
                strength={0.2}
              >
                <span>رابطہ</span>

                <ArrowUpLeft
                  size={19}
                  strokeWidth={1.7}
                />
              </MagneticButton>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              className="mobile-menu-button"
              onClick={openMenu}
              aria-label="مینو کھولیں"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <Menu size={30} strokeWidth={1.6} />
            </button>

          </div>
        </div>
      </header>

      {/* Fullscreen mobile navigation */}

      <dialog
        ref={menuRef}
        id="mobile-navigation"
        className="mobile-navigation"
        aria-label="موبائل مینو"
        onClose={handleMenuClose}
        onCancel={handleEscape}
        data-lenis-prevent
      >
        <div className="mobile-menu-header">

          <Link
            href="/"
            className="mobile-logo"
            onClick={handleNavigation}
          >
            ورق
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            className="mobile-close-button"
            aria-label="مینو بند کریں"
          >
            <X size={32} strokeWidth={1.5} />
          </button>

        </div>

        <nav
          className="mobile-navigation-links"
          aria-label="صفحات"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavigation}
              className={`mobile-nav-item ${
                isActive(link.href) ? "active" : ""
              }`}
              aria-current={
                pathname === link.href
                  ? "page"
                  : undefined
              }
            >
              {link.title}
            </Link>
          ))}

          <button
            type="button"
            className="mobile-nav-item"
            onClick={handleMobileSearch}
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
            }}
          >
            تلاش
          </button>

          <Link
            href="/contact"
            className="mobile-nav-item"
            onClick={handleNavigation}
          >
            رابطہ
          </Link>

        </nav>
      </dialog>
    </>
  );
}