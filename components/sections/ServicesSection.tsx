"use client";

import { PanelsTopLeft, Code2, Smartphone, Palette, Compass } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const SERVICES_DATA = [
  {
    icon: PanelsTopLeft,
    title: "UI/UX Design",
    description: "Intuitive interfaces and meaningful user experiences.",
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Responsive websites built for performance and growth.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Design",
    description: "Beautiful, functional mobile experiences.",
  },
  {
    icon: Palette,
    title: "Branding & Identity",
    description: "Distinctive visual identities that tell your story.",
  },
  {
    icon: Compass,
    title: "Creative Strategy",
    description: "Ideas and direction that move brands forward.",
  },
];

export function ServicesSection() {
  const { lang } = useLanguage();
  const titles =
    lang === "id"
      ? ["Desain UI/UX", "Pengembangan Website", "Desain Aplikasi Mobile", "Branding & Identitas", "Strategi Kreatif"]
      : ["UI/UX Design", "Web Development", "Mobile App Design", "Branding & Identity", "Creative Strategy"];
  const descriptions =
    lang === "id"
      ? [
          "Antarmuka intuitif dan pengalaman pengguna yang bermakna.",
          "Website responsif yang dibangun untuk performa dan pertumbuhan.",
          "Pengalaman aplikasi mobile yang indah dan fungsional.",
          "Identitas visual khas yang menceritakan kisah brand Anda.",
          "Ide dan arahan yang membawa brand Anda melangkah maju.",
        ]
      : [
          "Intuitive interfaces and meaningful user experiences.",
          "Responsive websites built for performance and growth.",
          "Beautiful, functional mobile experiences.",
          "Distinctive visual identities that tell your story.",
          "Ideas and direction that move brands forward.",
        ];
  return (
    <section id="services" className="py-16 sm:py-24 bg-[var(--surface)] border-t border-[var(--border-strong)]">
      <div className="container-arvion">
        {/* Section Header matching Reference Photo 3 */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mb-3">
            {lang === "id" ? "Layanan Kreatif" : "Creative Services"}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl">
            {lang === "id"
              ? "Dari ide awal hingga produk digital yang matang."
              : "From the first spark of an idea to a polished digital product."}
          </p>
        </div>

        {/* 5-Column Horizontal Cards matching Reference Photo 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-[var(--surface)] rounded-2xl border border-[var(--border-strong)] p-5 sm:p-6 flex flex-row items-start gap-4 sm:flex-col sm:gap-0 hover:border-[#F47721]/40 hover:shadow-md transition-all duration-300 group"
              >
                {/* Soft Orange Rounded Square with Orange Icon */}
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[var(--surface-3)] text-[#F47721] flex items-center justify-center shrink-0 mb-0 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[var(--text-primary)] mb-1 sm:mb-2 group-hover:text-[#F47721] transition-colors">
                    {titles[index] ?? service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {descriptions[index] ?? service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
