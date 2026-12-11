# Aven Rooms

Aven Rooms adalah aplikasi web untuk katalog dan pengelolaan perangkat elektronik bekas. Pengunjung dapat melihat unit, mengajukan pencarian perangkat, menitipkan unit untuk dijual, dan membuat pesanan. Admin dapat mengelola unit, foto, checklist QC, request, pesanan, serta transaksi.

## Teknologi

- PHP 8.x dengan PDO
- MySQL atau MariaDB
- HTML, CSS, dan JavaScript
- XAMPP untuk pengembangan lokal

## Persyaratan

- XAMPP dengan Apache dan MySQL aktif
- PHP dengan ekstensi PDO MySQL, Fileinfo, dan mbstring aktif
- phpMyAdmin untuk mengimpor database

## Menjalankan di XAMPP

1. Letakkan repository di folder:

       C:\xampp\htdocs\aven_rooms

2. Buka XAMPP Control Panel, lalu jalankan Apache dan MySQL.

3. Buat database bernama aven_rooms di phpMyAdmin. Gunakan charset utf8mb4.

4. Import file SQL berikut secara berurutan ke database aven_rooms:

       database/001_schema.sql
       database/002_hardening.sql
       database/seed_dev.sql

   Peringatan: seed_dev.sql khusus database pengembangan lokal. Skrip ini menghapus data contoh dari sejumlah tabel sebelum memasukkan seed baru. Jangan jalankan di database yang berisi data yang ingin dipertahankan.

5. Salin konfigurasi contoh:

       Copy-Item htdocs\config\config.example.php htdocs\config\config.php

6. Buka htdocs/config/config.php dan sesuaikan host, nama database, username, dan password MySQL lokal. File config.php diabaikan Git; jangan commit kredensial atau password.

7. Buka aplikasi:

       http://localhost/aven_rooms/htdocs/

   Halaman login:

       http://localhost/aven_rooms/htdocs/pages/login.html

   Dashboard admin:

       http://localhost/aven_rooms/htdocs/pages/admin/index.html

Gunakan hostname localhost secara konsisten untuk halaman dan API agar cookie sesi PHP tetap sama.

## Akun Pengembangan

Setelah menjalankan seed_dev.sql, akun berikut tersedia untuk pengembangan lokal:

| Peran | Email | Password |
| --- | --- | --- |
| Admin | admin@avenrooms.test | admin123 |
| Customer | budi@example.com | user123 |
| Customer | sari@example.com | user123 |

Akun tersebut hanya untuk database lokal. Jangan gunakan kredensial contoh pada lingkungan publik atau produksi.

## Fitur

### Pengunjung dan customer

- Melihat katalog dan detail unit gadget.
- Mencari perangkat.
- Registrasi, login, logout, dan melihat profil.
- Mengajukan pencarian perangkat dan melihat status request.
- Membuat pesanan dan melihat pesanan sendiri.
- Membuat pengajuan titip jual dan melihat pengajuan sendiri.
- Menghitung biaya layanan berdasarkan harga.

### Admin

- Mengelola unit gadget: tambah, lihat, ubah, dan hapus.
- Mengunggah dan menghapus foto unit.
- Mengelola item checklist QC unit.
- Melihat dan memperbarui status request.
- Melihat dan memperbarui pesanan.
- Melihat laporan pendapatan dan transaksi.

## Struktur Direktori

    database/                 Skema, hardening, dan data seed lokal
    htdocs/api/                Endpoint API PHP
    htdocs/assets/css/         Stylesheet
    htdocs/assets/js/          JavaScript frontend
    htdocs/config/             Konfigurasi aplikasi
    htdocs/includes/           Koneksi database, auth, response, dan helper
    htdocs/pages/              Halaman customer dan admin
    htdocs/uploads/units/      File media unit yang diunggah

## Endpoint API

Endpoint menerima dan mengembalikan JSON, kecuali upload file yang menggunakan multipart/form-data. Respons sukses dibungkus dalam properti data; error dikembalikan dalam properti error. Endpoint admin memerlukan sesi admin.

### Auth

| Method | Endpoint | Kegunaan |
| --- | --- | --- |
| POST | /api/auth/register.php | Registrasi customer |
| POST | /api/auth/login.php | Login dan membuat sesi |
| POST | /api/auth/logout.php | Logout |
| GET | /api/auth/me.php | Mendapatkan profil akun yang login |

### Unit, foto, dan QC

| Method | Endpoint | Kegunaan |
| --- | --- | --- |
| GET | /api/units/list.php | Daftar unit |
| GET | /api/units/detail.php?id=ID | Detail unit |
| GET | /api/units/photos.php?unit_id=ID | Daftar foto unit |
| GET | /api/units/qc.php?unit_id=ID | Daftar item QC |
| POST | /api/admin/units_create.php | Tambah unit (admin) |
| PUT | /api/admin/units_update.php | Ubah unit (admin) |
| DELETE | /api/admin/units_delete.php | Hapus unit (admin) |
| POST | /api/admin/units_upload.php | Upload foto unit (admin, multipart/form-data) |
| DELETE | /api/admin/units_photo_delete.php | Hapus foto unit (admin) |
| POST | /api/admin/qc_create.php | Tambah item QC (admin) |
| PUT | /api/admin/qc_update.php | Ubah item QC (admin) |
| DELETE | /api/admin/qc_delete.php | Hapus item QC (admin) |

### Pesanan, request, dan transaksi

- /api/orders/ — membuat pesanan dan melihat pesanan milik akun.
- /api/device-requests/ — membuat, melihat, dan mengambil detail request milik akun.
- /api/consignments/ — membuat dan melihat pengajuan titip jual.
- /api/fees/calculate.php — menghitung biaya layanan.
- /api/transactions/mine.php — melihat transaksi milik akun.
- /api/admin/ — endpoint admin untuk request, pesanan, dan laporan pendapatan.

Lihat file PHP di htdocs/api untuk format body dan parameter tiap endpoint.

## Upload Foto

File foto disimpan di htdocs/uploads/units dan path-nya dicatat pada tabel unit_photos. Pastikan Apache dapat menulis ke folder tersebut. Endpoint upload memvalidasi format file dan ukuran file.

## Catatan Keamanan

- Jangan commit htdocs/config/config.php, password, atau kredensial database.
- Seed dan akun contoh hanya untuk pengembangan lokal.
- Gunakan HTTPS, konfigurasi database terpisah, dan akun admin dengan password kuat saat deployment.
- Endpoint admin mengandalkan sesi PHP; akses halaman dan API melalui origin yang sama.

