# Prototipe Interaktif v2 — Website Kost Griya Bagoes (HTML/CSS/JS Statis)

Folder ini berisi **Prototipe Interaktif v2** murni client-side (HTML5, CSS3 Design System *Sage & Forest*, dan Vanilla JavaScript + `localStorage`) untuk pengumpulan link tugas **Progress Report sampai Tahap Prototyping**.

Seluruh path menggunakan **path relatif (`./...`)** tanpa ketergantungan backend maupun database, sehingga dapat langsung dibuka secara lokal maupun di-deploy ke hosting statis.

## Cara Membuka / Deploy Sekali Langkah

1. **Netlify Drop (Drag & Drop):**
   - Buka `https://app.netlify.com/drop`.
   - Seret dan lepas (*drag & drop*) folder `prototype-v2-griya-bagoes` ini langsung ke halaman Netlify Drop.
2. **GitHub Pages / Cloudflare Pages / Vercel Static:**
   - Unggah isi folder `prototype-v2-griya-bagoes` sebagai root static site (`index.html` berada di root).
3. **Buka Lokal:**
   - Klik ganda `index.html` pada browser modern (Chrome, Edge, Firefox, Safari).

## Daftar Halaman & Fitur Interaktif

### Sisi Publik (Calon Penyewa)
- `./index.html` — **Beranda**: Live counter (`70` dari `71` kamar tersedia di `4` lantai), pratinjau 6 kamar tersedia, **4 Fasilitas Bersama** (*Ruang Tamu, Rooftop di atas Lantai 4, Dapur Bersama, Area Parkir*), **Grid Informasi 2×2**, serta footer dengan akses *Masuk Admin*.
- `./kamar.html` — **Daftar / Katalog Kamar**: `71` kamar sewa dikelompokkan per lantai (Ruang Server No. `21` tersembunyi), lengkap dengan Filter Status (*Semua, Tersedia, Terisi*) dan Filter Lantai (*Semua Lantai, Lantai 1–4*).
- `./detail.html?no=13` — **Detail Kamar**: Menampilkan atribut kamar, `6` fasilitas default, placeholder jujur *"Foto kamar belum tersedia"*, panel *Informasi Pemesanan & Pembayaran* terpisah dari blok *Catatan* berformat WIB, serta tombol WhatsApp otomatis dengan nomor kamar.

### Sisi Admin (Simulasi Pengelola)
- `./admin-login.html` — **Login Admin**: Kredensial demo terisi otomatis (`admin` / `admin123`) serta tombol **Masuk Mode Demo Sekali Klik**.
- `./admin-dashboard.html` — **Dashboard Admin**: KPI `71` kamar sewa (`70` Tersedia, `1` Terisi), banner informasi **Ruang Server No. 21 (`Hanya-Baca`)**, dan **Papan Status Kamar 4 Lantai** interaktif (klik petak kamar untuk mengubah status dalam 2 klik; perubahan langsung tersinkronisasi ke sisi Publik melalui `localStorage`).
- `./admin-kamar.html` — **Kelola Kamar**: Tabel & kartu responsif seluruh `72` ruang fisik dengan tab filter (*Semua 72, Tersedia, Terisi, Operasional*), filter lantai, pencarian nomor kamar, ubah status cepat, dan hapus kamar dengan modal konfirmasi.
- `./admin-form.html` — **Tambah / Edit Kamar**: Aturan balkon otomatis (Lantai 1 terkunci *"Tidak ada"*, Lantai 2–4 default *"Ada"*), `6` fasilitas default tercentang, simulasi unggah foto client-side, dan pratinjau kartu kamar secara langsung (*live preview*).
