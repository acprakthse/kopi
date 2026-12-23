# Plata Boga Indonesia

Buka `index.html` lewat Chrome, Edge, atau browser modern lain. Jika menggunakan ZIP, ekstrak semua isinya dahulu. Website statis ini tidak membutuhkan instalasi, server, atau internet untuk pratinjau. Aktifkan JavaScript. Bahasa awal adalah Inggris. Browser menyimpan pilihan bahasa jika penyimpanan lokal tersedia.

## Perbarui katalog

Buka `coffee-data.js` di editor teks, ubah nilainya, simpan dalam UTF-8, lalu muat ulang halaman. Pertahankan tanda petik, kurung, dan koma. Dalam pasangan teks, nilai pertama untuk bahasa Inggris dan kedua untuk bahasa Indonesia. Gunakan teks biasa dari sumber tepercaya.

| Bagian | Kegunaan |
| --- | --- |
| `email` | Alamat tujuan tim ekspor. Biarkan kosong untuk pratinjau tanpa pengiriman. |
| `preview` | Nilai `true` menampilkan penanda data contoh di katalog dan lembar lot. Ubah menjadi `false` sesudah verifikasi. |
| `formats.green` dan `formats.roasted` | Kemasan, sampel, dan minimum order per produk. FAQ ikut diperbarui. |
| `lots` | Satu objek untuk setiap lot. Saat ini setiap lot ditampilkan untuk kedua jenis produk. |
| `id` dan `code` | ID internal yang unik tanpa spasi serta kode lot yang dibaca buyer dan masuk ke draf. |
| `name`, `image`, `region`, `crop` | Nama kopi, nama file di `assets/photos`, daerah, dan tahun panen. |
| `species`, `variety`, `altitude`, `process` | Spesies, varietas, ketinggian dalam meter tanpa satuan, metode proses. |
| `notes`, `description`, `score` | Catatan rasa, deskripsi dan skor cupping tanpa akhiran /100. |
| `moisture`, `screen`, `grade` | Kadar air, ukuran biji dan mutu untuk biji hijau. |
| `roast`, `brew` | Tingkat sangrai dan metode seduh untuk kopi sangrai. |

Untuk menambah lot, salin satu objek lengkap di dalam `lots`, pisahkan dengan koma, lalu ganti seluruh data termasuk ID, kode, dan foto. Pilihan pada formulir otomatis mengikuti katalog. Pastikan masing-masing jenis produk benar-benar tersedia untuk lot tersebut.

## Konten dan identitas

- Teks menu dan halaman pembuka ada di `index.html` serta `showSlide` di `site.js`. Jika mengedit teks pembuka bahasa Inggris, cocokkan kedua file.
- Ubah profil di `renderStory`, kontrol mutu di `renderQuality`, FAQ di `renderExport`, dan kontak di `renderContact` dalam `site.js`. Setiap pemanggilan `t(...)` memuat bahasa Inggris lalu Indonesia.
- Logo konsep ada di `assets/mark.svg`. Warna dan ukuran tampilan di `style.css`. Font DM Sans dan EB Garamond beserta lisensinya di `assets/fonts`.
- Foto contoh AI ada di `assets/photos`. Ganti dengan dokumentasi asli yang boleh dipublikasikan. Pertahankan nama JPG. Gunakan rasio 16:9 untuk `origin`, `green`, dan `roast`, serta 4:3 untuk `farmer`, `gayo`, `java`, dan `bali`. Jaga subjek utama foto pembuka di kanan karena teks berada di kiri.
- Di folder proyek lengkap, `source` menyimpan PNG asli dan prompt ImageGen. Folder `preview` memuat contoh tampilan. Keduanya tidak diperlukan oleh website.

## Uji permintaan buyer

1. Buka **Our Coffees**, pilih **Green beans** atau **Roasted coffee**, lalu pilih lot.
2. Pilih **Print / PDF** untuk mencetak atau menyimpan lembar spesifikasi lewat browser. Matikan header dan footer browser agar alamat file lokal tidak ikut tercetak.
3. Pilih **Request a Sample**. Periksa asal kopi, jenis produk, dan jenis permintaan yang terisi otomatis.
4. Isi kolom wajib dan pilih **Review Inquiry** untuk mengecek draf. Formulir juga bisa digunakan untuk permintaan harga dan pertanyaan umum.
5. Jika `email` terisi, **Open email app** membuka draf di aplikasi email buyer melalui `mailto`. Buyer sendiri yang menekan Kirim. **Copy draft** tersedia untuk pengguna webmail. Website tidak memakai database atau layanan pengiriman otomatis.

## Sebelum publikasi

- Tinjau nama merek, domisili contoh di Jawa Barat, lokasi roastery, hubungan petani, kemampuan QC, kemasan, ketentuan ekspor dan dokumen yang benar-benar tersedia. Sesuaikan dalam dua bahasa. Verifikasi semua data lot dan ganti foto ilustrasi.
- Isi email resmi, uji draf, matikan penanda contoh, lalu hapus tag `<meta name="robots" content="noindex,nofollow">` dari `index.html` saat situs siap diindeks. Tag ini membantu mencegah pengindeksan pratinjau, tetapi tidak membatasi akses ke halaman.
- Unggah `index.html`, `style.css`, `coffee-data.js`, `site.js` dan seluruh folder `assets` ke hosting statis dengan HTTPS. Simpan file panduan, ZIP, gambar sumber dan pratinjau di luar direktori publik.
- ZIP yang disertakan adalah salinan pada saat pembuatan. Setelah mengedit data, gunakan berkas terbaru untuk publikasi.
