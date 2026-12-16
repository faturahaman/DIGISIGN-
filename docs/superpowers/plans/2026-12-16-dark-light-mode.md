# Dark/light mode dengan animasi View Transition (Magic UI) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambahkan mode dark/light pada situs Arvion Creative dengan animasi clip-path dari komponen Magic UI `AnimatedThemeToggler`, plus dark restyle penuh (via CSS variable token replacement).

**Architecture:** Komponen `AnimatedThemeToggler` (port dari kode Magic UI yang dikirim) dibuat di `components/ui/animated-theme-toggler.tsx` ("use client"). Kode ini memakai View Transitions API (`document.startViewTransition`) + Web Animations API untuk clip-path reveal dari posisi tombol ke viewport penuh, dengan opsi variant (`circle` default). CSS khusus ditambahkan ke `app/globals.css`. Situs gelap/terang diimplementasikan dengan men-replace class util hardcoded terang di file .tsx dengan referensi CSS variable (`var(--...)`) yang nilainya sama di light dan berubah di blok `.dark`. Toggle masuk ke Navbar. Inisialisasi tema awal (localStorage `theme` → fallback `prefers-color-scheme`) lewat inline script di `<head>` layout.

**Tech Stack:** Next.js 16 (App Router, Turbopack), React 19.2, Tailwind v4, TypeScript strict, lucide-react, clsx/tailwind-merge (`cn` di `@/lib/utils`).

**Spec:** `docs/superpowers/specs/2026-12-16-dark-light-mode-design.md`

## Global Constraints

- Next.js 16: semua komponen interaktif harus punya `"use client"` di baris pertama; baca konvensi dari `node_modules/next/dist/docs/` (sudah dibaca: use-client, server-and-client-components, view-transitions, viewTransition config, version-16 notes).
- Tailwind v4; `@custom-variant dark (&:is(.dark *))` sudah ada di `app/globals.css`.
- Tidak ada test framework (tanpa jest/vitest/playwright di devDependencies) — jadi "test cycle" tiap task adalah: grep assertion untuk codemod, lalu `npx tsc --noEmit`, `npm run lint`, `npm run build` di Task 6.
- Theme storage key: `theme` (sesuai kode asli Magic UI). Class toggle: `dark` di `<html>` (`document.documentElement.classList.toggle("dark", ...)`).
- Verifikasi akhir wajib: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- Jangan mengubah warna brand (orange #F47721, dll.) dan jangan menginstal next-themes.

## Review Focus

- Klik toggle dua kali cepat selama animasi masih jalan → komponen harus menolak (guard `isTransitioningRef` / `data-magicui-theme-vt` check).
- Browser tanpa dukungan View Transitions API → fallback langsung `applyTheme()` tanpa animasi, tema tetap berubah.
- Initial load dengan `localStorage.theme = "dark"` → inline script di layout men-set class `dark` sebelum paint (tanpa flash).
- Light mode tidak berubah visualnya (nilai var light = nilai hardcoded sebelumnya).
- `prefers-reduced-motion: reduce` tetap mematikan animasi (ada blok media di globals.css).

---

### Task 1: Dark mode CSS variables + token replacement (codemod)

**Files:**
- Modify: `app/globals.css` (tambah variabel di `:root` dan blok `.dark`)
- Modify: semua file `.tsx` di bawah `app/` dan `components/` (via codemod)

**Interfaces:**
- Produces: string class baru `bg-[var(--surface)]`, `bg-[var(--surface-2)]`, `bg-[var(--surface-3)]`, `bg-[var(--surface-4)]`, `bg-[var(--surface-5)]`, `text-[var(--text-primary)]`, `text-[var(--text-muted)]`, `text-[var(--text-muted-2)]`, `text-[var(--text-muted-3)]`, `border-[var(--border-strong)]`, `border-[var(--border-soft)]`.

Replacements (aplikasikan ke semua file `.tsx` di `app/` dan `components/`; polanya regex, aman untuk varian seperti `hover:`/`group-hover:` bila ada, dan lewati bentuk dengan `/` seperti `bg-white/95`):

| Pola lama                              | Pola baru                                    |
| -------------------------------------- | -------------------------------------------- |
| `bg-white` (tanpa `/` setelahnya)     | `bg-[var(--surface)]`                       |
| `bg-[#FFFAF6]`                         | `bg-[var(--surface-2)]`                     |
| `bg-[#FFF3E9]`                        | `bg-[var(--surface-3)]`                     |
| `bg-[#F7F9FB]`                        | `bg-[var(--surface-4)]`                     |
| `bg-[#EAECEF]`                        | `bg-[var(--surface-5)]`                     |
| `text-[#171A22]`                      | `text-[var(--text-primary)]`               |
| `text-[#707581]`                      | `text-[var(--text-muted)]`                 |
| `text-[#596170]`                      | `text-[var(--text-muted-2)]`               |
| `text-[#4F5662]`                      | `text-[var(--text-muted-3)]`               |
| `border-[#ECEEF1]`                    | `border-[var(--border-strong)]`            |
| `border-[#FFE2CC]`                    | `border-[var(--border-soft)]`              |

Jangan ganti: `bg-white/80`, `bg-white/95`, `bg-white/10`, `bg-[#171A22]`, `bg-[#100E14]`, `bg-[#0B1120]`, `bg-[#030E22]`, `bg-[#F5F7FA]`, `bg-[#F3F5F8]`, `text-white`, `border-slate-*`, `bg-amber-*`, dst. (sesuai design doc: non-goals).

**Interfaces:**
- Produces: variabel CSS `--surface`, `--surface-2`, `--surface-3`, `--surface-4`, `--surface-5`, `--border-strong`, `--border-soft`, `--text-primary`, `--text-muted`, `--text-muted-2`, `--text-muted-3`.

- [ ] **Step 1: Tambahkan variabel ke `:root` di `app/globals.css` dengan nilai light (persamaan nilai hardcoded sebelumnya)**

```css
:root {
  --surface: #FFFFFF;
  --surface-2: #FFFAF6;
  --surface-3: #FFF3E9;
  --surface-4: #F7F9FB;
  --surface-5: #EAECEF;
  --border-strong: #ECEEF1;
  --border-soft: #FFE2CC;
  --text-primary: #171A22;
  --text-muted: #707581;
  --text-muted-2: #596170;
  --text-muted-3: #4F5662;
}
```

- [ ] **Step 2: Tambahkan blok `.dark` di `app/globals.css` (dipakai saat `<html>` memiliki class `dark`)**

```css
.dark {
  --surface: #202632;
  --surface-2: #1E2632;
  --surface-3: #262F3A;
  --surface-4: #232B37;
  --surface-5: #2A3240;
  --border-strong: #2A3240;
  --border-soft: #262F3A;
  --text-primary: #F5F7FA;
  --text-muted: #9AA4B2;
  --text-muted-2: #9AA4B2;
  --text-muted-3: #B0BAC6;
}
html.dark {
  background-color: #171A22;
}
```

- [ ] **Step 3: Jalankan codemod** — script sederhana (Node atau PowerShell) yang mengiterasi semua `*.tsx` di `app/` dan `components/` dan mengganti pola-pola di atas. Pola regex yang disarankan: `bg-white(?![/\w])`, dan string literal persis untuk pola `[#hex]` hanya ketika tidak diikuti `/` (mis. `border-[#ECEEF1]/80` tidak diganti). Setelah selesai, jalankan `git diff --stat` untuk memastikan hanya file .tsx yang berubah.

- [ ] **Step 4: Verifikasi** — pastikan tidak ada kecocokan pola `bg-[#FFFAF6]`, `bg-[#FFF3E9]`, `bg-[#F7F9FB]`, `bg-[#EAECEF]`, `text-[#171A22]`, `text-[#707581]`, `text-[#596170]`, `text-[#4F5662]`, `border-[#ECEEF1]`, `border-[#FFE2CC]` (tanpa `/` setelahnya), dan tidak ada `bg-white` murni. Bentuk dengan suffix `/N` (mis. `bg-white/95`, `border-[#ECEEF1]/80`) dipertahankan. Expected: tidak ada output kecocokan kecuali bentuk /N.

### Task 2: Port komponen AnimatedThemeToggler (Magic UI)

**Files:**
- Create: `components/ui/animated-theme-toggler.tsx`

**Interfaces:**
- Produces: `export const AnimatedThemeToggler: React.FC<AnimatedThemeTogglerProps>`; juga `export type TransitionVariant = "circle" | "square" | "triangle" | "diamond" | "hexagon" | "rectangle" | "star"`; props: `className?`, `duration? (default 400)`, `variant?` (default `"circle"`), `fromCenter?` (default false), `theme?` (`"light" | "dark"`), `onThemeChange?`, plus `...props` dari `ComponentPropsWithoutRef<"button">`.

- [ ] **Step 1: Buat file dengan `"use client"` di baris pertama**

Port kode dari pesan user, dengan adaptasi berikut (jangan ubah perilaku/logika kode asli kecuali adaptasi yang disebut):
- Ganti `import { flushSync } from "react-dom"` tetap.
- Ganti import `cn` tetap dari `@/lib/utils`.
- Ganti `import { Moon, Sun } from "lucide-react"` tetap.
- Ganti deklarasi props: `interface AnimatedThemeTogglerProps extends React.ComponentPropsWithoutRef<"button">` menjadi `type AnimatedThemeTogglerProps = ComponentPropsWithoutRef<"button"> & { duration?: number; variant?: TransitionVariant; fromCenter?: boolean; theme?: "light" | "dark"; onThemeChange?: (theme: "light" | "dark") => void; }` (import `type ComponentPropsWithoutRef` dari `react`).
- Pertahankan seluruh fungsi: `polygonCollapsed`, `getThemeTransitionClipPaths`, `AnimatedThemeToggler` (termasuk `toggleTheme`, guard `isTransitioningRef`, `document.startViewTransition`, `flushSync(applyTheme)`, `localStorage.setItem("theme", ...)`, animasi `document.documentElement.animate` dengan `clipPath` dan pseudoElement `::view-transition-new(root)`, `easing: shape === "star" ? "linear" : "ease-in-out"`).
- Pertahankan efek cleanup (hapus `data-magicui-theme-vt`, property `--magicui-theme-toggle-vt-duration`, `--magicui-theme-vt-clip-from`).

- [ ] **Step 2: Verifikasi TypeScript**

Run: `npx tsc --noEmit`
Expected: sukses tanpa error pada file baru.

### Task 3: CSS view-transition dari Magic UI

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Tambahkan blok berikut di akhir `app/globals.css` (sesuai instruksi Magic UI)**

```css
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

/* Scoped to AnimatedThemeToggler — the toggler sets the data-attribute and the variable only during a theme toggle. */
html[data-magicui-theme-vt="active"]::view-transition-group(root) {
  animation-duration: var(--magicui-theme-toggle-vt-duration);
}
```

### Task 4: Inline script inisialisasi tema di layout

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Tambahkan inline script di dalam `<head>` (sebelum preconnect atau setelah)**

```tsx
<script
  dangerouslySetInnerHTML={{
    __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}var d=document.documentElement;d.classList.toggle("dark",t==="dark");}catch(e){}})()`,
  }}
/>
```

- [ ] **Step 2: Verifikasi**

Run: `npm run build`
Expected: sukses; output HTML layout mengandung script tersebut.

### Task 5: Integrasi toggle di Navbar

**Files:**
- Modify: `components/sections/Navbar.tsx`

**Interfaces:**
- Consumes: `AnimatedThemeToggler` dari Task 2.

- [ ] **Step 1: Import `AnimatedThemeToggler` dari `@/components/ui/animated-theme-toggler`**

- [ ] **Step 2: Render `<AnimatedThemeToggler />` di grup desktop (beserta LanguageSwitch) dan di grup mobile, dengan `className` yang cocok dengan tombol kontrol navbar (lihat styling LanguageSwitch di file yang sama). Contoh pilihan: `className="h-9 w-9 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center"`.

- [ ] **Step 3: Verifikasi**

Run: `npx tsc --noEmit` dan `npm run build`
Expected: sukses.

### Task 6: Verifikasi penuh

- [ ] **Step 1: `npm run lint`**
- [ ] **Step 2: `npx tsc --noEmit`**
- [ ] **Step 3: `npm run build`**
- [ ] **Step 4: Cek sisa pola hardcoded yang seharusnya terganti (selain yang di-non-goals)**

Run: `git grep -E 'bg-white(?!/)|bg-\[#(FFFAF6|FFF3E9|F7F9FB|EAECEF)\]|text-\[#(171A22|707581|596170|4F5662)\]|border-\[#(ECEEF1|FFE2CC)\]' -- '*.tsx'`
Expected: hanya `bg-white/80|95|10` (ditinggalkan per design) boleh ada; semua pola lain harus hilang.

### Task 7: Commit

- [ ] **Step 1:** `git add` semua file yang berubah + design doc + plan; commit dengan pesan mengikuti gaya repo (contoh: `tambah dark mode dengan animasi view transition`).
