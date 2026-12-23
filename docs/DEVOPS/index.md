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

Hasil implementasi DevOps pada proyek SATUASA meliputi pengelolaan repository GitHub, penerapan branching strategy, konfigurasi perlindungan branch utama, serta pengembangan dokumentasi teknis menggunakan Docusaurus.

Seluruh proses tersebut mendukung pengelolaan proyek agar lebih terstruktur dan memudahkan kolaborasi antaranggota tim.