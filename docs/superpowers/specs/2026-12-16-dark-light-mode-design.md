# Design: Dark/light mode dengan animasi View Transition (Magic UI)

Tanggal: 2026-12-16
Status: Disetujui (scope: full restyle semua section)

## Intent

Situs Arvion Creative (Next.js 16 App Router + Tailwind v4) belum punya dark mode sama sekalam. Dari kode yang dikirim (komponen `AnimatedThemeToggler` dari Magic UI), diminta agar:

1. Klik switch/toggle button akan memicu animasi view transition berbentuk clip-path (Magic UI): dari posisi tombol ke seluruh viewport (default `variant="circle"`).
2. Situs berubah antara light dan dark; dark mode mencakup seluruh section (full restyle), bukan hanya background.

## Goals / Non-goals

Goals:
- Port komponen `AnimatedThemeToggler` (Magic UI) ke `components/ui/animated-theme-toggler.tsx` ("use client", import `cn` dari `@/lib/utils`, ikon `Moon`/`Sun` dari `lucide-react`, `flushSync` dari `react-dom`).
- Tambahkan CSS view-transition yang diperlukan (sesuai instruksi Magic UI) ke `app/globals.css`.
- Toggle terpasang di Navbar (desktop & mobile), berdekatan dengan language switch.
- Inisialisasi tema awal dari `localStorage["theme"]` (key yang sama dengan yang ditulis komponen), fallback `prefers-color-scheme`, via inline script di `<head>` layout (hindari flash).
- Dark mode: semua class util yang memakai warna hardcoded terang (bg-white, text-[#171A22], text-[#707581], text-[#596170], text-[#4F5662], border-[#ECEEF1], border-[#FFE2CC], bg-[#FFFAF6], bg-[#FFF3E9], bg-[#F7F9FB], bg-[#EAECEF]) di-replace dengan referensi CSS variable; variable didefinisikan di `:root` (nilainya sama dengan sekarang, jadi light tidak berubah) dan di-override di blok `.dark`.

Non-goals:
- Mengubah warna brand (orange #F47721, dll.) atau animasi lain.
- Menginstal next-themes (tidak ada; komponen ini berjalan uncontrolled).
- Memperbaiki warna hardcoded lain yang bukan bagian dari design token utama (mis. warna slate/amber/black, warna section yang sudah gelap).

## Constraints

- Next.js 16: baca dokumen resmi di `node_modules/next/dist/docs/` (sudah dibaca: use-client, server-and-client-components, view-transitions, viewTransition config, version-16 notes).
- Tailwind v4 (`@import "tailwindcss"`, `@custom-variant dark` sudah ada).
- React 19.2, TS strict, DOM lib (untuk `document.startViewTransition`, `Element.animate`, `Transition.finished`).
- lucide-react tersedia (Moon, Sun ter-export).
- Verifikasi: `npm run lint`, `npm run build`, `npx tsc --noEmit`.

## Decisions

- Variant default: `circle`; `fromCenter: false`; `duration: 400` (sesuai kode asli Magic UI).
- Theme storage key: `theme` (sesuai kode asli).
- Dark palette (dipakai di blok `.dark`): background `#171A22`, surface/cards `#202632`, text utama `#F5F7FA`, muted teks `#9AA4B2`, border `#2A3240`, soft surface `#1E2632` dst. (dari palet brand yang ada).
- Class utility yang di-replace via codemod (hanya yang bersifat terang/netral):
  - `bg-white` → `bg-[var(--surface)]`
  - `bg-[#FFFAF6]` → `bg-[var(--surface-2)]`
  - `bg-[#FFF3E9]` → `bg-[var(--surface-3)]`
  - `bg-[#F7F9FB]` → `bg-[var(--surface-4)]`
  - `bg-[#EAECEF]` → `bg-[var(--surface-5)]`
  - `text-[#171A22]` → `text-[var(--text-primary)]`
  - `text-[#707581]` → `text-[var(--text-muted)]`
  - `text-[#596170]` → `text-[var(--text-muted-2)]`
  - `text-[#4F5662]` → `text-[var(--text-muted-3)]`
  - `border-[#ECEEF1]` → `border-[var(--border-strong)]`
  - `border-[#FFE2CC]` → `border-[var(--border-soft)]`
- Varian dengan opacity (`bg-white/80`, `bg-white/95`, dst.) dikembalikan ke bentuk asli (tidak di-replace) karena kompresi dengan arbitrary var + opacity belum dipastikan; ditangani manual bila perlu.

## Risiko

- Banyak file yang diubah (codemod + integrasi Navbar + layout). Verifikasi lewat build/lint.
- Animasi view transition hanya berjalan di browser mendukung View Transitions API (Chrome/Edge/Safari 18+).
