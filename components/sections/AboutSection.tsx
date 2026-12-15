"use client";

import { Target, PenTool, Zap } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function AboutSection() {
  const { lang } = useLanguage();

  const copy =
    lang === "id"
      ? {
          label: "TENTANG ARVION",
          title: "Merancang Pengalaman Digital yang Bermakna",
          description:
            "Arvion Creative adalah studio kreatif digital independen yang bermitra dengan brand ambisius dan bisnis inovatif. Kami menjembatani desain yang matang dengan teknologi digital modern untuk menghadirkan hasil yang nyata dan berkesan.",
          pillarLabel: "Pilar",
          pillars: [
            {
              icon: Target,
              title: "Wawasan Strategis",
              desc: "Setiap keputusan desain dimulai dengan memahami tujuan bisnis, audiens target, dan positioning pasar Anda.",
            },
            {
              icon: PenTool,
              title: "Ketelitian Visual",
              desc: "Perhatian penuh pada tipografi, mikro-interaksi, keseimbangan tata letak, dan konsistensi brand yang meningkatkan kredibilitas.",
            },
            {
              icon: Zap,
              title: "Performa & Dampak",
              desc: "Basis kode modern, ringan, dan aksesibel yang dibangun untuk mengubah pengunjung menjadi pelanggan setia tanpa hambatan.",
            },
          ],
        }
      : {
          label: "ABOUT ARVION",
          title: "Crafting Digital Experiences with Purpose",
          description:
            "Arvion Creative is an independent creative studio partnering with ambitious brands and innovative businesses. We bridge thoughtful design with cutting-edge digital technology to deliver meaningful, memorable results.",
          pillarLabel: "Pillar",
          pillars: [
            {
              icon: Target,
              title: "Strategic Insight",
              desc: "Every design decision starts with understanding your business objectives, target audience, and market positioning.",
            },
            {
              icon: PenTool,
              title: "Pixel-Perfect Craft",
              desc: "Meticulous attention to typography, micro-interactions, layout balance, and brand consistency that elevates credibility.",
            },
            {
              icon: Zap,
              title: "Performance & Impact",
              desc: "Modern, lightweight, and accessible codebases built to convert visitors into loyal customers without lag or friction.",
            },
          ],
        };

  return (
    <section id="about" className="py-16 sm:py-24 bg-[var(--surface-2)] border-t border-[var(--border-strong)]">
      <div className="container-arvion">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: About Summary */}
          <div className="lg:col-span-5">
            <span className="block text-xs font-bold tracking-widest text-[#F47721] uppercase mb-3">
              {copy.label}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.15] mb-4">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {copy.description}
            </p>
          </div>

          {/* Right: Three Pillars Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {copy.pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="arvion-card p-6 flex flex-col justify-between h-full bg-[var(--surface)]"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[var(--surface-3)] text-[#F47721] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[var(--border-strong)] flex items-center justify-between text-xs font-bold text-[#F47721]">
                    <span>{copy.pillarLabel} 0{idx + 1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
