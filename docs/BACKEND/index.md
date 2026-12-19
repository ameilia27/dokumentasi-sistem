---
id: dokumentasi-backend
title: Dokumentasi Backend SATUASA
sidebar_label: Dokumentasi Backend
sidebar_position: 2
---

# Dokumentasi Backend SATUASA

Backend sistem informasi SATUASA (`sido-backend`) dibangun menggunakan **Node.js, Express.js, dan PostgreSQL** dengan nama database `satuasa_db`. Backend menggunakan arsitektur modular RESTful API.

## 1. Struktur Project dan Arsitektur Kode

### Struktur Project Backend

Kode sumber backend dipisahkan ke dalam beberapa direktori sesuai fungsinya agar mudah dikelola dan dikembangkan.

```text
sido-backend/
├── config/
│   └── db.js
├── controllers/
│   ├── adminController.js
│   ├── anggotaController.js
│   ├── authController.js
│   ├── kegiatanController.js
│   ├── kontakController.js
│   ├── organisasiController.js
│   ├── publicController.js
│   ├── strukturController.js
│   └── uploadController.js
├── middleware/
│   ├── authMiddleware.js
│   └── uploadMiddleware.js
├── routes/
│   ├── adminRoutes.js
│   ├── anggotaRoutes.js
│   ├── authRoutes.js
│   ├── kegiatanRoutes.js
│   ├── kontakRoutes.js
│   ├── organisasiRoutes.js
│   ├── publicRoutes.js
│   ├── strukturRoutes.js
│   └── uploadRoutes.js
├── uploads/
├── .env
├── index.js
└── package.json
```

Keterangan struktur:

- `config/db.js` : konfigurasi koneksi PostgreSQL menggunakan Pool.
- `controllers/` : berisi logika bisnis dan query SQL.
- `middleware/` : berisi middleware autentikasi dan upload file.
- `routes/` : berisi definisi endpoint API.
- `uploads/` : direktori penyimpanan file foto yang diunggah.
- `.env` : menyimpan variabel lingkungan seperti port, konfigurasi database, dan JWT Secret.
- `index.js` : entry point server Express.
- `package.json` : daftar dependensi proyek.

![Struktur Project Backend](/img/BACKEND/01-struktur-project-backend.png)

### Kode Routing dan Controller

Pemisahan jalur URL didefinisikan di dalam folder `routes/`, sedangkan logika bisnis dan perintah query SQL ke database PostgreSQL ditempatkan di dalam folder `controllers/`.

![Kode Routing dan Controller](/img/BACKEND/05-kode-routing-dan-controller.png)

---

## 2. Koneksi PostgreSQL dan Menjalankan Server Express

### Koneksi PostgreSQL

Backend terhubung ke database PostgreSQL `satuasa_db` menggunakan library `pg` dengan konfigurasi `Pool`.

Kredensial database disimpan di dalam file `.env`, meliputi:

- `DB_USER`
- `DB_HOST`
- `DB_NAME`
- `DB_PASSWORD`
- `DB_PORT`

![Koneksi PostgreSQL](/img/BACKEND/15-koneksi-postgresql.png)

### Menjalankan Server Express

Install seluruh dependensi proyek menggunakan perintah:

```bash
npm install
```

Pastikan service PostgreSQL aktif dan konfigurasi `.env` sudah sesuai.

Jalankan server Express dengan perintah:

```bash
node index.js
```

Server berjalan pada alamat:

```text
http://localhost:3000
```

Endpoint pengecekan status server tersedia pada:

```http
GET /health
```

Endpoint tersebut mengembalikan respons `200 OK` dengan pesan:

```text
Server berjalan dengan baik (OK)
```

![Server Express Berhasil Dijalankan](/img/BACKEND/02-server-express-berjalan.png)

---

## 3. Keamanan, Validasi Input, dan Error Handling

### Hashing Password dan Proteksi Endpoint

**Hashing Password**

Password admin di-hash sebelum disimpan ke database dan diverifikasi saat proses login. Hal ini dilakukan agar kredensial tidak tersimpan dalam bentuk teks biasa (*plain text*).

**Proteksi Endpoint (JWT)**

Rute yang memodifikasi data, seperti `POST`, `PUT`, dan `DELETE`, dilindungi menggunakan `authMiddleware.js`.

Client wajib mengirimkan header autentikasi:

```http
Authorization: Bearer <token>
```

![Hashing Password dan Proteksi Endpoint](/img/BACKEND/12-hashing-password-proteksi-endpoint.png)

### Validasi Input

Setiap request masuk divalidasi berdasarkan kelengkapan field wajib dan format datanya di sisi controller sebelum dieksekusi ke query SQL PostgreSQL.

Apabila data tidak lengkap atau tidak valid, sistem mengembalikan respons:

```http
400 Bad Request
```

![Validasi Input](/img/BACKEND/11-validasi-input.png)

### Error Handling

Proses pada controller dibungkus menggunakan blok `try-catch` untuk mengembalikan respons terstandar dalam format JSON beserta kode status HTTP yang sesuai.

| Kode Status | Keterangan |
|---|---|
| `200 OK` | Permintaan berhasil diproses. |
| `201 Created` | Data baru berhasil dibuat. |
| `400 Bad Request` | Input tidak valid atau data wajib tidak lengkap. |
| `401 Unauthorized` | Token JWT tidak disertakan, tidak valid, atau kedaluwarsa. |
| `403 Forbidden` | Akses tidak diizinkan. |
| `404 Not Found` | Data atau rute yang diminta tidak ditemukan. |
| `500 Internal Server Error` | Terjadi kesalahan pada server atau eksekusi query database. |

![Error Handling](/img/BACKEND/14-error-handling.png)

---

## 4. Daftar Endpoint API dan Pengujian

### A. Autentikasi Admin (`/api/auth`)

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `POST` | `/api/auth/login` | Publik | Login admin dan menghasilkan token JWT. |
| `POST` | `/api/auth/logout` | Admin (JWT) | Mengakhiri sesi login admin. |

**Bukti Pengujian API Login Admin**

![API Login Admin](/img/BACKEND/03-api-login-admin.png)

**Bukti Pengujian API Logout Admin**

![API Logout Admin](/img/BACKEND/04-api-logout-admin.png)

### B. Manajemen Anggota (`/api/anggota`)

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `GET` | `/api/anggota` | Publik / Admin | Menampilkan daftar seluruh anggota dan fitur pencarian. |
| `GET` | `/api/anggota/:id` | Publik / Admin | Menampilkan detail data anggota berdasarkan ID. |
| `POST` | `/api/anggota` | Admin (JWT) | Menambahkan data anggota baru. |
| `PUT` | `/api/anggota/:id` | Admin (JWT) | Memperbarui data anggota berdasarkan ID. |
| `DELETE` | `/api/anggota/:id` | Admin (JWT) | Menghapus data anggota berdasarkan ID. |

**Bukti Pengujian API CRUD Anggota**

![API CRUD Anggota](/img/BACKEND/06-api-crud-anggota.png)

**Bukti Pengujian API Pencarian dan Detail Anggota**

![API Pencarian dan Detail Anggota](/img/BACKEND/10-api-pencarian-detail-anggota.png)

### C. Manajemen Kegiatan (`/api/kegiatan`)

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `GET` | `/api/kegiatan` | Publik / Admin | Menampilkan daftar seluruh kegiatan. |
| `GET` | `/api/kegiatan/:id` | Publik / Admin | Menampilkan detail kegiatan berdasarkan ID. |
| `POST` | `/api/kegiatan` | Admin (JWT) | Menambahkan agenda atau dokumentasi kegiatan baru. |
| `PUT` | `/api/kegiatan/:id` | Admin (JWT) | Memperbarui data kegiatan. |
| `DELETE` | `/api/kegiatan/:id` | Admin (JWT) | Menghapus data kegiatan. |

**Bukti Pengujian API CRUD Kegiatan**

![API CRUD Kegiatan](/img/BACKEND/07-api-crud-kegiatan.png)

### D. Profil Organisasi (`/api/organisasi`)

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `GET` | `/api/organisasi` | Publik / Admin | Mengambil informasi profil organisasi. |
| `PUT` | `/api/organisasi` | Admin (JWT) | Memperbarui informasi profil organisasi. |

**Bukti Pengujian API Profil Organisasi**

![API Profil Organisasi](/img/BACKEND/08-api-profil-organisasi.png)

### E. Manajemen Kontak (`/api/kontak`)

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `GET` | `/api/kontak` | Publik / Admin | Mengambil informasi kontak dan pesan masuk. |
| `POST` | `/api/kontak` | Publik / Admin | Mengirim atau menambahkan data kontak. |
| `DELETE` | `/api/kontak/:id` | Admin (JWT) | Menghapus data kontak atau pesan. |

**Bukti Pengujian API Kontak**

![API Kontak](/img/BACKEND/09-api-kontak.png)

### F. Struktur Kepengurusan, Akses Publik, dan Admin

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| `GET`, `POST`, `PUT`, `DELETE` | `/api/struktur` | Publik / Admin | Mengelola data struktur kepengurusan. |
| `GET` | `/api/public/*` | Publik | Jalur pengambilan data khusus tampilan halaman publik. |
| `GET` | `/api/admin/*` | Admin (JWT) | Jalur data khusus dashboard administrator. |

---

## 5. Upload Foto dan Integrasi Frontend

### Upload Foto (`/api/upload`)

Backend menggunakan middleware `uploadMiddleware.js` untuk memproses pengiriman file gambar dengan format `multipart/form-data`.

File yang berhasil diunggah disimpan di folder `uploads/` dan dapat diakses secara statis melalui alamat:

```text
http://localhost:3000/uploads/<nama_file>
```

![Upload Foto](/img/BACKEND/13-upload-foto.png)

### Integrasi API dengan Frontend

Middleware CORS (`app.use(cors())`) telah diaktifkan pada `index.js`, sehingga aplikasi frontend dapat melakukan pertukaran data lintas port.

Seluruh 23 endpoint telah diuji secara mandiri menggunakan Thunder Client dan terhubung dengan database PostgreSQL `satuasa_db`.

![Integrasi API dengan Frontend](/img/BACKEND/16-integrasi-api-frontend.png)