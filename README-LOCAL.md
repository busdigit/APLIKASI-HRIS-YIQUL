# 🌟 HRIS YIQUL - Localhost Development Environment
**Yayasan Islam Qudwatul Ummah Lebak (BUSdigit Engine)**

Panduan menjalankan aplikasi HRIS YIQUL di komputer lokal (**localhost**) secara mandiri dan utuh tanpa hambatan!

---

## 🚀 Cara Menjalankan (2 Pilihan Mudah)

### Pilihan 1: Satu Kali Klik (Paling Cepat untuk Windows)
Cukup **double-click** file:
```
start-local.bat
```
Server akan langsung menyala dan browser Anda akan terbuka secara otomatis ke alamat `http://localhost:3000`.

---

### Pilihan 2: Menggunakan Terminal / Command Prompt
Buka terminal (PowerShell / CMD) di folder ini, lalu jalankan salah satu:
```bash
node server.js
```
atau jika menggunakan npm:
```bash
npm start
```
Untuk mode pengembangan dengan auto-reload (watch mode):
```bash
npm run dev
```

---

## 🌐 Akses Aplikasi
- **URL Utama**: [http://localhost:3000](http://localhost:3000)
- **API Status**: [http://localhost:3000/api/status](http://localhost:3000/api/status)

---

## 🔑 Akun & Kredensial Login Demo
Anda dapat langsung login menggunakan akun demo berikut:

| Peran | Username / NIP | Password | Nama Lengkap |
|---|---|---|---|
| **Admin HRD** | `admin` | *(bebas / apa saja)* | Bustomi (Admin) |
| **Pegawai / Guru** | `1974112220130` | *(bebas / apa saja)* | Ika Dartiah |
| **Pegawai** | `1978121720030719-02` | *(bebas / apa saja)* | Nurul Falhah Bey |

> *Tips:* Pada mode preview localhost, validasi akun telah dilengkapi dengan sistem bypass demo otomatis yang responsif dan cepat.

---

## ✨ Fitur-Fitur yang Aktif di Localhost
1. **Dynamic Template Compiler**: Server otomatis merakit `index.html` dengan menyisipkan `css.html`, `views.html`, `modals.html`, dan `js.html` secara instan setiap kali halaman dimuat (tidak butuh build step).
2. **Animasi Bootstrap 3.5.0 Modern**: Transisi modal pop & smooth backdrop, indikator loading spinner, dan top slim laser progress bar.
3. **Background Media Al-Qudwah**: Menampilkan gerbang utama Al-Qudwah (`al-qudwah-gate.jpg`) dan logo resolusi tinggi (`logo.png`).
4. **Interactive Floating Particles**: Efek partikel melayang (Love, Koin, Buku) yang dapat diaktifkan/dinonaktifkan melalui tombol sakelar di pojok.
5. **Presensi Mandiri & Biometrik Kamera**: Uji coba pengambilan foto presensi selfie secara real-time di browser.
6. **Bisyaroh & Slip Gaji**: Cetak, unduh PDF, dan pratinjau slip gaji pegawai lengkap dengan format rincian tunjangan dan potongan.
7. **Sesi Aktif & Real-time Live Clock**: Jam digital WIB aktif dan greeting ucapan selamat pagi/siang/sore otomatis.

---

## 🛑 Cara Menghentikan Server
Di jendela terminal atau Command Prompt yang sedang menjalankan server, tekan tombol:
```
Ctrl + C
```
Lalu ketik `Y` jika diminta konfirmasi.
