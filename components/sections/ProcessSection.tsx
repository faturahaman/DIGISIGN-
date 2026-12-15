"use client";

import { Search, PenTool, Code2, Rocket, CheckCircle2, ArrowUpRight, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ProcessSection() {
  const { lang } = useLanguage();

  const copy =
    lang === "id"
      ? {
          eyebrow: "ALUR KERJA TERSTRUKTUR",
          title: "Bagaimana Kami Mewujudkannya",
          subtitle:
            "Setiap proyek dikerjakan melalui 4 tahapan transparan dan terukur, mulai dari riset mendalam hingga peluncuran siap pakai.",
          outputLabel: "Hasil Tahap",
          ctaTitle: "Siap memulai tahap pertama proyek Anda?",
          ctaDesc: "Diskusikan ide Anda dan dapatkan roadmap pengerjaan yang jelas bersama tim kami.",
          ctaButton: "Mulai Konsultasi",
          highlights: [
            "Update progres berkala setiap minggu",
            "Revisi terstruktur di setiap fase",
            "Dokumentasi & serah terima lengkap",
          ],
          steps: [
            {
              icon: Search,
              number: "01",
              duration: "Fase Riset",
              title: "Temukan",
              description:
                "Kami menggali tujuan bisnis, karakter audiens, dan tantangan utama agar solusi yang dibangun benar-benar tepat sasaran.",
              points: [
                "Diskusi kebutuhan & target bisnis",
                "Analisis audiens & kompetitor",
                "Penyusunan struktur & scope proyek",
              ],
              deliverable: "Project Brief & Roadmap",
            },
            {
              icon: PenTool,
              number: "02",
              duration: "Fase Desain",
              title: "Rancang",
              description:
                "Menerjemahkan strategi ke dalam alur pengguna, wireframe, dan antarmuka visual yang modern serta mudah dipahami.",
              points: [
                "User flow & wireframe interaktif",
                "Eksplorasi visual & design system",
                "Prototipe & sesi review bersama",
              ],
              deliverable: "UI/UX Prototype & Style Guide",
            },
            {
              icon: Code2,
              number: "03",
              duration: "Fase Produksi",
              title: "Bangun",
              description:
                "Mengubah desain menjadi produk digital yang cepat, responsif di semua ukuran layar, dan dibangun dengan kode yang bersih.",
              points: [
                "Pengembangan frontend & backend",
                "Optimasi responsivitas multi-perangkat",
                "Integrasi fitur & sistem pendukung",
              ],
              deliverable: "Staging Build & Integrasi",
            },
            {
              icon: Rocket,
              number: "04",
              duration: "Fase Rilis",
              title: "Serahkan",
              description:
                "Pengujian menyeluruh pada performa, aksesibilitas, dan detail visual sebelum peluncuran resmi ke publik.",
              points: [
                "Quality assurance & uji kecepatan",
                "Optimasi SEO & keamanan dasar",
                "Peluncuran & panduan penggunaan",
              ],
              deliverable: "Produk Live & Dokumentasi",
            },
          ],
        }
      : {
          eyebrow: "STRUCTURED WORKFLOW",
          title: "How We Make It Happen",
          subtitle:
            "Every project follows 4 transparent, measurable stages, from deep discovery and visual craft to final launch.",
          outputLabel: "Phase Output",
          ctaTitle: "Ready to kick off the first step?",
          ctaDesc: "Share your vision and get a clear execution roadmap with our team.",
          ctaButton: "Start Consultation",
          highlights: [
            "Weekly transparent progress updates",
            "Structured feedback at every milestone",
            "Full documentation & clean handover",
          ],
          steps: [
            {
              icon: Search,
              number: "01",
              duration: "Research Phase",
              title: "Discover",
              description:
                "We dive into your business goals, target audience, and core challenges to ensure the solution hits the mark.",
              points: [
                "Discovery call & goal alignment",
                "Audience & competitor research",
                "Information architecture & scope",
              ],
              deliverable: "Project Brief & Roadmap",
            },
            {
              icon: PenTool,
              number: "02",
              duration: "Design Phase",
              title: "Design",
              description:
                "Translating strategy into clear user flows, wireframes, and polished interfaces tailored to your brand identity.",
              points: [
                "User flows & wireframing",
                "High-fidelity UI & design system",
                "Interactive prototype & review",
              ],
              deliverable: "UI/UX Prototype & Style Guide",
            },
            {
              icon: Code2,
              number: "03",
              duration: "Build Phase",
              title: "Develop",
              description:
                "Bringing the design to life with clean, maintainable code engineered for speed and seamless responsiveness.",
              points: [
                "Frontend & backend engineering",
                "Cross-device responsive polish",
                "API, CMS & feature integration",
              ],
              deliverable: "Staging Build & Integration",
            },
            {
              icon: Rocket,
              number: "04",
              duration: "Launch Phase",
              title: "Deliver",
              description:
                "Thorough testing across performance, accessibility, and visual details before a smooth production launch.",
              points: [
                "QA testing & speed optimization",
                "Technical SEO & security checks",
                "Production launch & handover",
              ],
              deliverable: "Live Product & Documentation",
            },
          ],
        };

  const handleScrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const headerEl = document.querySelector("header");
      const topOffset = headerEl?.offsetHeight ?? 88;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="process" className="py-16 sm:py-24 bg-[var(--surface-2)] border-t border-[var(--border-strong)]">
      <div className="container-arvion">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <span className="block text-xs font-bold tracking-widest text-[#F47721] uppercase mb-3">
            {copy.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mb-3">
            {copy.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* 4-Step Cards with Timeline Connector */}
        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-[#FFE2CC] via-[#F47721]/40 to-[#FFE2CC] z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {copy.steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#F47721]/40 hover:shadow-[0_18px_40px_-15px_rgba(23,26,34,0.1)]"
                >
                  <div>
                    {/* Top Row: Icon + Step Number & Phase Pill */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[var(--surface-3)] border border-[var(--border-soft)] text-[#F47721] flex items-center justify-center shrink-0 group-hover:bg-[#F47721] group-hover:text-white group-hover:border-[#F47721] transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-4)] border border-[var(--border-strong)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted-2)]">
                          <Clock className="w-3 h-3 text-[#F47721]" />
                          {step.duration}
                        </span>
                        <span className="text-sm font-extrabold text-[#F47721]">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-extrabold text-[var(--text-primary)] mb-2 group-hover:text-[#F47721] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-5">
                      {step.description}
                    </p>

                    {/* Key Activities List */}
                    <ul className="space-y-2 mb-6">
                      {step.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-[var(--text-muted-3)] leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F47721] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Deliverable Tag */}
                  <div className="pt-4 border-t border-[var(--border-strong)]">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      {copy.outputLabel}
                    </span>
                    <span className="inline-block text-xs font-bold text-[var(--text-primary)]">
                      {step.deliverable}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Collaboration Summary Bar */}
        <div className="mt-8 sm:mt-10 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">
                {copy.ctaTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                {copy.ctaDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              {copy.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted-3)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F47721]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleScrollToContact}
            suppressHydrationWarning
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47721] hover:bg-[#e06512] text-white font-bold text-sm px-6 py-3 shadow-sm hover:shadow-md transition-all shrink-0"
          >
            <span>{copy.ctaButton}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
