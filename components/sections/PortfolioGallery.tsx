"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_ITEMS, PortfolioItem } from "@/data/portfolioData";
import { PortfolioModal } from "./PortfolioModal";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function PortfolioGallery() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { lang } = useLanguage();

  const copy =
    lang === "id"
      ? {
          viewProject: "Lihat Studi Kasus",
        }
      : {
          viewProject: "View Case Study",
        };

  const handleOpenModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Modern Editorial Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {PORTFOLIO_ITEMS.map((item, index) => {
          const title = lang === "id" ? item.titleId : item.title;
          const category = lang === "id" ? item.categoryId : item.category;
          const description = lang === "id" ? item.descriptionId : item.description;
          const tags = lang === "id" ? item.tagsId : item.tags;

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => handleOpenModal(item)}
              className="group cursor-pointer rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47721]/40 hover:shadow-[0_20px_44px_-16px_rgba(23,26,34,0.12)]"
            >
              {/* Preview Stage */}
              <div className="p-3 sm:p-4 bg-gradient-to-b from-[#FFFAF6] to-[#F5F7FA] border-b border-[var(--border-strong)]">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[var(--surface-5)] border border-[var(--border-strong)]/80">
                  <Image
                    src={item.image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  {/* Subtle hover tint */}
                  <div className="pointer-events-none absolute inset-0 bg-[#171A22]/0 group-hover:bg-[#171A22]/15 transition-colors duration-300" />

                  {/* Top Row: Category Badge + Action Icon */}
                  <div className="absolute inset-x-3 top-3 sm:inset-x-4 sm:top-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-[var(--text-primary)] border border-[var(--border-strong)] shadow-xs">
                      <span className="text-[#F47721]">0{index + 1}</span>
                      <span className="text-slate-300">·</span>
                      <span className="truncate max-w-[180px] sm:max-w-none">{category}</span>
                    </span>

                    <span className="w-9 h-9 rounded-full bg-white/95 text-[var(--text-primary)] group-hover:bg-[#F47721] group-hover:text-white border border-[var(--border-strong)] group-hover:border-[#F47721] shadow-xs flex items-center justify-center transition-all duration-300 shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] tracking-tight mb-2 group-hover:text-[#F47721] transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed line-clamp-2 mb-5">
                    {description}
                  </p>
                </div>

                {/* Footer Row: Tags + View Link */}
                <div className="pt-4 border-t border-[var(--border-strong)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-[var(--surface-4)] text-[11px] font-semibold text-[var(--text-muted-2)] border border-[var(--border-strong)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs font-bold text-[#F47721] inline-flex items-center gap-1 shrink-0">
                    <span>{copy.viewProject}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Modal */}
      <PortfolioModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
