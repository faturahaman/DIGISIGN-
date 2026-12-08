"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PortfolioGallery } from "./PortfolioGallery";

export function PortfolioSection() {
  const { lang } = useLanguage();
  const copy =
    lang === "id"
      ? {
          title: "Proyek Unggulan",
          description: "Pilihan pengalaman digital yang dibuat dengan tujuan dan perhatian pada detail.",
          contact: "Punya ide proyek?",
        }
      : {
          title: "Featured Projects",
          description: "A selection of digital experiences crafted with purpose and attention to detail.",
          contact: "Have a project in mind?",
        };
  const handleScrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-24 bg-white border-t border-[#ECEEF1]">
      <div className="container-arvion">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171A22] tracking-tight">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[#707581] mt-3 max-w-xl">
              {copy.description}
            </p>
          </div>

          <button
            onClick={handleScrollToContact}
            className="mt-4 md:mt-0 text-sm font-bold text-[#F47721] hover:text-[#e06512] inline-flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            <span>{copy.contact}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Portfolio Gallery */}
        <PortfolioGallery />
      </div>
    </section>
  );
}
