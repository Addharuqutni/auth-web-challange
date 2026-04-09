# Web Auth System - Technical Assessment

Aplikasi sistem autentikasi sederhana yang di-build menggunakan Next.js App Router, TailwindCSS, dan Prisma ORM dengan keamanan berbasis JWT (JSON Web Tokens) dan HttpOnly cookies.

## Arsitektur & Tech Stack
* **Frontend:** React.js via Next.js (App Router), TailwindCSS untuk *styling*.
* **Backend:** Node.js via Next.js API Routes.
* **Database:** MySQL dengan **Prisma ORM**.
* **Keamanan:**
  * Endpoint login dilindungi *Rate Limiter* in-memory.
  * Autentikasi dengan JSON Web Tokens (`jsonwebtoken`).
  * Token disimpan secara aman memakai *HttpOnly Cookies* (menahan XSS attack).
  * Password hashing menggunakan `bcrypt`.
* **Deployment yang Direkomendasikan:** Vercel (karena sangat cocok untuk monolitik Next.js App) dipadukan dengan Database Cloud seperti Aiven MySQL, PlanetScale, atau Supabase.

## Fitur Unggulan (Termasuk Bonus)
- ✅ Form Login responsif (Email & Password).
- ✅ Validasi sisi klien pada format email.
- ✅ Tombol Toggle **Show/Hide Password**.
- ✅ **Dark Mode** switcher bawaan via `next-themes`.
- ✅ Proteksi Route `/dashboard` via Server Components & Middleware.
- ✅ *Loading animation state* & Error Toast handling (Bonus).
- ✅ Rate-limiter untuk menghindari *Brute-Force Attack* (Maksimal 5x coba/menit).

## Cara Menjalankan Proyek secara Lokal

### 1. Persiapan Kebutuhan
Pastikan Node.js v18+ dan database MySQL lokal (seperti Laragon atau XAMPP).

### 2. Kloning & Instalasi
Kloning repositori ini dan install dependencies-nya:
```bash
git clone 
cd web_auth
npm install
```

### 3. Konfigurasi Environment & Database
Salin (atau ubah) `.env` dengan kredensial database Anda. Misalnya, untuk MySQL di Laragon:
```env
DATABASE_URL="mysql://root:@localhost:3306/web_auth"
JWT_SECRET="rahasia"
```

Jalankan perintah ini untuk sinkronisasi tabel:
```bash
npx prisma db push
```

### 4. Membuat Akun Tester (Seeder)
Agar bisa login, harus punya akun di database. Jalankan file seeder bawaan menggunakan `tsx`:
```bash
npx tsx src/scripts/seed.ts
```
> Akun Default Tester:  
> **Email:** `admin@example.com`  
> **Password:** `password123`

### 5. Menjalankan Server Development
```bash
npm run dev
```

Buka browser dan navigasi ke `http://localhost:3000`. Coba login dengan kredensial tester di atas. Jika Anda coba menembus `/dashboard` tanpa login, maka aplikasi akan menolak akses tersebut dan langsung mengarahkan Anda (redirect) kembali ke `/login`.

![alt text](image.png)
![alt text](image-2.png)

![alt text](image-1.png)
![alt text](image-3.png)