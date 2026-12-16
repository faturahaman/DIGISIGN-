"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Mail,
  Phone,
  Globe,
  CalendarCheck,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  CircleDollarSign,
  Code2,
  Lightbulb,
  Layers3,
  Palette,
  Smartphone,
  Sparkles,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import { SITE_BRAND } from "@/data/siteContent";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import GradientWaves from "@/components/effects/GradientWaves";

const gradientWavesStyle = { width: "100%", height: "100%" };

type ProjectOption = {
  value: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

function ProjectTypeSelect({
  options,
  value,
  onChange,
  placeholder,
  hintId,
}: {
  options: ProjectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  hintId: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const [activeIndex, setActiveIndex] = useState(
    selectedIndex >= 0 ? selectedIndex : 0
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();
  const activeOptionId = `${listboxId}-option-${activeIndex}`;
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () =>
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    document
      .getElementById(activeOptionId)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeOptionId, isOpen]);

  const openMenu = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
      } else {
        setActiveIndex((index) => (index + 1) % options.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openMenu(selectedIndex >= 0 ? selectedIndex : options.length - 1);
      } else {
        setActiveIndex((index) => (index - 1 + options.length) % options.length);
      }
    } else if (event.key === "Home" && isOpen) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && isOpen) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (
      (event.key === "Enter" || event.key === " ") &&
      !isOpen
    ) {
      event.preventDefault();
      openMenu();
    } else if (
      (event.key === "Enter" || event.key === " ") &&
      isOpen
    ) {
      event.preventDefault();
      const option = options[activeIndex];
      if (option) {
        onChange(option.value);
        setIsOpen(false);
      }
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  };

  const TriggerIcon = selectedOption?.icon ?? Layers3;

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id="projectType"
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={isOpen ? activeOptionId : undefined}
        aria-describedby={hintId}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openMenu();
          }
        }}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center gap-3 rounded-xl border bg-[var(--surface)] py-2.5 pl-3 pr-4 text-left shadow-sm outline-none transition duration-200 hover:border-[#F47721]/60 focus:border-[#F47721] focus:ring-4 focus:ring-[#F47721]/20 ${
          isOpen
            ? "border-[#F47721] ring-4 ring-[#F47721]/15"
            : "border-[var(--border-strong)]"
        }`}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-3)] text-[#F47721]">
          <TriggerIcon className="h-[18px] w-[18px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block truncate text-sm font-semibold ${
              selectedOption
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            {selectedOption?.label ?? placeholder}
          </span>
          {selectedOption && (
            <span className="mt-0.5 block truncate text-xs font-normal text-[var(--text-muted)]">
              {selectedOption.description}
            </span>
          )}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={placeholder}
          className="absolute left-0 right-0 top-full z-40 mt-2 max-h-[min(70vh,26rem)] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-2 shadow-[0_18px_50px_-16px_rgba(0,0,0,0.55)] ring-1 ring-black/5 animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-150"
        >
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {placeholder}
          </p>
          {options.map((option, index) => {
            const OptionIcon = option.icon;
            const isSelected = option.value === value;
            const isActive = index === activeIndex;

            return (
              <button
                key={option.value}
                id={`${listboxId}-option-${index}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                tabIndex={-1}
                onPointerDown={(event) => event.preventDefault()}
                onPointerMove={() => setActiveIndex(index)}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? "bg-[var(--surface-3)]"
                    : "hover:bg-[var(--surface-2)]"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? "bg-[#F47721] text-white shadow-sm shadow-[#F47721]/25"
                      : "bg-[var(--surface-3)] text-[#F47721]"
                  }`}
                >
                  <OptionIcon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[var(--text-muted)]">
                    {option.description}
                  </span>
                </span>
                {isSelected && (
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#F47721]"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ContactSection() {
  const { lang } = useLanguage();
  const copy =
    lang === "id"
      ? {
          title: "Mari Ciptakan Sesuatu yang Hebat",
          description: "Punya ide, tantangan, atau proyek? Ceritakan kepada kami. Kami siap mendengarnya.",
          name: "Nama Anda",
          email: "Email Anda",
          projectType: "Jenis Proyek",
          projectTypeHint: "Pilih layanan yang paling mendekati kebutuhan Anda.",
          budgetTitle: "Anggaran belum perlu ditentukan",
          budgetDescription:
            "Kami akan membantu menyusun estimasi setelah memahami kebutuhan dan ruang lingkup proyek Anda.",
          message: "Pesan Anda",
          messageHint:
            "Ceritakan tujuan website, fitur atau halaman yang dibutuhkan, referensi desain, dan target waktu jika sudah ada.",
          namePlaceholder: "contoh: Alex Johnson",
          messagePlaceholder:
            "Contoh: Saya membutuhkan website company profile dengan halaman layanan dan formulir konsultasi...",
          send: "Kirim Pesan",
          sending: "Mengirim...",
          submitted: "Pesan Terkirim!",
          submittedDesc: "Terima kasih telah menghubungi Arvion Creative. Tim kami akan segera merespons pesan Anda.",
          wa: "Lanjut via WhatsApp",
          another: "Kirim Pesan Lain",
          prototype: "Formulir prototipe belum terhubung ke backend.",
        }
      : {
          title: "Let's Create Something Great",
          description: "Have an idea, a challenge, or a project in mind? Tell us about it. We'd love to hear from you.",
          name: "Your Name",
          email: "Your Email",
          projectType: "Project Type",
          projectTypeHint: "Choose the service that best matches what you need.",
          budgetTitle: "No need to set a budget yet",
          budgetDescription:
            "We can prepare an estimate after understanding your needs and project scope.",
          message: "Your Message",
          messageHint:
            "Tell us your website goals, required features or pages, design references, and target timeline if you have one.",
          namePlaceholder: "e.g. Alex Johnson",
          messagePlaceholder:
            "For example: I need a company website with service pages and a consultation form...",
          send: "Send Message",
          sending: "Sending...",
          submitted: "Message Sent!",
          submittedDesc: "Thank you for contacting Arvion Creative. Our team will respond to your message soon.",
          wa: "Continue via WhatsApp",
          another: "Send Another Message",
          prototype: "Prototype form not yet connected to a backend.",
        };
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const projectOptions: ProjectOption[] =
    lang === "id"
      ? [
          {
            value: "ui-ux-design",
            label: "Desain UI/UX",
            description: "Alur pengguna dan tampilan produk digital",
            icon: LayoutDashboard,
          },
          {
            value: "website-development",
            label: "Pengembangan Website",
            description: "Company profile, landing page, atau toko online",
            icon: Code2,
          },
          {
            value: "mobile-app-design",
            label: "Desain Aplikasi Mobile",
            description: "Desain antarmuka aplikasi iOS dan Android",
            icon: Smartphone,
          },
          {
            value: "branding-identity",
            label: "Branding & Identitas",
            description: "Logo, identitas visual, dan panduan brand",
            icon: Palette,
          },
          {
            value: "creative-strategy",
            label: "Strategi Kreatif",
            description: "Konsultasi ide dan arah digital bisnis",
            icon: Lightbulb,
          },
          {
            value: "other",
            label: "Lainnya / masih eksplorasi",
            description: "Belum yakin? Kita diskusikan bersama",
            icon: Sparkles,
          },
        ]
      : [
          {
            value: "ui-ux-design",
            label: "UI/UX Design",
            description: "User journeys and digital product interfaces",
            icon: LayoutDashboard,
          },
          {
            value: "website-development",
            label: "Website Development",
            description: "Company sites, landing pages, or online stores",
            icon: Code2,
          },
          {
            value: "mobile-app-design",
            label: "Mobile App Design",
            description: "iOS and Android application interfaces",
            icon: Smartphone,
          },
          {
            value: "branding-identity",
            label: "Branding & Identity",
            description: "Logo, visual identity, and brand guidelines",
            icon: Palette,
          },
          {
            value: "creative-strategy",
            label: "Creative Strategy",
            description: "Ideas and digital direction for your business",
            icon: Lightbulb,
          },
          {
            value: "other",
            label: "Other / still exploring",
            description: "Not sure yet? We can figure it out together",
            icon: Sparkles,
          },
        ];

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = lang === "id" ? "Nama wajib diisi" : "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = lang === "id" ? "Email wajib diisi" : "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = lang === "id" ? "Format email tidak valid" : "Invalid email format";
    }
    if (!formData.message.trim()) {
      newErrors.message = lang === "id" ? "Pesan singkat wajib diisi" : "A short message is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleWhatsAppDirect = () => {
    const selectedProject =
      projectOptions.find((option) => option.value === formData.projectType)?.label ??
      (lang === "id" ? "belum ditentukan" : "not specified");
    const text = `Halo Arvion Creative! Saya ${formData.name || "Klien"}. Saya tertarik dengan layanan ${selectedProject}. Pesan: ${formData.message || "Bisa info lebih lanjut?"}`;
    window.open(
      `https://wa.me/${SITE_BRAND.phoneRaw}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/10 bg-[#100E14] py-16 sm:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <GradientWaves
          horizonColor="#f97316"
          waveColor="#ffffff"
          crestColor="#FFFFFF"
          speed={0.4}
          amplitude={2.5}
          fogDepth={60}
          opacity={0.55}
          relief={1}
          lightAngle={120}
          quality="low"
          mobileQuality="low"
          mouseInteraction={false}
          mobileMouseInteraction={false}
          swellOnClick={false}
          dpr={0.75}
          mobileDpr={0.75}
          fps={30}
          mobileFps={30}
          style={gradientWavesStyle}
        />
      </div>

      <div className="container-arvion relative z-10">
        {/* Section Header matching Reference Photo 6 */}
        <div className="mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            {copy.title}
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: 4 Contact Info Items matching Reference Photo 6 */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 pt-0 sm:pt-2">
            {/* Item 1: Email */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl border border-white/15 bg-white/10 flex items-center justify-center text-[#F47721] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <a
                href={`mailto:${SITE_BRAND.email}`}
                className="text-sm sm:text-base font-semibold text-white hover:text-[#FF9B4A] transition-colors break-all"
              >
                {SITE_BRAND.email}
              </a>
            </div>

            {/* Item 2: Phone */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl border border-white/15 bg-white/10 flex items-center justify-center text-[#F47721] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <a
                href={`https://wa.me/${SITE_BRAND.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-semibold text-white hover:text-[#FF9B4A] transition-colors"
              >
                {SITE_BRAND.phone}
              </a>
            </div>

            {/* Item 3: Location */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl border border-white/15 bg-white/10 flex items-center justify-center text-[#F47721] shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                Indonesia · Working Worldwide
              </span>
            </div>

            {/* Item 4: Status */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl border border-white/15 bg-white/10 flex items-center justify-center text-[#F47721] shrink-0">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                Available for new projects
              </span>
            </div>
          </div>

          {/* Right Column: Contact Form matching Reference Photo 6 */}
          <div className="lg:col-span-7">
            {isSubmitted ? (
              <div className="p-6 sm:p-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] text-center">
                <div className="w-14 h-14 rounded-full bg-[var(--surface-3)] text-[#F47721] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {copy.submitted}
                </h3>
                <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto mb-6">
                  {copy.submittedDesc}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleWhatsAppDirect}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#F47721] hover:bg-[#e06512] text-white font-bold text-sm py-2.5 px-6 rounded-xl transition-all"
                  >
                    <span>{copy.wa}</span>
                  </button>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[var(--surface)] border border-[var(--border-strong)] text-[var(--text-primary)] font-bold text-sm py-2.5 px-6 rounded-xl transition-all"
                  >
                    <span>{copy.another}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Row 1: Your Name & Your Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-white mb-2"
                    >
                      {copy.name}
                    </label>
                    <input
                      type="text"
                      id="name"
                      suppressHydrationWarning
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder={copy.namePlaceholder}
                      className={`w-full px-4 py-3 rounded-xl bg-[var(--surface)] border ${
                        errors.name
                          ? "border-red-500"
                          : "border-[var(--border-strong)] focus:border-[#F47721]"
                      } text-sm text-[var(--text-primary)] placeholder-slate-400 focus:outline-hidden transition-colors`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-white mb-2"
                    >
                      {copy.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      suppressHydrationWarning
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[var(--surface)] border ${
                        errors.email
                          ? "border-red-500"
                          : "border-[var(--border-strong)] focus:border-[#F47721]"
                      } text-sm text-[var(--text-primary)] placeholder-slate-400 focus:outline-hidden transition-colors`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Project Type & Budget Guidance */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-bold text-white mb-2"
                    >
                      {copy.projectType}
                    </label>
                    <ProjectTypeSelect
                      options={projectOptions}
                      value={formData.projectType}
                      onChange={(projectType) =>
                        setFormData({ ...formData, projectType })
                      }
                      placeholder={lang === "id" ? "Pilih layanan" : "Choose a service"}
                      hintId="projectTypeHint"
                    />
                    <p
                      id="projectTypeHint"
                      className="mt-2 text-xs leading-relaxed text-white/60"
                    >
                      {copy.projectTypeHint}
                    </p>
                  </div>

                  <div
                    role="note"
                    className="flex h-full min-h-[76px] items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47721]/15 text-[#FF9B4A]">
                      <CircleDollarSign className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-white">
                        {copy.budgetTitle}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-white/65">
                        {copy.budgetDescription}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Row 3: Project Details */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-bold text-white mb-1.5"
                  >
                    {copy.message}
                  </label>
                  <p
                    id="messageHint"
                    className="mb-2.5 text-xs leading-relaxed text-white/60"
                  >
                    {copy.messageHint}
                  </p>
                  <textarea
                    id="message"
                    aria-describedby="messageHint"
                    rows={4}
                    suppressHydrationWarning
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder={copy.messagePlaceholder}
                    className={`w-full px-4 py-3 rounded-xl bg-[var(--surface)] border ${
                      errors.message
                        ? "border-red-500"
                        : "border-[var(--border-strong)] focus:border-[#F47721]"
                    } text-sm text-[var(--text-primary)] placeholder-slate-400 focus:outline-hidden transition-colors resize-y`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button matching Photo 6 */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  suppressHydrationWarning
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#F47721] hover:bg-[#e06512] text-white font-bold text-base py-3.5 px-8 rounded-xl transition-all shadow-sm hover:shadow-md disabled:opacity-50"
                >
                  <span>{isSubmitting ? copy.sending : copy.send}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                {/* Prototype note under button */}
                <p className="text-[11px] text-white/60 text-center pt-1">
                  {copy.prototype}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-8 bg-gradient-to-b from-transparent via-[#171A22]/30 to-[#171A22] backdrop-blur-sm sm:h-10"
      />
    </section>
  );
}
