# Wisa Landing Page

Landing page untuk **Wisa**, aplikasi pencatat keuangan pribadi offline-first untuk Android. Dibangun dengan Vite, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, dan TanStack Router.

## Fitur

- Landing page bilingual (Indonesia/Inggris) dengan toggle bahasa yang tersimpan di `localStorage`, termasuk judul dan meta description halaman.
- Section lengkap: hero, manfaat, fitur, cara kerja, privasi, unduhan, FAQ, dan CTA akhir.
- Halaman **Syarat & Ketentuan** (`/syarat-ketentuan`) dan **Kebijakan Privasi** (`/kebijakan-privasi`) yang dirender dari Markdown, lengkap dengan daftar isi otomatis dan scroll spy.
- Tombol unduh mengambil aset `.apk` dari rilis terbaru repo [`Sisableng/financial-tracker-public`](https://github.com/Sisableng/financial-tracker-public) melalui GitHub API. Jika gagal, tombol mengarah ke halaman rilis terbaru.
- Smooth scroll dengan [Lenis](https://github.com/darkroomengineering/lenis) untuk scroll halaman dan anchor; otomatis nonaktif saat `prefers-reduced-motion`.
- Header berubah mulus menjadi dock mengikuti 350px pertama scroll, lalu kembali ke header penuh di paling atas.
- Desain monokrom editorial yang responsif dan menghormati `prefers-reduced-motion`.

## Menjalankan

Prasyarat: [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

## Script

| Script                 | Fungsi                                   |
| ---------------------- | ---------------------------------------- |
| `bun run dev`          | Menjalankan dev server Vite              |
| `bun run build`        | Typecheck lalu build produksi ke `dist/` |
| `bun run preview`      | Melihat hasil build produksi             |
| `bun run typecheck`    | Typecheck aplikasi (`tsconfig.app.json`) |
| `bun run lint`         | Menjalankan ESLint                       |
| `bun run format`       | Memformat seluruh repo dengan Prettier   |
| `bun run format:check` | Memeriksa format tanpa mengubah file     |
| `bun run test`         | Menjalankan test dengan `bun test`       |

## Konfigurasi

Semua informasi situs terpusat di [`src/config.ts`](src/config.ts) (`SITE`):

- `name`, `url`, `contactEmail`, `legalLastUpdated`
- `releaseRepo` — repo GitHub tempat aset rilis APK berada
- `downloadLinks.android` — link fallback ke halaman rilis terbaru

Nilai `url` dipakai untuk canonical, Open Graph, dan JSON-LD. Metadata tiap halaman (judul, deskripsi, canonical, `og:*`, `twitter:*`) diatur di [`src/lib/page-meta.ts`](src/lib/page-meta.ts) dan dirender oleh plugin `siteHtml` di `vite.config.ts` menjadi `dist/index.html`, `dist/syarat-ketentuan.html`, `dist/kebijakan-privasi.html`, dan `dist/404.html` (noindex, tanpa canonical/JSON-LD). `contactEmail` dan `legalLastUpdated` disuntikkan ke konten legal Markdown di `src/content/legal/`. Saat navigasi client-side, `src/lib/use-page-meta.ts` ikut memperbarui title, description, canonical, dan tag sosial.

Gambar Open Graph 1200×630 ada di `public/og/`:

- `home.png` untuk `/`
- `terms.png` untuk `/syarat-ketentuan`
- `privacy.png` untuk `/kebijakan-privasi`

File SEO statis:

- `public/robots.txt` — mengizinkan crawling dan menunjuk ke sitemap.
- `public/sitemap.xml` — daftar ketiga halaman; perbarui jika menambah route.
- `public/_headers` — cache immutable untuk aset ber-hash di `/assets/*` (Cloudflare Pages).

## Struktur Proyek

```text
.docs/                  PRD dan panduan desain
public/                 Aset statis (favicon, logo, og/*.png)
src/
  components/           Komponen UI, mockup, TOC, Markdown, layout legal
  components/sections/  Section landing page
  content/legal/        Konten Markdown syarat & privasi (ID/EN)
  i18n/                 Kamus dan provider bahasa
  lib/                  Helper format, interpolasi, TOC, hook unduhan
  pages/                Halaman landing, terms, privacy, 404
  config.ts             Konfigurasi situs
  router.tsx            Definisi route TanStack Router
  index.css             Tailwind dan token desain
tests/                  Test unit (Bun)
```

## Route

| Path                 | Halaman            |
| -------------------- | ------------------ |
| `/`                  | Landing page       |
| `/syarat-ketentuan`  | Syarat & Ketentuan |
| `/kebijakan-privasi` | Kebijakan Privasi  |

Di Cloudflare Pages, file `*.html` otomatis disajikan tanpa ekstensi (mis. `syarat-ketentuan.html` di `/syarat-ketentuan`), dan path tak dikenal disajikan lewat `404.html` dengan status 404.
