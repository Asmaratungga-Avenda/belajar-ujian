# 📚 Sistem CBT Informatika
### Computer Based Test - Ujian Berbasis Komputer untuk SMP

---

## 🚀 Cara Menjalankan

1. **Ekstrak** folder ini ke lokasi mana saja
2. **Buka** file `index.html` di browser (Chrome, Firefox, Edge)
3. **Tidak perlu** server, PHP, MySQL, atau instalasi apapun

> ⚠️ Beberapa fitur (seperti Google Fonts) memerlukan koneksi internet saat pertama kali. Setelah itu bisa offline.

---

## 📋 Format File Excel (Soal)

File Excel harus memiliki kolom berikut:

| No | Soal | A | B | C | D | Jawaban | Pembahasan |
|----|------|---|---|---|---|---------|------------|
| 1  | Apa kepanjangan CPU? | Central Processing Unit | Computer Program Unit | ... | ... | A | Penjelasan... |

### Aturan:
- **Kolom wajib**: No, Soal, A, B, C, D, Jawaban, Pembahasan
- **Kolom Jawaban**: isi dengan huruf kapital A, B, C, atau D
- **Jumlah soal**: 1–200 soal
- **Format file**: `.xlsx`

---

## ✨ Fitur Lengkap

| Fitur | Keterangan |
|-------|------------|
| 📂 Drag & Drop | Upload file Excel dengan drag & drop |
| 🔀 Acak Soal | Urutan soal diacak otomatis |
| 🔀 Acak Jawaban | Pilihan A/B/C/D diacak |
| ⏱ Timer 60 Menit | Countdown otomatis, auto-submit saat habis |
| 💾 Auto-Save | Jawaban tersimpan, aman dari refresh |
| 📊 Grafik Hasil | Donut chart benar vs salah |
| 📖 Pembahasan | Review soal + jawaban + pembahasan |
| 📄 Export PDF | Cetak hasil ujian |
| 📊 Export Excel | Simpan hasil ke file Excel |
| 🌙 Dark Mode | Tampilan gelap/terang, tersimpan otomatis |
| 📱 Mobile Friendly | Responsif di HP maupun laptop |

---

## 🗂 Struktur Project

```
/cbt-system/
├── index.html                  ← Halaman utama
├── README.md                   ← Dokumentasi ini
├── contoh_soal_informatika.xlsx ← Contoh file soal
└── assets/
    ├── css/
    │   └── style.css           ← Stylesheet utama
    ├── js/
    │   ├── app.js              ← Controller utama
    │   ├── quiz.js             ← Engine ujian
    │   ├── excel-reader.js     ← Parser Excel
    │   └── storage.js          ← LocalStorage manager
    └── libs/
        ├── xlsx.full.min.js    ← SheetJS
        ├── sweetalert2.min.js  ← SweetAlert2
        ├── sweetalert2.min.css ← SweetAlert2 styles
        └── chart.min.js        ← Chart.js
```

---

## 🎯 Sistem Penilaian

```
Skor = (Jumlah Benar ÷ Total Soal) × 100
Lulus  : Nilai ≥ 75
Tidak Lulus : Nilai < 75
```

---

## 🛠 Teknologi

- **HTML5** + **CSS3** + **JavaScript (Vanilla)**
- **SheetJS** – Membaca file Excel
- **SweetAlert2** – Dialog/notifikasi premium
- **Chart.js** – Grafik hasil ujian
- **Google Fonts** – Plus Jakarta Sans + JetBrains Mono

---

© 2024 Sistem CBT Informatika
