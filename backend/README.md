# LeleQu – Aplikasi Manajemen Budidaya Ikan Lele

## Deskripsi Proyek

LeleQu merupakan aplikasi yang dikembangkan untuk membantu pengelolaan kegiatan budidaya ikan lele. Proyek ini menggunakan React sebagai frontend dan NestJS sebagai backend.

Pada pengembangan BAB 9, proyek ini dilengkapi dengan backend NestJS menggunakan struktur MVC sederhana, yang meliputi Entity, Service, Controller, DTO, validasi data, serta operasi CRUD produk melalui REST API.

## Teknologi

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** NestJS
- **Bahasa Pemrograman:** JavaScript dan TypeScript
- **Validasi:** class-validator
- **Penyimpanan Data:** In-memory array

## Struktur Backend

```text
backend/
├── dist/
├── node_modules/
├── src/
│   ├── products/
│   │   ├── dto/
│   │   │   ├── create-product.dto.ts
│   │   │   └── update-product.dto.ts
│   │   ├── entities/
│   │   │   └── product.entity.ts
│   │   ├── products.controller.spec.ts
│   │   ├── products.controller.ts
│   │   ├── products.module.ts
│   │   ├── products.service.spec.ts
│   │   └── products.service.ts
│   ├── app.controller.spec.ts
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
└── test/
```

## Menjalankan Proyek

### 1. Frontend

Jalankan perintah berikut dari direktori utama proyek:

```bash
npm install
npm run dev
```

### 2. Backend

Buka terminal baru, kemudian jalankan:

```bash
cd backend
npm install
npm run start:dev
```

Backend berjalan pada alamat:

```text
http://localhost:3001
```

## Endpoint REST API

| Method | Endpoint | Fungsi |
|:---:|---|---|
| GET | `/products` | Mengambil semua produk |
| GET | `/products/:id` | Mengambil detail produk |
| POST | `/products` | Menambahkan produk |
| PATCH | `/products/:id` | Mengubah produk |
| DELETE | `/products/:id` | Menghapus produk |

## Validasi dan Penanganan Error

Backend menggunakan `Global ValidationPipe` untuk memvalidasi data request melalui DTO dan `class-validator`.

Beberapa mekanisme penanganan error yang digunakan:

- `BadRequestException` / respons 400 untuk data yang tidak valid.
- `NotFoundException` / respons 404 untuk produk yang tidak ditemukan.
- `ConflictException` / respons 409 untuk konflik data.

## Penyimpanan Data

Data produk pada backend saat ini disimpan menggunakan *in-memory array*. Dengan demikian, data yang ditambahkan atau diubah akan kembali ke kondisi awal ketika server dihentikan atau dijalankan ulang.

## Dokumentasi Screenshot

Bukti pengerjaan setiap tahapan dapat dilihat pada folder:

```text
screenshots
```

Dokumentasi mencakup:

- Struktur proyek.
- Implementasi Entity, Service, dan Controller.
- Pembuatan DTO dan konfigurasi validasi.
- Pengujian endpoint REST API (GET, POST, PATCH, dan DELETE).
- Pengujian validasi dan penanganan error.
- Integrasi backend dengan frontend LeleQu.

## Repository

GitHub: [Masukkan URL Repository LeleQu di sini]