# Fresh Consultant – Landing Page

Website Fresh Consultant merupakan landing page statis untuk PT Fresh Galang Mandiri yang menyediakan informasi perusahaan, program pelatihan K3, artikel, aktivitas perusahaan, dan informasi kontak.

Website dikembangkan menggunakan HTML5, CSS3, JavaScript, dan Bootstrap 5 serta telah dipublikasikan menggunakan Vercel.

## Live Demo

Website dapat diakses melalui link berikut:

**https://fresh-consultant.vercel.app/index.html**

## Halaman Website

| Halaman | Berkas |
|---|---|
| Beranda | `index.html` |
| Tentang Kami | `tentang-kami.html` |
| Pelatihan | `daftar-pelatihan.html` |
| Detail Pelatihan | `detail-pelatihan.html` |
| Pendaftaran Pelatihan | `pendaftaran-pelatihan.html` |
| Artikel | `artikel.html` |
| Aktivitas | `aktivitas.html` |
| Kontak | `kontak.html` |

## Teknologi yang Digunakan

- **HTML5** – Membuat struktur halaman website.
- **CSS3** – Mengatur tampilan, warna, layout, dan responsivitas.
- **Bootstrap 5** – Membantu membuat layout dan komponen website responsif.
- **JavaScript** – Mengatur interaksi website serta pemuatan komponen navbar dan footer.
- **Bootstrap Icons** – Menampilkan ikon pada berbagai bagian website.
- **Google Fonts** – Menggunakan font Inter dan Montserrat.
- **Vercel** – Digunakan untuk hosting dan deployment website.

## Struktur Folder

```text
Fresh-Consultant/
│
├── index.html
├── tentang-kami.html
├── daftar-pelatihan.html
├── detail-pelatihan.html
├── pendaftaran-pelatihan.html
├── artikel.html
├── aktivitas.html
├── kontak.html
│
├── partials/
│   ├── navbar.html
│   └── footer.html
│
└── assets/
    ├── css/
    │   └── main.css
    │
    ├── js/
    │   ├── include.js
    │   └── main.js
    │
    └── img/
        └── (gambar dan aset website)
```

## Cara Menjalankan Project

### 1. Menjalankan Secara Lokal

Pastikan sudah menginstal Visual Studio Code dan membuka folder project.

Website menggunakan JavaScript Fetch API untuk memuat navbar dan footer dari folder `partials/`, sehingga perlu dijalankan melalui web server lokal.

Cara menjalankan:

- Buka project menggunakan Visual Studio Code.
- Instal ekstensi Live Server.
- Klik kanan pada file `index.html`.
- Pilih **Open with Live Server**.

Alternatif menggunakan terminal:

```bash
python -m http.server 8000
```

Kemudian buka browser:

```text
http://localhost:8000
```

### 2. Mengakses Website Secara Online

Website telah di-deploy menggunakan Vercel sehingga dapat diakses secara online melalui:

https://fresh-consultant.vercel.app/index.html

## Fitur Website

- Halaman beranda yang menampilkan informasi utama perusahaan.
- Halaman tentang kami untuk memperkenalkan profil perusahaan.
- Halaman pelatihan untuk menampilkan program pelatihan K3.
- Halaman detail pelatihan untuk menampilkan informasi pelatihan.
- Formulir pendaftaran pelatihan.
- Halaman artikel untuk menampilkan informasi seputar K3.
- Halaman aktivitas untuk menampilkan dokumentasi kegiatan perusahaan.
- Halaman kontak untuk informasi komunikasi perusahaan.
- Navbar dan footer menggunakan komponen terpisah.
- Navigasi antarhalaman.
- Desain responsif untuk desktop, tablet, dan smartphone.

## Deployment

Project di-hosting menggunakan Vercel dengan menghubungkan repository GitHub ke Vercel.

Setiap perubahan yang di-push ke repository GitHub dapat digunakan untuk memperbarui deployment website secara otomatis sesuai konfigurasi project.

## Penjelasan Penggunaan AI

> Penjelasan berikut perlu disesuaikan dengan proses pengerjaan yang benar-benar dilakukan.

- **Dibantu AI:** Menggunakan ChatGPT dan Claude untuk membantu menyusun struktur HTML, memberikan referensi desain CSS, membuat layout responsif menggunakan Bootstrap 5, serta membantu penulisan dan perbaikan kode JavaScript.
- **Saya perbaiki/kerjakan sendiri:** Menyesuaikan desain website dengan kebutuhan Fresh Consultant, mengatur layout dan spacing, menyesuaikan warna dan tipografi, mengatur navigasi antarhalaman, serta melakukan penyesuaian tampilan pada setiap halaman.
- **Verifikasi:** Melakukan pengujian website melalui browser Google Chrome, memeriksa navigasi antarhalaman, memastikan navbar dan footer dapat dimuat, mengecek tampilan responsif, serta melakukan deployment menggunakan Vercel.

---

**Fresh Consultant – PT Fresh Galang Mandiri**
