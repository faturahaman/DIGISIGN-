"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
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
          title: "Galeri Portofolio",
          description: "Koleksi proyek digital yang telah kami kerjakan dengan detail dan inovasi.",
          viewProject: "Lihat Detail",
        }
      : {
          title: "Portfolio Gallery",
          description: "A collection of digital projects crafted with precision and innovation.",
          viewProject: "View Details",
        };

  const handleOpenModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedItem(null), 300);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 25,
        stiffness: 100,
        delay: index * 0.1,
      },
    }),
  };

  return (
    <>
      <div className="py-8 sm:py-12">
        {/* Gallery Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-14"
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171A22] mb-2">
            {copy.title}
          </h3>
          <p className="text-sm sm:text-base text-[#707581] max-w-2xl">
            {copy.description}
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {PORTFOLIO_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="group cursor-pointer"
              onClick={() => handleOpenModal(item)}
            >
              {/* Image Container */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#F0F2F5] mb-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Overlay Hover Effect */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2"
                    >
                      <span className="text-sm font-semibold text-[#171A22]">
                        {copy.viewProject}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#F47721]" />
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
               <div className="inline-block mb-2">
                   <span className="text-xs font-semibold text-[#F47721] uppercase tracking-wide">
                     {lang === "id" ? item.categoryId : item.category}
                   </span>
                 </div>
                 <h4 className="text-lg sm:text-xl font-bold text-[#171A22] mb-2 group-hover:text-[#F47721] transition-colors">
                   {lang === "id" ? item.titleId : item.title}
                 </h4>
                 <p className="text-sm text-[#707581] mb-3 leading-relaxed">
                   {lang === "id" ? item.descriptionId : item.description}
                 </p>
                 <div className="flex flex-wrap gap-2">
                   {(lang === "id" ? item.tagsId : item.tags).map((tag) => (
                     <span
                       key={tag}
                       className="px-2.5 py-1 rounded-md bg-[#F7F9FB] text-xs text-[#707581] border border-[#ECEEF1]"
                     >
                       {tag}
                     </span>
                   ))}
                 </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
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
