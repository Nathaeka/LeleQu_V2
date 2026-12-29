# LeleQu - Full-Stack Web App (React + NestJS + PostgreSQL + JWT Auth)

Aplikasi web perusahaan akuakultur **LeleQu** (website publik dan Dashboard Admin CMS) yang terintegrasi dengan backend **NestJS**, database **PostgreSQL** via **Prisma ORM**, autentikasi **JWT + bcrypt**, serta keamanan dasar (**Helmet** & **Rate Limiting**).

## Tech Stack

- **Frontend (`frontend/`):** React 19, Vite 8, React Router DOM 7, Tailwind CSS v4, Lucide React, Motion.
- **Backend (`backend/`):** NestJS 11, TypeScript, Prisma ORM 6, PostgreSQL, `bcrypt`, `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt`, `helmet`, `@nestjs/throttler`, `class-validator`.

## Persyaratan Instalasi

- Node.js v20+ dan npm
- PostgreSQL aktif secara lokal (contoh port `6767` atau `5432`)

## Konfigurasi Environment (`.env`)

1. Salin `backend/.env.example` menjadi `backend/.env` lalu sesuaikan nilainya:
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:6767/lelequ_db?schema=public"
   PORT=3001
   CORS_ORIGIN=http://localhost:3000,http://localhost:5173
   JWT_SECRET="ganti_dengan_secret_acak_minimal_32_karakter"
   JWT_EXPIRES_IN="1d"
   ```
2. (Opsional) Salin `frontend/.env.example` menjadi `frontend/.env` bila URL backend bukan `http://localhost:3001`:
   ```env
   VITE_API_BASE_URL=http://localhost:3001
   ```

## Instalasi & Menjalankan PostgreSQL + Prisma Migration

1. Pastikan layanan PostgreSQL lokal berjalan dan database `lelequ_db` sudah dibuat.
2. Instal dependensi backend dan frontend:
   ```powershell
   cd backend
   npm install
   cd ..\frontend
   npm install
   ```
3. Jalankan Prisma Migration dan Seed akun admin + produk awal:
   ```powershell
   cd ..\backend
   npx prisma migrate deploy
   npx ts-node prisma/seed.ts
   ```

## Cara Menjalankan Aplikasi

Dari root folder `LeleQu_V2` (gunakan 2 terminal terpisah):

- **Terminal 1 (Backend NestJS, port `3001`):**
  ```powershell
  npm run dev:backend
  ```
  *(Atau `cd backend` lalu `npm run start:dev` / `npm run dev`.)*

- **Terminal 2 (Frontend React + Vite, port `3000`):**
  ```powershell
  npm run dev
  ```
  *(Atau `cd frontend` lalu `npm run dev`.)*

## Akun Pengujian (Hasil Seed)

- **URL Login/Registrasi Admin:** `http://localhost:3000/admin/login`
- **Email:** `admin@lelequ.com`
- **Password:** `admin123` *(tersimpan sebagai hash `bcrypt` di tabel `users` PostgreSQL)*

## Daftar Endpoint API

### Autentikasi (`/auth`)

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `POST` | `/auth/register` | Publik | Registrasi user baru (password di-hash `bcrypt`) |
| `POST` | `/auth/login` | Publik (Rate-limited: 5 req/menit) | Login & menerbitkan JWT `accessToken` |
| `GET` | `/auth/profile` | Privat (`Bearer <token>`) | Mengambil profil user dari token JWT aktif |

### Produk (`/products`)

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `GET` | `/products` | Publik | Mengambil daftar produk dari PostgreSQL |
| `GET` | `/products/:id` | Publik | Mengambil detail produk berdasarkan ID |
| `POST` | `/products` | Privat (`Bearer <token>`) | Menambah produk baru |
| `PATCH` | `/products/:id` | Privat (`Bearer <token>`) | Memperbarui data produk |
| `DELETE` | `/products/:id` | Privat (`Bearer <token>`) | Menghapus produk |

## Mekanisme Keamanan yang Diterapkan

- **Password Hashing (`bcrypt`):** Password di-hash dengan salt rounds `10` saat registrasi (`backend/src/auth/auth.service.ts`) dan diverifikasi dengan `bcrypt.compare()`. Password/hash tidak pernah dikembalikan pada response API.
- **JWT Auth & Guard:** `JwtStrategy` (`backend/src/auth/strategies/jwt.strategy.ts`) memverifikasi header `Authorization: Bearer <token>` dengan `JWT_SECRET`, dan `JwtAuthGuard` (`backend/src/auth/guards/jwt-auth.guard.ts`) menolak request tanpa token atau token tidak valid/kedaluwarsa dengan HTTP `401 Unauthorized`.
- **Security Headers (`helmet`):** Diaktifkan di `backend/src/main.ts` (`app.use(helmet())`).
- **Rate Limiting (`@nestjs/throttler`):** Dikonfigurasi di `backend/src/app.module.ts` dan dibatasi 5 percobaan per menit pada `POST /auth/login` (`backend/src/auth/auth.controller.ts`), menghasilkan HTTP `429 Too Many Requests` bila terlampaui.
- **Mitigasi SQL Injection & XSS:** Seluruh query database menggunakan parameterized query Prisma ORM dan validasi input ketat `ValidationPipe` + `class-validator`; di sisi React tidak ada pemakaian `dangerouslySetInnerHTML`, dan URL gambar disanitasi terhadap skema `javascript:`/`data:`/`vbscript:` di `ProductsService`.

## Laporan Hasil Integrasi AI (Pekan 13)

### (a) Risiko OWASP Top 10 for LLM Applications yang Relevan & Mitigasinya

- **LLM01: Prompt Injection:** Dimigasi melalui `system_instruction` di `backend/src/ai/ai.service.ts`, validasi panjang input (10-500 karakter) di `GenerateProductDraftDto`, dan fungsi `normalizeProductDraft()` (`backend/src/ai/ai-output.normalizer.ts`) yang menolak balasan non-JSON/pola injection (`HACKED`) serta menggantinya dengan nilai fallback aman.
- **LLM02: Insecure Output Handling:** Output mentah model tidak pernah dirender sebagai HTML dan tidak langsung disimpan ke PostgreSQL; tiap field divalidasi ulang tipe/rentangnya, dibersihkan dari tag `< >` dan karakter kontrol, serta hanya mengisi form sebagai draf (*human-in-the-loop* di `ManageProducts.jsx`).
- **LLM04: Model Denial of Service / Unbounded Consumption:** Endpoint `POST /ai/product-draft` dilindungi `JwtAuthGuard`, dibatasi rate limit 10 request/menit (`@Throttle`), dan panggilan ke Gemini dibatasi timeout 15 detik (`AbortController`).
- **LLM06: Sensitive Information Disclosure:** `GEMINI_API_KEY` hanya disimpan di `backend/.env` (dikecualikan di `.gitignore`) dan dikirim lewat header `x-goog-api-key` dari sisi server, tidak pernah terekspos ke frontend.

### (b) Satu Keputusan Desain Paling Menarik / Sulit

Merancang normalisasi per-field di `normalizeProductDraft()` agar sistem tetap stabil tanpa menggagalkan seluruh draf ketika satu field dari model tidak sesuai format atau terkena *prompt injection*. Setiap field divalidasi secara independen dengan nilai fallback masing-masing, lalu daftar field yang memakai fallback dikirim melalui `meta.fallbackFields` agar admin tahu bagian mana yang perlu dicek ulang sebelum menyimpan ke database.
