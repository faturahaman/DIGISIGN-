"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_BRAND } from "@/data/siteContent";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

function LanguageSwitch({
  lang,
  setLanguage,
  className = "",
}: {
  lang: "id" | "en";
  setLanguage: (lang: "id" | "en") => void;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1 shadow-xs ${className}`}
      aria-label={lang === "id" ? "Pilihan bahasa" : "Language selection"}
    >
      <button
        type="button"
        onClick={() => setLanguage("id")}
        suppressHydrationWarning
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
          lang === "id"
            ? "bg-[var(--surface-3)] text-[#F47721]"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        }`}
        aria-pressed={lang === "id"}
      >
        <span aria-hidden="true">ID</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        suppressHydrationWarning
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
          lang === "en"
            ? "bg-[var(--surface-3)] text-[#F47721]"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        }`}
        aria-pressed={lang === "en"}
      >
        <span aria-hidden="true">EN</span>
      </button>
    </div>
  );
}

export function Navbar() {
  const { lang, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.replace("#", ""));

    const updateActiveSection = () => {
      const headerEl = document.querySelector("header");
      const offset = (headerEl?.offsetHeight ?? 88) + 48;
      const scrollY = window.scrollY;

      if (scrollY < 80) {
        setActiveSection("home");
        return;
      }

      let current = ids[0] ?? "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }

      // If scrolled to the very bottom, highlight Contact
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        current = ids[ids.length - 1] ?? current;
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const id = href.replace("#", "");
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("home");
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      const headerEl = document.querySelector("header");
      const topOffset = headerEl?.offsetHeight ?? 88;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  const navLabels: Record<string, string> = {
    "#home": t.nav.home,
    "#about": lang === "id" ? "Tentang" : "About",
    "#projects": lang === "id" ? "Portofolio" : "Portfolio",
    "#services": t.nav.services,
    "#tools": lang === "id" ? "Teknologi" : "Tech Stack",
    "#process": lang === "id" ? "Proses" : "Process",
    "#contact": t.nav.contact,
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[color-mix(in_srgb,var(--surface)_95%,transparent)] backdrop-blur-md border-b border-[var(--border-strong)] shadow-xs py-2.5 sm:py-3.5"
            : "bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] backdrop-blur-xs py-3.5 sm:py-5 border-b border-transparent"
      }`}
    >
      <div className="container-arvion flex items-center justify-between gap-3">
        {/* Brand Logo on the left corner */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 group transition-opacity hover:opacity-90 shrink-0"
          aria-label="Arvion Creative Home"
        >
          <div className="relative h-10 sm:h-14 w-auto flex items-center">
            <Image
              src={SITE_BRAND.logoUrl}
              alt="Arvion Creative"
              width={210}
              height={52}
              priority
              className="h-10 sm:h-14 w-auto object-contain"
            />
          </div>
        </a>

        {/* Center Navigation Links (Clean plain text as shown in reference photo 1) */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? "text-[#F47721] font-bold"
                    : "text-[var(--text-primary)] hover:text-[#F47721]"
                }`}
              >
                {navLabels[item.href] ?? item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button (Orange rounded-xl as in photo 1) */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitch lang={lang} setLanguage={setLanguage} />
          <AnimatedThemeToggler
            className="h-9 w-9 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center transition-colors hover:text-[#F47721]"
            variant="circle"
          />
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex items-center gap-1.5 bg-[#F47721] hover:bg-[#e06512] text-white text-sm font-bold py-2.5 px-5 rounded-xl transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            <span>{lang === "id" ? "Mari Bicara" : "Let's Talk"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Controls: language switch + hamburger grouped on the right */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <LanguageSwitch lang={lang} setLanguage={setLanguage} />
          <AnimatedThemeToggler
            className="h-9 w-9 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] flex items-center justify-center transition-colors hover:text-[#F47721]"
            variant="circle"
          />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            suppressHydrationWarning
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--surface-2)] border border-[var(--border-strong)] transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden border-b border-[var(--border-strong)] bg-[var(--surface)] px-4 py-4 shadow-lg animate-in slide-in-from-top-4 duration-200 max-h-[calc(100dvh-72px)] overflow-y-auto">
          <nav className="flex flex-col space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3.5 py-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? "text-[#F47721] bg-[var(--surface-3)] font-bold"
                      : "text-[var(--text-primary)] hover:bg-[var(--surface-2)]"
                  }`}
                >
                  <span>{navLabels[item.href] ?? item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                  )}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[var(--border-strong)]">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="w-full justify-center inline-flex items-center gap-1.5 bg-[#F47721] text-white text-sm font-bold py-3 px-5 rounded-xl"
              >
                <span>{lang === "id" ? "Mari Bicara" : "Let's Talk"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
