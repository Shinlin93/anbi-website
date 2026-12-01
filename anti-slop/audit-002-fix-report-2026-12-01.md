# Laporan perbaikan audit 002

Tanggal: 2026-12-01
Nomor yang disetujui: 1, 2, 3, 4, 5, 6, 7
Nomor 8: tidak diubah. Pemilik situs mengonfirmasi bahwa semua logo klien, alamat email, dan nomor WhatsApp adalah data nyata.
Nomor 9 sampai 17: tidak disentuh.

Semua perubahan dibuat di source (`components/`, `templates/`, `content/`, `assets/`, `build.js`), lalu `node build.js` dijalankan ulang.

## Perubahan per nomor

### 1. Em dash (R-02): SELESAI
- `content/blog/*.html`: pola "**Judul** — penjelasan" diganti titik dua, sedangkan "— mulai dari" diganti koma.
- `components/why-anbi.html`: "di awal, tanpa biaya tersembunyi." dan "hingga SDM: cukup satu mitra."
- `components/footer.html`, `footer-blog.html`: "(ANBI Consulting), konsultan..."
- Title halaman (`index.template.html`, `templates/blog-*.template.html`): " — " diganti " | ".
- `build.js`: penggantian otomatis em dash menjadi koma dihapus. Source sudah bersih, dan penggantian itulah yang dulu menghasilkan "(ANBI Consulting) , konsultan".

### 2. Link footer mati di /services/ (R-24, R-26): SELESAI
- Lima link kolom "Layanan" di `components/footer.html` dan `footer-blog.html` sekarang mengarah ke `/services/`, sama di semua halaman.

### 3. Toggle bahasa (R-26, C-2): SELESAI
- `assets/js/main.js` ditulis ulang:
  - Kamus bahasa Inggris dilengkapi untuk semua teks di 5 halaman (sekitar 190 entri, dikelompokkan per halaman/section).
  - Pilihan bahasa disimpan di `localStorage`, jadi tetap terbawa saat pindah halaman.
  - `aria-label` dan `alt` ikut diterjemahkan, begitu juga title halaman.
  - Pencocokan teks tidak lagi bergantung pada spasi dan baris baru, sehingga "© 2026 ... Seluruh hak cipta dilindungi." sekarang ikut diterjemahkan.
- Navbar di source sekarang berbahasa Indonesia (Tentang, Layanan, Klien, Mengapa ANBI, Blog, Kontak) dan berubah ke bahasa Inggris saat ENG dipilih.
- Isi artikel blog tidak diterjemahkan. Isinya ditandai `lang="id"` dan `data-no-translate`, dan dalam mode ENG muncul catatan: "This article is currently available in Indonesian only." Judul, ringkasan, sidebar, dan CTA artikel tetap diterjemahkan.

### 4. Focus ring (R-32): SELESAI
- Diganti dengan focus ring dua warna: garis luar `--navy-darker` 3px dan garis dalam putih 2px. Garis gelap terlihat di latar terang, garis putih terlihat di section navy, footer, dan hero foto.
- Outline gold khusus untuk toggle bahasa dihapus (kontrasnya hanya 2.34:1).

### 5. Menu mobile (R-32): SELESAI
- Menu yang tertutup sekarang `visibility: hidden` setelah animasi geser selesai, jadi tidak bisa lagi dijangkau dengan Tab maupun dibaca screen reader.
- Escape menutup menu dan mengembalikan fokus ke tombol hamburger.
- Saat menu dibuka, fokus langsung pindah ke link pertama.

### 6. Area sentuh (R-03): SELESAI
- Tombol IND, ENG, dan hamburger sekarang masing-masing 44x44px. Label bahasa naik dari 11px ke 12px.

### 7. Kontras (R-25): SELESAI
| Elemen | Sebelum | Sesudah |
|---|---|---|
| Eyebrow dan tanggal blog (token baru `--sage-text` #4A6B59) | 3.25:1 | 5.35:1 (off-white), 5.01:1 (soft-blue) |
| Eyebrow di navy (token baru `--gold-light` #E2C48A) | 3.46:1 | 4.82:1 di ujung terang |
| Label tombol WhatsApp (latar #0E8043) | 2.45:1 | 5.02:1 |
| Breadcrumb dan meta artikel (putih 70%) | 4.08:1 | 7.79:1 |
| Teks footer di atas foto | bergantung foto (overlay 0.35) | minimal 5.58:1, bahkan jika piksel foto putih penuh (overlay minimal 0.86, teks putih 75-82%) |

`--sage` dan `--gold` tetap dipakai untuk elemen dekoratif seperti titik, ikon, dan tombol. Token baru hanya dipakai untuk teks kecil.

## Click-through (R-35)

Situs dijalankan lokal (`python -m http.server 8000`) dan dicek di browser:

- Klik ENG di homepage: `lang="en"`, 0 teks Indonesia tersisa, title berubah, `localStorage` berisi "en".
- Buka `/services/`, `/blog/`, dan kedua artikel: semuanya langsung tampil dalam bahasa Inggris, dengan 0 teks atau atribut Indonesia tersisa. Catatan "Indonesian only" muncul di kedua artikel.
- Klik IND: kembali ke bahasa Indonesia, tersimpan "id", dan navbar menampilkan Tentang, Layanan, Klien, Mengapa ANBI, Blog, Kontak.
- Anchor `#...` di kelima halaman: 0 yang rusak (sebelumnya 5 di `/services/`).
- Em dash di semua HTML hasil build: tidak ada.
- Mobile 375px: tidak ada overflow horizontal. Tombol IND, ENG, dan hamburger masing-masing 44x44px.
- Menu mobile tertutup: link tidak bisa difokus (`visibility: hidden`).
- Menu dibuka: terlihat, `aria-expanded="true"`, fokus di link pertama.
- Escape: menu tertutup, `aria-expanded="false"`, fokus kembali ke hamburger.
- Focus ring pada tombol CTA gold di section navy: cincin putih dan gelap terlihat jelas (dicek lewat screenshot).
- Console: tidak ada error.

## Catatan

- Kalau nanti ada teks Indonesia baru di components atau template, tambahkan juga terjemahannya di `TRANSLATIONS_EN` (bagian atas `assets/js/main.js`). Kalau tidak ditambahkan, teks itu tetap tampil dalam bahasa Indonesia saat mode ENG.
- `.claude/launch.json` dibuat hanya untuk menjalankan server lokal saat verifikasi. File ini boleh dihapus.
