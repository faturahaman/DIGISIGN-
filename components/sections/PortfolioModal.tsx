"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import Image from "next/image";
import { PortfolioItem } from "@/data/portfolioData";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface PortfolioModalProps {
  item: PortfolioItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PortfolioModal({ item, isOpen, onClose }: PortfolioModalProps) {
  const { lang } = useLanguage();

  const copy =
    lang === "id"
      ? {
          startProject: "Mulai Proyek Serupa",
          close: "Tutup detail proyek",
          projectStory: "Tentang proyek",
          projectFocus: "Fokus proyek",
        }
      : {
          startProject: "Start Similar Project",
          close: "Close project details",
          projectStory: "About the project",
          projectFocus: "Project focus",
        };

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="relative pointer-events-auto w-full max-w-3xl">
              {/* Modal Card */}
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="portfolio-modal-title"
                className="max-h-[88vh] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
              >
                {/* Image Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#F0F2F5]">
                  <motion.div
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full relative"
                  >
                    <Image
                      src={item.image}
                      alt={lang === "id" ? item.titleId : item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 768px"
                      priority
                    />
                  </motion.div>
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    aria-label={copy.close}
                    className="absolute right-3.5 top-3.5 z-10 rounded-full border border-[#ECEEF1] bg-white/95 p-2 shadow-md backdrop-blur transition-colors hover:bg-white"
                  >
                    <X className="h-5 w-5 text-[#171A22]" />
                  </motion.button>
                </div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.25 }}
                  className="px-5 py-6 sm:px-9 sm:py-8"
                >
                  {/* Category Tag */}
                  <div className="mb-4 inline-flex items-center rounded-full bg-[#FFF0E4] px-3 py-1">
                    <span className="text-xs font-semibold text-[#F47721] uppercase tracking-wide">
                      {lang === "id" ? item.categoryId : item.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h2
                    id="portfolio-modal-title"
                    className="mb-3 max-w-3xl text-2xl font-extrabold leading-tight text-[#171A22] sm:text-4xl"
                  >
                    {lang === "id" ? item.titleId : item.title}
                  </h2>

                  {/* Description */}
                  <p className="mb-7 max-w-3xl text-base leading-7 text-[#596170] sm:text-lg sm:leading-8">
                    {lang === "id" ? item.descriptionId : item.description}
                  </p>

                  {/* Details */}
                  {item.details && (
                    <section className="mb-7 border-t border-[#ECEEF1] pt-5">
                      <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-[#171A22]">
                        {copy.projectStory}
                      </h3>
                      <p className="max-w-3xl text-sm leading-7 text-[#707581] sm:text-base sm:leading-8">
                        {lang === "id" ? item.detailsId : item.details}
                      </p>
                    </section>
                  )}

                  {/* Tags */}
                  <div className="mb-7 border-t border-[#ECEEF1] pt-5">
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#171A22]">
                      {copy.projectFocus}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(lang === "id" ? item.tagsId : item.tags).map((tag, idx) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.12 + idx * 0.04, duration: 0.2 }}
                          className="rounded-full border border-[#ECEEF1] bg-[#F7F9FB] px-3 py-1.5 text-xs font-medium text-[#4F5662]"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ x: 2 }}
                    onClick={() => {
                      onClose();
                      const contactEl = document.getElementById("contact");
                      if (contactEl) {
                        const topOffset = 80;
                        const elementPosition = contactEl.getBoundingClientRect().top;
                        const offsetPosition =
                          elementPosition + window.pageYOffset - topOffset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: "smooth",
                        });
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F47721] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#e06512]"
                  >
                    <span>{copy.startProject}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
