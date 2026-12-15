"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PortfolioGallery } from "./PortfolioGallery";

export function PortfolioSection() {
  const { lang } = useLanguage();
  const copy =
    lang === "id"
      ? {
          title: "Portofolio Kami",
          description:
            "Koleksi karya digital yang dirancang dengan ketelitian visual, arsitektur yang rapi, dan fokus pada dampak bisnis.",
        }
      : {
          title: "Our Portfolio",
          description:
            "A curated collection of digital work crafted with visual precision, clean architecture, and measurable impact.",
        };

  return (
    <section id="projects" className="py-16 sm:py-24 bg-[var(--surface)] border-t border-[var(--border-strong)]">
      <div className="container-arvion">
        {/* Single Clean Section Header */}
        <div className="mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight">
            {copy.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3 max-w-2xl leading-relaxed">
            {copy.description}
          </p>
        </div>

        {/* Portfolio Gallery */}
        <PortfolioGallery />
      </div>
    </section>
  );
}
