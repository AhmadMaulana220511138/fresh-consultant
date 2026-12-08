# Fresh Consultant – Landing Page (HTML + Bootstrap 5)

Website Fresh Consultant merupakan landing page statis untuk PT Fresh Galang Mandiri yang menyediakan informasi perusahaan, layanan pelatihan K3, artikel, aktivitas perusahaan, serta informasi kontak. Website dikembangkan menggunakan HTML5, CSS3, JavaScript, dan Bootstrap 5 tanpa menggunakan PHP maupun database.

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

## Cara Menjalankan

Website menggunakan file navbar dan footer terpisah di dalam folder `partials/` yang dimuat menggunakan JavaScript Fetch API. Oleh karena itu, website harus dijalankan melalui web server lokal dan tidak bisa berjalan secara optimal jika dibuka langsung dengan klik dua kali file HTML.

Cara menjalankan:

- **VS Code:** Instal ekstensi Live Server, kemudian klik *Go Live*.
- **Terminal:** Jalankan perintah berikut:

```bash
python -m http.server 8000
```

Kemudian buka browser dan akses:

`http://localhost:8000`

Website dapat dipublikasikan menggunakan GitHub Pages, Netlify, atau layanan hosting statis lainnya.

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
        └── (file gambar dan aset website)
```

## Teknologi yang Digunakan

- **HTML5** – Membuat struktur halaman website.
- **CSS3** – Mengatur tampilan, warna, layout, dan responsivitas.
- **Bootstrap 5** – Membantu membuat layout dan komponen website responsif.
- **JavaScript** – Mengatur interaksi dan pemuatan komponen navbar serta footer.
- **Bootstrap Icons** – Menampilkan ikon pada berbagai bagian website.
- **Google Fonts** – Menggunakan font Inter dan Montserrat.

## Fitur Website

- Halaman beranda yang menampilkan informasi utama perusahaan.
- Halaman tentang kami untuk memperkenalkan profil perusahaan.
- Halaman pelatihan untuk menampilkan program pelatihan yang tersedia.
- Halaman detail pelatihan untuk menampilkan informasi pelatihan secara lengkap.
- Halaman pendaftaran untuk calon peserta pelatihan.
- Halaman artikel untuk menampilkan informasi dan berita seputar K3.
- Halaman aktivitas untuk menampilkan dokumentasi kegiatan perusahaan.
- Halaman kontak untuk menyediakan informasi komunikasi perusahaan.
- Navbar dan footer menggunakan komponen terpisah.
- Navigasi antarhalaman.
- Desain responsif untuk desktop, tablet, dan smartphone.

## Penjelasan Penggunaan AI

> Isi dengan jujur sebelum dikumpulkan.

- **Dibantu AI:** Membantu menyusun struktur HTML, memberikan referensi desain CSS, membuat layout responsif menggunakan Bootstrap 5, serta membantu penulisan dan perbaikan kode JavaScript.
- **Saya perbaiki/kerjakan sendiri:** Menyesuaikan desain website dengan kebutuhan Fresh Consultant, mengatur layout dan spacing, menyesuaikan warna dan tipografi, mengatur navigasi antarhalaman, serta melakukan penyesuaian tampilan setiap halaman.
- **Verifikasi:** Melakukan pengujian website menggunakan browser Google Chrome, memeriksa navigasi antarhalaman, memastikan navbar dan footer dapat dimuat, serta mengecek tampilan website pada ukuran desktop dan smartphone.

---

**Fresh Consultant – PT Fresh Galang Mandiri**