# 🎬 CineVault – Movie List App
> CP2 Project: React + TypeScript + Vite + Tailwind CSS + ShadCN UI

## ✅ Fitur (sesuai requirement CP2)
- [x] Fetch data dari API film (TMDB / fake data fallback)
- [x] Tampil dalam grid menggunakan Tailwind CSS
- [x] Styling card menggunakan **Tailwind CSS** + **ShadCN UI**
- [x] Halaman **Favorites** dengan Private Route
- [x] Simulasi **token login/logout** + penyimpanan di **localStorage**
- [x] Search film
- [x] Pagination

## 🚀 Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Setup API Key (opsional)
Tanpa API key, app tetap berjalan dengan **20 film dummy**.

Untuk data real dari TMDB:
1. Daftar gratis di https://www.themoviedb.org/settings/api
2. Copy file `.env.example` menjadi `.env`
3. Isi `VITE_TMDB_API_KEY=` dengan API key kamu

```bash
cp .env.example .env
```

### 3. Jalankan development server
```bash
npm run dev
```

Buka http://localhost:5173

## 🔐 Login Demo
```
Username: admin
Password: password123
```

Token disimpan di `localStorage` dengan key `auth_token`.

## 📁 Struktur Project
```
src/
├── components/
│   ├── ui/          # ShadCN components (Button, Input, Badge)
│   ├── Navbar.tsx
│   ├── MovieCard.tsx
│   ├── SkeletonCard.tsx
│   └── PrivateRoute.tsx
├── context/
│   └── AuthContext.tsx   # Login/logout + token management
├── hooks/
│   └── useFavorites.ts   # Favorites dengan localStorage
├── pages/
│   ├── HomePage.tsx      # Movie grid + search
│   ├── LoginPage.tsx     # Form login simulasi
│   └── FavoritesPage.tsx # Private route
├── services/
│   └── movieApi.ts       # Fetch API + fake data fallback
└── types/
    └── movie.ts          # TypeScript interfaces
```

## 🛠 Tech Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS
- ShadCN UI (Button, Input, Badge)
- React Router v6
- Lucide React (icons)
