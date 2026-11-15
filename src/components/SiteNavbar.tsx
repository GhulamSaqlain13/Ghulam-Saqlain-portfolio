"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
];

export function PillButton({
  href,
  children,
  variant = "light",
  className = "",
  compact = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "light" | "green";
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`pill-btn pill-btn--${variant} ${compact ? "pill-btn--compact" : ""} ${className}`}
    >
      <span>{children}</span>
      <span className="pill-btn__icon" aria-hidden="true">
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}

type SiteNavbarProps = {
  /**
   * Visual variant:
   * - "hero" = transparent on hero cards (home, services hero)
   * - "banner" = on page banners (about, work, etc.)
   * - "default" = standard sticky navbar
   */
  variant?: "hero" | "banner" | "default";
};

export default function SiteNavbar({ variant = "default" }: SiteNavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname()?.replace(/\/+$/, "") || "/";
  const menuButton = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Track scroll position for sticky background
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // Check initial state
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Determine if we're on a hero page (home or services)
  const isHeroPage = variant === "hero";
  const isBannerPage = variant === "banner";

  // Compute CSS classes based on state
  const headerClasses = [
    "site-navbar",
    isHeroPage ? "site-navbar--hero" : "",
    isBannerPage ? "site-navbar--banner" : "",
    scrolled ? "site-navbar--scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header ref={navRef} className={headerClasses}>
      <nav aria-label="Main navigation" className="site-navbar__inner">
        <Logo />

        <div className="site-navbar__links">
          <ul className="site-navbar__menu">
            {NAV_LINKS.map((link) => {
              // Check if current path matches or is a child of the link
              const isActive =
                link.to === "/"
                  ? pathname === "/"
                  : pathname === link.to || pathname.startsWith(`${link.to}/`);

              return (
                <li key={link.label}>
                  <Link
                    href={link.to}
                    aria-current={isActive ? "page" : undefined}
                    className="site-navbar__link"
                  >
                    {link.label}
                    {isActive && <span className="site-navbar__indicator" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <PillButton href="/contact" variant="green" compact>
            Get in touch
          </PillButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          ref={menuButton}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="site-navbar__toggle"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        className={`site-navbar__mobile ${open ? "site-navbar__mobile--open" : ""}`}
        aria-hidden={!open}
      >
        <ul className="site-navbar__mobile-menu">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.to === "/"
                ? pathname === "/"
                : pathname === link.to || pathname.startsWith(`${link.to}/`);

            return (
              <li key={link.label}>
                <Link
                  href={link.to}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="site-navbar__mobile-link"
                  tabIndex={open ? 0 : -1}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <PillButton href="/contact" variant="green" className="site-navbar__mobile-cta">
          Get in touch
        </PillButton>
      </div>
    </header>
  );
}
