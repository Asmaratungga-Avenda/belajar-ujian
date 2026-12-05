# CBT - Ujian Mandiri

## Deskripsi

Aplikasi CBT statis untuk latihan mandiri. Pengguna mengunggah soal Excel, mengatur durasi dan randomisasi, mengerjakan ujian, kemudian melihat hasil dan review jawaban.

## Cara menjalankan

Jalankan direktori project menggunakan server statis lokal, misalnya VS Code Live Server, kemudian buka alamat server tersebut.

## Format Excel

| Kolom | Isi |
|---|---|
| A | Pertanyaan |
| B | Pilihan A |
| C | Pilihan B |
| D | Pilihan C |
| E | Pilihan D |
| F | Kunci Jawaban |
| G | Pembahasan |

Kolom A sampai F wajib diisi. Kolom G bersifat opsional. Kunci jawaban hanya A, B, C, atau D. Jumlah soal minimum 1 dan maksimum 200.

Template dapat diunduh langsung dari halaman utama melalui tombol **Unduh template Excel**.

## Fitur

- Unggah Excel melalui pemilih file atau drag-and-drop.
- Validasi format, ukuran file, kunci jawaban, dan baris soal.
- Konfigurasi durasi 15-120 menit.
- Randomisasi soal dan pilihan jawaban.
- Timer berbasis deadline yang akurat saat refresh atau tab ditangguhkan.
- Navigasi soal dan indikator progres.
- Penyimpanan sesi dan jawaban menggunakan localStorage.
- Konfirmasi submit manual dan submit otomatis saat waktu habis.
- Ringkasan hasil, Chart.js, review jawaban, dan pembahasan.
- Export Excel dan cetak/Save as PDF.
- Ulangi ujian, kembali ke halaman utama, light/dark mode.

## Penyimpanan sesi

Aplikasi menyimpan satu sesi aktif pada localStorage dengan kunci `cbt_session_v2`. Sesi memuat soal, jawaban, urutan soal, urutan pilihan, waktu mulai, deadline, konfigurasi, dan status.

Status sesi: `ready`, `in_progress`, `submitted`, dan `expired`.

Sesi submitted atau expired tidak di-resume sebagai ujian baru. Jika penyimpanan penuh atau tidak tersedia, aplikasi memberi peringatan.

## Struktur project

```text
index.html
manifest.json
assets/
  css/style.css
  js/app.js
  js/quiz.js
  js/storage.js
  js/excel-reader.js
  libs/
    chart.min.js
    sweetalert2.min.css
    sweetalert2.min.js
    xlsx.full.min.js
README.md
```

## Teknologi

- HTML5
- CSS3
- Vanilla JavaScript
- SheetJS
- SweetAlert2
- Chart.js

Tidak ada backend, database server, framework frontend, atau login.

## Penilaian

```text
Nilai = jumlah jawaban benar / total soal x 100
```
