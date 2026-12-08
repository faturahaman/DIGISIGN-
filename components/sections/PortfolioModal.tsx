"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import Image from "next/image";
import { PortfolioItem } from "@/data/portfolioData";

interface PortfolioModalProps {
  item: PortfolioItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PortfolioModal({ item, isOpen, onClose }: PortfolioModalProps) {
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
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none top-20"
          >
            <div className="relative pointer-events-auto">
              {/* Close Button - outside card, top right */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="absolute -top-12 right-0 z-10 p-2 bg-white hover:bg-gray-100 rounded-full transition-colors shadow-lg border border-[#ECEEF1]"
              >
                <X className="w-5 h-5 text-[#171A22]" />
              </motion.button>

              {/* Modal Card */}
              <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden max-h-[calc(90vh-80px)] overflow-y-auto">

              {/* Image Container */}
              <div className="relative w-full aspect-video overflow-hidden bg-gradient-to-br from-[#F0F2F5] to-[#E8EAED]">
                <motion.div
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="p-6 sm:p-8"
              >
                {/* Category Tag */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF0E4] mb-4">
                  <span className="text-xs font-semibold text-[#F47721] uppercase tracking-wide">
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#171A22] mb-3">
                  {item.title}
                </h2>

                {/* Description */}
                <p className="text-sm sm:text-base text-[#707581] mb-6 leading-relaxed">
                  {item.description}
                </p>

                {/* Details */}
                {item.details && (
                  <p className="text-sm text-[#707581] mb-6 p-4 rounded-lg bg-[#F7F9FB] border border-[#ECEEF1]">
                    {item.details}
                  </p>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="px-3 py-1.5 rounded-lg bg-[#F0F2F5] text-xs font-medium text-[#171A22] border border-[#ECEEF1]"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ x: 4 }}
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F47721] text-white font-semibold hover:bg-[#e06512] transition-colors"
                >
                  <span>Start Similar Project</span>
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
