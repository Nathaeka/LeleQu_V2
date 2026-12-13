# LeleQu — Website & CMS Budidaya Ikan Lele

Platform website resmi dan Content Management System (CMS) untuk usaha budidaya dan pasokan ikan lele segar **LeleQu** (sistem pemesanan *Pickup Only* langsung di kolam).

## Struktur Folder

```text
LeleQu_V2/
├── frontend/          # Aplikasi React + Vite + Tailwind CSS
│   ├── public/        # Aset foto & data statis (articles.json)
│   ├── src/           # Komponen, halaman publik, halaman admin, context & services
│   └── .env.example   # Contoh konfigurasi URL API backend
├── backend/           # API NestJS + Prisma ORM (PostgreSQL)
│   ├── prisma/        # Skema database & seed
│   └── src/           # Modul produk & Prisma service
├── docs/              # Dokumentasi & screenshot proyek
├── products.http      # Contoh request HTTP untuk endpoint produk
└── README.md
```

## Teknologi

- **Frontend**: React 19, Vite 8, React Router DOM 7, Tailwind CSS 4, Motion, Lucide React
- **Backend**: NestJS 11, Prisma ORM 6, PostgreSQL, Class Validator

## Cara Menjalankan

### 1. Backend (`LeleQu_V2/backend`)

```bash
cd LeleQu_V2/backend
npm install
# Pastikan .env sudah terisi DATABASE_URL PostgreSQL
npx prisma generate
npm run start:dev
```

### 2. Frontend (`LeleQu_V2/frontend`)

```bash
cd LeleQu_V2/frontend
npm install
# Salin .env.example menjadi .env jika perlu mengubah VITE_API_BASE_URL
npm run dev
```

Frontend berjalan secara default di `http://localhost:3000`.

### Build Produksi Frontend

```bash
cd LeleQu_V2/frontend
npm run build
```

## Akses Admin CMS

Dashboard Admin tidak ditautkan di navigasi publik dan dapat diakses langsung melalui URL:

- `/admin` (otomatis diarahkan ke `/admin/login` jika belum login)
