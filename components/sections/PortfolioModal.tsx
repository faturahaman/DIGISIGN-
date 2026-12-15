"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Layers, Briefcase } from "lucide-react";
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
          close: "Tutup",
          closeLabel: "Tutup detail proyek",
          projectStory: "Tentang Proyek",
          projectFocus: "Fokus & Keahlian",
          caseStudy: "Studi Kasus",
          deliverableNote: "Dirancang khusus dengan fokus pada pengalaman pengguna & performa.",
        }
      : {
          startProject: "Start Similar Project",
          close: "Close",
          closeLabel: "Close project details",
          projectStory: "About the Project",
          projectFocus: "Focus & Capabilities",
          caseStudy: "Case Study",
          deliverableNote: "Tailored for intuitive user experience and measurable digital impact.",
        };

  // Lock body scroll & support Escape key when modal is open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleStartProject = () => {
    onClose();
    requestAnimationFrame(() => {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        const topOffset = 80;
        const elementPosition = contactEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - topOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && item && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
        >
          {/* Blurred Backdrop (GPU-composited opacity fade only for smooth 60fps) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171A22]/55 backdrop-blur-md will-change-[opacity]"
            aria-hidden="true"
          />

          {/* Modal Card (Bottom sheet on mobile, centered modern dialog on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-4xl max-h-[92dvh] sm:max-h-[88vh] flex flex-col bg-[var(--surface)] rounded-t-3xl sm:rounded-3xl shadow-[0_24px_64px_-12px_rgba(23,26,34,0.28)] border border-[var(--border-strong)]/80 overflow-hidden will-change-transform"
          >
            {/* Mobile Drag Indicator Pill */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-[var(--surface-2)] shrink-0">
              <span className="w-10 h-1 rounded-full bg-slate-300" />
            </div>

            {/* Sticky Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="absolute right-3.5 top-3.5 sm:right-5 sm:top-5 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-[var(--surface)] text-[var(--text-primary)] hover:text-[#F47721] border border-[var(--border-strong)] shadow-md flex items-center justify-center transition-all active:scale-95"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Scrollable Body */}
            <div className="overflow-y-auto overscroll-contain flex-1">
              {/* Top Showcase Preview Stage */}
              <div className="relative bg-gradient-to-b from-[#FFFAF6] to-[#F3F5F8] p-3 sm:p-5 border-b border-[var(--border-strong)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[var(--surface-5)] border border-[var(--border-strong)] shadow-sm">
                  <Image
                    src={item.image}
                    alt={lang === "id" ? item.titleId : item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 860px"
                    priority
                  />

                  {/* Subtle bottom vignette for badge legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />

                  {/* Floating Category Pill */}
                  <div className="absolute left-3 bottom-3 sm:left-4 sm:bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 shadow-sm border border-[var(--border-strong)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                    <span className="text-[11px] sm:text-xs font-bold text-[var(--text-primary)] tracking-wide uppercase">
                      {lang === "id" ? item.categoryId : item.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-5 sm:p-8">
                {/* Title & Lead Description */}
                <div className="mb-6 sm:mb-7">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#F47721] mb-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{copy.caseStudy}</span>
                  </div>

                  <h2
                    id="portfolio-modal-title"
                    className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-tight mb-3"
                  >
                    {lang === "id" ? item.titleId : item.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[var(--text-muted-2)] leading-relaxed max-w-3xl">
                    {lang === "id" ? item.descriptionId : item.description}
                  </p>
                </div>

                {/* Structured Responsive Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 mb-7">
                  {/* Left: Project Story / Details */}
                  {item.details && (
                    <div className="md:col-span-7 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 sm:p-5">
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="w-1 h-4 rounded-full bg-[#F47721]" />
                        <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                          {copy.projectStory}
                        </h3>
                      </div>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {lang === "id" ? item.detailsId : item.details}
                      </p>
                    </div>
                  )}

                  {/* Right: Focus & Tags Card */}
                  <div
                    className={`${
                      item.details ? "md:col-span-5" : "md:col-span-12"
                    } rounded-2xl border border-[var(--border-soft)]/80 bg-[var(--surface-2)] p-4 sm:p-5 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Layers className="w-4 h-4 text-[#F47721]" />
                        <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
                          {copy.projectFocus}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {(lang === "id" ? item.tagsId : item.tags).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-2xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-[11px] text-[var(--text-muted)] mt-4 pt-3 border-t border-[var(--border-soft)]/60 leading-relaxed">
                      {copy.deliverableNote}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Footer (Ergonomic on Mobile & Clean on Desktop) */}
                <div className="pt-5 border-t border-[var(--border-strong)] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="sm:hidden w-full py-3 px-5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {copy.close}
                  </button>

                  <p className="hidden sm:block text-xs text-[var(--text-muted)]">
                    Arvion Creative · Digital Product &amp; Brand Studio
                  </p>

                  <button
                    type="button"
                    onClick={handleStartProject}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47721] hover:bg-[#e06512] px-6 py-3 sm:py-3 text-sm sm:text-base font-bold text-white shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                  >
                    <span>{copy.startProject}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
