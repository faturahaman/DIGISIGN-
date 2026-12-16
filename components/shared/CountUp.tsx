"use client";

import { animate, cubicBezier, useInView } from "framer-motion";
import { memo, useEffect, useRef } from "react";

type CountUpProps = {
  from?: number;
  to: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  minDigits?: number;
  className?: string;
  startWhen?: boolean;
};

const easeOut = cubicBezier(0.33, 1, 0.68, 1);

function CountUp({
  from = 0,
  to,
  duration = 2,
  delay = 0,
  suffix = "",
  minDigits = 1,
  className = "",
  startWhen = true,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    const element = ref.current;
    if (!isInView || !startWhen || !element) return;

    const format = (value: number) =>
      `${Math.floor(value).toString().padStart(minDigits, "0")}${suffix}`;
    const finalText = format(to);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.textContent = finalText;
      return;
    }

    let currentText = format(from);
    element.textContent = currentText;
    const renderValue = (value: number) => {
      const nextText = format(value);
      if (nextText === currentText) return;
      currentText = nextText;
      element.textContent = nextText;
    };

    const controls = animate(from, to, {
      duration,
      delay,
      ease: easeOut,
      onUpdate: renderValue,
      onComplete: () => {
        renderValue(to);
      },
    });

    return () => controls.stop();
  }, [delay, duration, from, isInView, minDigits, startWhen, suffix, to]);

  const initialText = `${Math.floor(from).toString().padStart(minDigits, "0")}${suffix}`;
  const accessibleText = `${Math.floor(to).toString().padStart(minDigits, "0")}${suffix}`;

  return (
    <span
      ref={ref}
      className={className}
      aria-label={accessibleText}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {initialText}
    </span>
  );
}

export default memo(CountUp);
