---
id: dokumentasi-devops
title: Dokumentasi DevOps SATUASA
sidebar_label: Dokumentasi DevOps
sidebar_position: 6
---

# Dokumentasi DevOps SATUASA

## 1. Pendahuluan

DevOps merupakan pendekatan dalam pengembangan perangkat lunak yang mengintegrasikan proses pengembangan dan pengelolaan sistem agar proses kerja tim menjadi lebih terstruktur dan efisien.

Pada pengembangan Sistem Informasi Data Organisasi Mahasiswa (SATUASA), bagian DevOps berfokus pada pengelolaan repository, penggunaan Git dan GitHub, pengaturan branch, perlindungan branch utama, serta pengelolaan dokumentasi teknis menggunakan Docusaurus.

## 2. Tools dan Teknologi

Tools dan teknologi yang digunakan dalam proses DevOps SATUASA meliputi:

| Tools | Kegunaan |
|---|---|
| Git | Mengelola perubahan kode dan dokumentasi |
| GitHub | Menyimpan repository dan mengelola kolaborasi tim |
| Visual Studio Code | Editor untuk pengembangan dan pengelolaan dokumentasi |
| Node.js | Menjalankan lingkungan pengembangan Docusaurus |
| Docusaurus | Membuat dan mengelola dokumentasi teknis sistem |

## 3. Repository Management

Pengelolaan repository dilakukan untuk menyimpan source code dan dokumentasi proyek SATUASA secara terstruktur.

Repository yang digunakan dalam pengembangan sistem meliputi:

- Repository Frontend
- Repository Backend
- Repository Dokumentasi Teknis

Repository dokumentasi digunakan untuk menyimpan dokumentasi teknis dari setiap bagian pengembangan sistem.

![Repository Dokumentasi](/img/DEVOPS/repository1.png)

![Repository Dokumentasi](/img/DEVOPS/repository2.png)

## 4. Branching Strategy

Pengelolaan branch dilakukan untuk memisahkan pengembangan fitur dari branch utama.

Branch yang digunakan pada repository Frontend dan Backend:

- `main` digunakan sebagai branch utama.
- `develop` digunakan sebagai branch pengembangan.

Pemisahan branch bertujuan untuk menjaga kestabilan branch utama dan mempermudah proses kolaborasi tim.

![Branch Repository](/img/DEVOPS/BRANCH.png)

## 5. Branch Protection

Branch protection diterapkan untuk menjaga keamanan dan kestabilan branch utama.

Ruleset yang digunakan adalah `Protect Main Branch`, dengan pengaturan:

- Require a pull request before merging.
- Block force pushes.

Konfigurasi ini membantu mengatur proses perubahan pada branch `main` agar perubahan dilakukan melalui pull request dan mencegah force push.

![Branch Protection]( /img/DEVOPS/RULESET.png)

## 6. Dokumentasi Teknis

Dokumentasi teknis SATUASA dikembangkan menggunakan Docusaurus.

Dokumentasi mencakup beberapa bagian, yaitu:

- UI/UX
- Frontend
- Backend
- Database
- Testing
- DevOps

Struktur dokumentasi disusun menggunakan folder pada direktori `docs` dan dikelola melalui konfigurasi sidebar Docusaurus.

![Struktur Dokumentasi]( /img/DEVOPS/struktur.png)

## 7. Local Development

Docusaurus dijalankan secara lokal untuk memeriksa dan memastikan dokumentasi dapat ditampilkan dengan baik sebelum dipublikasikan.

Perintah yang digunakan:

```bash
npm.cmd start
```
![Tampilan npm.cmd start]( /img/DEVOPS/npmcmd.png)

Perintah tersebut menjalankan server pengembangan Docusaurus sehingga dokumentasi dapat diakses melalui browser pada alamat:

```text
http://localhost:3000
```

![Tampilan LOCALHOST:3000]( /img/DEVOPS/LOCALHOST3000.png)

## 8. Git Workflow

Git digunakan untuk mengelola perubahan pada repository dokumentasi.

Alur kerja yang dilakukan meliputi:

1. Memeriksa perubahan file.
2. Menambahkan file ke staging.
3. Membuat commit.
4. Melakukan sinkronisasi dengan repository remote.
5. Melakukan push perubahan ke GitHub.

Perintah Git yang digunakan:

```bash
git status
git add .
git commit -m "Melengkapi dokumentasi teknis"
git pull --rebase origin main
git push origin main
```

![Git Status]( /img/DEVOPS/git-status.png)
![Git Commit]( /img/DEVOPS/git-commit.png)

## 9. Hasil Implementasi DevOps

Implementasi DevOps pada pengembangan Sistem Informasi Data Organisasi Mahasiswa (SATUASA) dilakukan untuk mendukung pengelolaan repository, konfigurasi lingkungan pengembangan, proses build, otomatisasi deployment dokumentasi, serta pemeriksaan sistem. Aplikasi SATUASA dijalankan secara lokal sesuai kesepakatan tim, sedangkan dokumentasi teknis dipublikasikan menggunakan GitHub Pages.

### 9.1 Environment Configuration

Environment Configuration merupakan proses menyiapkan lingkungan pengembangan agar aplikasi dan dokumentasi dapat dikelola serta dijalankan dengan baik.

Lingkungan pengembangan yang digunakan meliputi:

* Visual Studio Code sebagai code editor.
* Node.js sebagai runtime JavaScript.
* npm sebagai package manager.
* React dan Vite untuk pengembangan frontend.
* Node.js dan Express.js untuk backend.
* PostgreSQL sebagai sistem manajemen basis data.
* Git dan GitHub untuk version control dan pengelolaan repository.
* Docusaurus untuk dokumentasi teknis.

Instalasi dependency dilakukan menggunakan perintah npm install pada masing-masing project.

Bukti implementasi:

![NODE]( /img/DEVOPS/node-v.png)

![STRUKTUR BACKEND]( /img/DEVOPS/folder-backend.png)
![STRUKTUR FRONTEND]( /img/DEVOPS/folder-frontend.png)

![ISI PACKAGE.JSON BACKEND]( /img/DEVOPS/EK-backend.png)
![ISI PACKAGE.JSON FRONTEND]( /img/DEVOPS/EK-frontend.png)

### 9.2 Build Process

Build Process merupakan tahapan untuk mengubah dokumentasi Docusaurus menjadi kumpulan file statis yang siap dipublikasikan melalui GitHub Pages.

Proses build dilakukan melalui terminal Visual Studio Code menggunakan perintah:

npm run build

Setelah proses build selesai, Docusaurus menghasilkan folder build yang berisi file statis website dokumentasi.

Untuk memeriksa hasil build secara lokal, digunakan perintah:

npm run serve

Proses build berhasil ditandai dengan munculnya pesan:

[SUCCESS] Generated static files in "build".

#### Bukti implementasi:

![Proses npm run build]( /img/DEVOPS/build2.png)
![Proses npm run serve]( /img/DEVOPS/build1.png)

### 9.3 CI/CD Pipeline

CI/CD Pipeline diterapkan pada repository dokumentasi SATUASA menggunakan GitHub Actions. Otomatisasi ini digunakan untuk menjalankan proses build dan deployment dokumentasi setiap kali terdapat perubahan yang dikirimkan ke branch main.

Alur CI/CD yang diterapkan meliputi:

1. Pengembang melakukan perubahan pada file dokumentasi.
2. Perubahan disimpan dan dikirimkan ke repository GitHub melalui proses commit dan push.
3. GitHub Actions menjalankan workflow secara otomatis.
4. Docusaurus melakukan proses build.
5. Hasil build diunggah sebagai artifact GitHub Pages.
6. Website dokumentasi dipublikasikan melalui GitHub Pages.

Dengan penerapan CI/CD, pembaruan dokumentasi dapat dipublikasikan secara otomatis tanpa melakukan deployment secara manual.

#### Bukti implementasi:

![Deploy-docs.yml]( /img/DEVOPS/CICD.png)
![Status Workflow]( /img/DEVOPS/deploy.png)

### 9.4 Health Check

Health Check merupakan proses pemeriksaan untuk memastikan layanan yang digunakan dalam sistem dapat berjalan dan saling terhubung dengan baik.

Pemeriksaan pada aplikasi SATUASA dilakukan pada beberapa komponen, yaitu:

* Backend: memastikan server backend dapat dijalankan dan memberikan respons terhadap permintaan API.
* Database: memastikan backend dapat terhubung dengan database PostgreSQL.
* Dokumentasi: memastikan website dokumentasi dapat diakses melalui browser.

Pemeriksaan koneksi database dilakukan dengan melihat respons koneksi pada terminal backend. Sementara itu, pemeriksaan API dilakukan melalui endpoint health check apabila endpoint tersebut tersedia dan dapat diakses.

#### Bukti implementasi:

![Endpoint Health Check]( /img/DEVOPS/health%20check-B.png)

### 9.5 Deployment Verification

Deployment Verification merupakan tahap pemeriksaan untuk memastikan proses deployment dokumentasi telah berhasil dan website dapat diakses oleh pengguna.

Dokumentasi SATUASA dipublikasikan menggunakan GitHub Pages melalui alamat:

https://ameilia27.github.io/dokumentasi-sistem/

Verifikasi dilakukan dengan beberapa langkah:

1. Memastikan workflow GitHub Actions berhasil dijalankan.
2. Memastikan proses build dan deployment memperoleh status berhasil.
3. Membuka alamat website dokumentasi melalui browser.
4. Memastikan halaman dokumentasi dapat ditampilkan dengan baik.
5. Memastikan gambar dan tautan pada dokumentasi dapat diakses.

Aplikasi SATUASA sendiri tetap dijalankan secara lokal sesuai kesepakatan tim dan tidak dipublikasikan sebagai aplikasi produksi.

### Bukti implementasi:

#### Website Docusaurus dipublikasikan
![Website Docusaurus]( /img/DEVOPS/docu1.png)
![Website Docusaurus]( /img/DEVOPS/docu2.png)
![Website Docusaurus]( /img/DEVOPS/docu3.png)
![Website Docusaurus]( /img/DEVOPS/docu4.png)

#### Halaman GitHub Pages
![Halaman Github Pages]( /img/DEVOPS/github-pages.png)

#### Workflow Deployment
![Workflow Deployment]( /img/DEVOPS/deploy.png)