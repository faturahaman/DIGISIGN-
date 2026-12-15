"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SkipForward } from "lucide-react";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timeoutId = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 5200);

    return () => {
      window.clearTimeout(timeoutId);
      document.body.style.overflow = "";
    };
  }, []);

  const closeSplash = () => {
    setVisible(false);
    document.body.style.overflow = "";
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Arvion Creative opening animation"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] overflow-hidden bg-[#fafafc]"
        >
          <motion.div
            initial={{ x: 220, y: -180, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-0 h-[31%] w-[36%]"
          >
            <svg viewBox="0 0 520 280" className="h-full w-full" aria-hidden="true">
              <path d="M128 280C230 170 355 95 520 38V0H380C280 62 210 168 128 280Z" fill="#F47721" />
              <path d="M220 280C330 150 420 73 520 38V168C410 192 308 246 220 280Z" fill="#FFF" opacity=".75" />
            </svg>
          </motion.div>

          <motion.svg
            viewBox="0 0 520 260"
            initial={{ x: -220, y: 160, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-0 left-0 h-[30%] w-[48%]"
            aria-hidden="true"
          >
            <path d="M0 18C150 4 300 88 520 260H0V18Z" fill="#F47721" />
            <path d="M0 72C170 52 330 125 520 260H0V72Z" fill="#171A22" />
          </motion.svg>

          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="absolute left-6 top-8 flex items-center gap-3 sm:left-12 sm:top-12"
          >
            <span className="h-7 w-1.5 bg-[#F47721]" />
            <span className="text-[10px] font-bold tracking-[0.42em] text-[#171A22] sm:text-sm">
              DIGITAL AGENCY
            </span>
          </motion.div>

          <div
            className="absolute grid gap-2 opacity-70"
            style={{
              left: "clamp(28px, 7vw, 88px)",
              top: "19%",
              gridTemplateColumns: "repeat(5, 5px)",
            }}
            aria-hidden="true"
          >
            {Array.from({ length: 20 }).map((_, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.7 + index * 0.025 }}
                className="h-1 w-1 rounded-full bg-[#B3B7C0]"
              />
            ))}
          </div>

          <div className="absolute inset-0 flex items-center justify-center px-5 sm:px-8">
            <div className="w-full max-w-[940px] -translate-y-[2%]">
              <motion.div
                initial={{ y: 12 }}
                animate={{ y: [12, 0, 6, 0] }}
                transition={{ duration: 4.3, times: [0, 0.35, 0.75, 1] }}
                className="mx-auto flex w-full max-w-[820px] items-end justify-center gap-2 sm:gap-4"
              >
                <motion.img
                  src="/splash/logo-mark.png"
                  alt="Arvion logo"
                  initial={{ clipPath: "inset(0 100% 0 0)", x: -35, opacity: 0, scale: 0.92 }}
                  animate={{ clipPath: "inset(0 0% 0 0)", x: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="h-[72px] w-auto object-contain sm:h-[120px] lg:h-[150px]"
                />
                <div className="flex flex-col items-start pb-1 sm:pb-2 lg:pb-3">
                  <motion.img
                    src="/splash/logo-word.png"
                    alt="Arvion"
                    initial={{ clipPath: "inset(0 100% 0 0)", x: -55, opacity: 0 }}
                    animate={{ clipPath: "inset(0 0% 0 0)", x: 0, opacity: 1 }}
                    transition={{ duration: 1.05, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
                    className="h-10 w-auto object-contain sm:h-[62px] lg:h-[78px]"
                  />
                  <motion.img
                    src="/splash/logo-creative.png"
                    alt="Creative"
                    initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0, scaleX: 0.88 }}
                    animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.75, delay: 1.65, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-1 h-3 w-auto object-contain origin-left sm:mt-1.5 sm:h-5 lg:h-6"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 2.05 }}
              >
                <div className="mt-7 flex items-center justify-center gap-3 sm:mt-10 sm:gap-8 lg:mt-12">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 2.05 }}
                    className="h-[3px] w-6 origin-right bg-[#F47721] sm:w-16"
                  />
                  <motion.h1
                    initial={{ y: 45, opacity: 0, filter: "blur(8px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.75, delay: 2.15, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center text-[clamp(1.6rem,6.5vw,3.5rem)] font-extrabold leading-tight tracking-tight text-[#171A22]"
                  >
                    Web &amp; Design Agency
                  </motion.h1>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 2.05 }}
                    className="h-[3px] w-6 origin-left bg-[#F47721] sm:w-16"
                  />
                </div>

                <motion.p
                  initial={{ y: 20, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.65, delay: 2.55 }}
                  className="mx-auto mt-3 max-w-[320px] px-2 text-center text-[clamp(0.75rem,2vw,1.25rem)] leading-relaxed text-[#707581] sm:mt-4 sm:max-w-none"
                >
                  Modern websites and strategic design for growing brands.
                </motion.p>
              </motion.div>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            initial={{ x: 180, y: -90, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[11%] right-[-9%] hidden h-[31%] w-[40%] rotate-[-4deg] rounded-[50%] border border-[#dfe3ea] sm:block"
          />

          <button
            type="button"
            onClick={closeSplash}
            suppressHydrationWarning
            className="absolute right-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#ECEEF1] bg-white/80 px-3 py-1.5 text-[11px] font-bold text-[#707581] backdrop-blur-sm transition-colors hover:border-[#F47721] hover:text-[#F47721] sm:right-8 sm:top-8"
          >
            <span>Lewati</span>
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
