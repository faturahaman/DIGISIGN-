"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { HERO_STATS } from "@/data/siteContent";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import RotatingText from "@/components/shared/RotatingText";
import CountUp from "@/components/shared/CountUp";
import { SPLASH_COMPLETE_EVENT } from "@/components/shared/splashEvents";
import "@/components/shared/RotatingText.css";

const Lanyard = dynamic(
  () => import("@/components/shared/Lanyard").then((mod) => mod.Lanyard),
  { ssr: false }
);

const DESKTOP_QUERY = "(min-width: 1024px)";
const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;
const getDesktopServerSnapshot = () => false;

export function HeroSection() {
  const { lang } = useLanguage();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );
  const rightColRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [anchorRatio, setAnchorRatio] = useState(0.73);
  const [splashComplete, setSplashComplete] = useState(false);
  const [lanyardReady, setLanyardReady] = useState(false);

  useEffect(() => {
    if (!isDesktop) return;
    const updateAnchor = () => {
      if (!overlayRef.current || !rightColRef.current) return;
      const overlayRect = overlayRef.current.getBoundingClientRect();
      const rightRect = rightColRef.current.getBoundingClientRect();
      if (overlayRect.width > 0 && rightRect.width > 0) {
        const centerX = rightRect.left + rightRect.width / 2 - overlayRect.left;
        setAnchorRatio(centerX / overlayRect.width);
      }
    };

    updateAnchor();
    const observer = new ResizeObserver(updateAnchor);
    if (overlayRef.current) observer.observe(overlayRef.current);
    if (rightColRef.current) observer.observe(rightColRef.current);
    window.addEventListener("resize", updateAnchor);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateAnchor);
    };
  }, [isDesktop]);

  useEffect(() => {
    let lanyardTimeout: number | undefined;
    const handleSplashComplete = () => {
      setSplashComplete(true);
      lanyardTimeout = window.setTimeout(() => setLanyardReady(true), 800);
    };

    window.addEventListener(SPLASH_COMPLETE_EVENT, handleSplashComplete, { once: true });
    return () => {
      window.removeEventListener(SPLASH_COMPLETE_EVENT, handleSplashComplete);
      if (lanyardTimeout !== undefined) window.clearTimeout(lanyardTimeout);
    };
  }, []);
  const copy =
    lang === "id"
      ? {
          badge: "STUDIO DIGITAL KREATIF",
          subtitle: "KAMI MERANCANG. KAMI MEMBANGUN. KAMI BERKREASI.",
          description:
            "Arvion Creative membantu brand tumbuh melalui pengalaman digital strategis, visual yang kuat, dan solusi kreatif yang dirancang untuk menghasilkan dampak nyata.",
          primary: "Lihat Karya Kami",
          secondary: "Mulai Proyek",
        }
      : {
          badge: "CREATIVE DIGITAL STUDIO",
          subtitle: "WE DESIGN. WE BUILD. WE CREATE.",
          description:
            "Arvion Creative helps brands grow through strategic digital experiences, strong visuals, and creative solutions designed to deliver meaningful results.",
          primary: "Explore Our Work",
          secondary: "Start a Project",
        };
  const stats =
    lang === "id"
      ? ["Tahun Pengalaman", "Proyek Selesai", "Klien Puas"]
      : ["Years Experience", "Projects Completed", "Happy Clients"];

  const rotatingTexts =
    lang === "id"
      ? ["Dampak Nyata", "Hasil Maksimal", "Transformasi Digital"]
      : ["Real Impact", "Maximum Results", "Digital Transformation"];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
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
    <section
      id="home"
      className="relative z-20 pt-28 pb-14 sm:pt-40 sm:pb-24 bg-[var(--surface)]"
    >
      <div className="container-arvion relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Hero Content & CTAs (as in Reference Photo 1) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Small Pill Badge */}
            <div className="mb-5 sm:mb-6 inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 rounded-full bg-[var(--surface-3)] border border-[var(--border-soft)] text-[#F47721] text-[10px] sm:text-xs font-bold tracking-[0.14em] sm:tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#F47721]" />
              <span>{copy.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="w-full min-w-0 text-[clamp(1.4rem,7.5vw,4.25rem)] font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.08] mb-4 sm:mb-5">
              {lang === "id" ? "Ide Jadi" : "Ideas Into"}
              <br />
              <RotatingText
                texts={rotatingTexts}
                effect="slide"
                direction="up"
                rotationInterval={3000}
                staggerDuration={0.03}
                staggerFrom="first"
                splitBy="words"
                loop={true}
                highlight={true}
                highlightColor="#F47721"
                mainClassName="ml-0"
                elementLevelClassName="inline-block"
                auto={splashComplete}
                style={{ color: "#ffffff" }}
              />
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm font-bold tracking-[0.12em] sm:tracking-[0.16em] text-[var(--text-primary)] uppercase mb-4">
              {copy.subtitle}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-xl mb-8 sm:mb-9">
              {copy.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-12">
              <button
                onClick={() => handleScrollTo("projects")}
                suppressHydrationWarning
                className="inline-flex items-center justify-center gap-2 bg-[#F47721] hover:bg-[#e06512] text-white font-bold text-sm sm:text-base py-3 px-6 rounded-xl transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>{copy.primary}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleScrollTo("contact")}
                suppressHydrationWarning
                className="inline-flex items-center justify-center gap-2 bg-[var(--surface)] hover:bg-[var(--surface-2)] border border-[var(--border-strong)] hover:border-[#F47721] text-[var(--text-primary)] hover:text-[#F47721] font-bold text-sm sm:text-base py-3 px-6 rounded-xl transition-all"
              >
                <span>{copy.secondary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Statistics Row */}
            <div className="w-full pt-7 sm:pt-8 border-t border-[var(--border-strong)] grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              {HERO_STATS.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <CountUp
                    from={0}
                    to={Number.parseInt(stat.value, 10)}
                    suffix={stat.value.replace(/^\d+/, "")}
                    minDigits={stat.value.match(/^\d+/)?.[0].length ?? 1}
                    duration={1.6}
                    startWhen={splashComplete}
                    className="text-2xl min-[380px]:text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight"
                  />
                  <span className="text-[11px] sm:text-sm text-[var(--text-muted)] font-medium mt-1 leading-snug">
                    {stats[idx] ?? stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

           {/* Right Column: Spacer (blur effect removed) */}
           <div
            ref={rightColRef}
            className="hidden lg:flex lg:col-span-5 items-center justify-center w-full relative pointer-events-none"
          >
          </div>
        </div>
      </div>

      {/* Full-width Lanyard overlay so dragging across hero text never clips */}
      {isDesktop && lanyardReady && (
        <div
          ref={overlayRef}
          className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 h-[calc(100%+180px)] z-30"
        >
          <Lanyard
            frontImage="/arviontiv2.png"
            imageFit="cover"
            cardColor="#030E22"
            strapColor="#171A22"
            anchor={anchorRatio}
            size={0.39}
            strapLength={0.46}
            elasticity={0.45}
            passthrough
          />
        </div>
      )}
    </section>
  );
}
