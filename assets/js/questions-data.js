/**
 * questions-data.js - Mock Exam Questions Database for SMP Kelas 7
 * Contains pre-loaded questions for 7 key subjects
 */

const QUESTIONS_DATA = {
  matematika: {
    title: "Matematika",
    icon: "📐",
    desc: "Bilangan, Himpunan, Aljabar, Persamaan Linier, dan Perbandingan.",
    color: "linear-gradient(135deg, #f59e0b, #d97706)",
    questions: [
      {
        no: 1,
        soal: "Hasil dari (-12) + 8 x (-5) - 18 : (-3) adalah...",
        options: {
          A: "-46",
          B: "-52",
          C: "28",
          D: "-34"
        },
        jawaban: "A",
        pembahasan: "Operasi perkalian dan pembagian dikerjakan terlebih dahulu. 8 x (-5) = -40, dan -18 : (-3) = 6. Maka perhitungannya menjadi: (-12) + (-40) + 6 = -52 + 6 = -46."
      },
      {
        no: 2,
        soal: "Jika K = {x | 5 < x < 15, x bilangan prima}, maka anggota himpunan K adalah...",
        options: {
          A: "{7, 9, 11, 13}",
          B: "{7, 11, 13}",
          C: "{5, 7, 11, 13, 15}",
          D: "{7, 11, 13, 17}"
        },
        jawaban: "B",
        pembahasan: "Bilangan prima di antara 5 dan 15 adalah 7, 11, dan 13. Angka 9 bukan prima karena habis dibagi 3."
      },
      {
        no: 3,
        soal: "Bentuk sederhana dari aljabar 5x - 3y + 7 - 2x + 4y - 12 adalah...",
        options: {
          A: "3x + y - 5",
          B: "3x - y + 5",
          C: "7x + y - 5",
          D: "3x - 7y - 5"
        },
        jawaban: "A",
        pembahasan: "Kelompokkan suku-suku yang sejenis: (5x - 2x) + (-3y + 4y) + (7 - 12) = 3x + y - 5."
      },
      {
        no: 4,
        soal: "Jika 3x + 7 = 22, maka nilai dari x - 2 adalah...",
        options: {
          A: "5",
          B: "3",
          C: "7",
          D: "4"
        },
        jawaban: "B",
        pembahasan: "Pindahkan angka 7: 3x = 22 - 7 => 3x = 15 => x = 5. Nilai dari x - 2 adalah 5 - 2 = 3."
      },
      {
        no: 5,
        soal: "Suatu kelas memiliki 40 siswa. 25 siswa menyukai Matematika, 20 siswa menyukai IPA, dan 8 siswa menyukai keduanya. Banyak siswa yang tidak menyukai keduanya adalah...",
        options: {
          A: "3 siswa",
          B: "5 siswa",
          C: "15 siswa",
          D: "8 siswa"
        },
        jawaban: "A",
        pembahasan: "Jumlah siswa yang menyukai Matematika saja = 25 - 8 = 17. Siswa menyukai IPA saja = 20 - 8 = 12. Banyak siswa menyukai salah satu atau keduanya = 17 + 12 + 8 = 37 siswa. Siswa yang tidak menyukai keduanya = 40 - 37 = 3 siswa."
      },
      {
        no: 6,
        soal: "Perbandingan uang saku Andi dan Budi adalah 3 : 5. Jika jumlah uang saku mereka adalah Rp40.000, maka selisih uang saku mereka adalah...",
        options: {
          A: "Rp10.000",
          B: "Rp15.000",
          C: "Rp20.000",
          D: "Rp25.000"
        },
        jawaban: "A",
        pembahasan: "Selisih perbandingan = 5 - 3 = 2. Jumlah perbandingan = 3 + 5 = 8. Selisih uang mereka = (2 / 8) x Rp40.000 = Rp10.000."
      },
      {
        no: 7,
        soal: "Sebuah baju dibeli dengan harga Rp150.000. Jika toko ingin mendapatkan untung sebesar 20%, maka harga jual baju tersebut adalah...",
        options: {
          A: "Rp160.000",
          B: "Rp180.000",
          C: "Rp170.000",
          D: "Rp200.000"
        },
        jawaban: "B",
        pembahasan: "Untung = 20% x Rp150.000 = Rp30.000. Harga jual = Harga beli + Untung = Rp150.000 + Rp30.000 = Rp180.000."
      },
      {
        no: 8,
        soal: "Nilai x yang memenuhi pertidaksamaan linear 2x - 5 < 7 adalah...",
        options: {
          A: "x < 6",
          B: "x > 6",
          C: "x < 1",
          D: "x > 1"
        },
        jawaban: "A",
        pembahasan: "Pindahkan konstanta: 2x < 7 + 5 => 2x < 12 => x < 6."
      },
      {
        no: 9,
        soal: "Jika skala pada peta adalah 1 : 250.000 dan jarak dua kota pada peta tersebut adalah 4 cm, maka jarak sebenarnya kedua kota adalah...",
        options: {
          A: "1 km",
          B: "10 km",
          C: "100 km",
          D: "1.000 km"
        },
        jawaban: "B",
        pembahasan: "Jarak sebenarnya = Jarak peta / Skala = 4 cm x 250.000 = 1.000.000 cm = 10 km."
      },
      {
        no: 10,
        soal: "Suatu persegi panjang memiliki keliling 24 cm. Jika lebarnya 4 cm, berapakah luas persegi panjang tersebut?",
        options: {
          A: "16 cm²",
          B: "32 cm²",
          C: "48 cm²",
          D: "24 cm²"
        },
        jawaban: "B",
        pembahasan: "Keliling = 2 x (panjang + lebar) => 24 = 2 x (panjang + 4) => 12 = panjang + 4 => panjang = 8 cm. Luas = panjang x lebar = 8 cm x 4 cm = 32 cm²."
      }
    ]
  },
  ipa: {
    title: "IPA",
    icon: "🔬",
    desc: "Hakikat Sains, Klasifikasi Zat, Suhu & Kalor, Sel, serta Ekologi.",
    color: "linear-gradient(135deg, #10b981, #059669)",
    questions: [
      {
        no: 1,
        soal: "Langkah awal dalam merencanakan penelitian dengan menggunakan metode ilmiah adalah...",
        options: {
          A: "Membuat hipotesis",
          B: "Melakukan eksperimen",
          C: "Melakukan observasi dan merumuskan masalah",
          D: "Menarik kesimpulan"
        },
        jawaban: "C",
        pembahasan: "Proses ilmiah selalu diawali dengan pengamatan (observasi) untuk merumuskan suatu masalah atau pertanyaan penelitian."
      },
      {
        no: 2,
        soal: "Perubahan wujud zat dari gas langsung menjadi padat (seperti terbentuknya bunga es di kulkas) disebut...",
        options: {
          A: "Mengkristal / Deposisi",
          B: "Menyublim",
          C: "Mengembun",
          D: "Membeku"
        },
        jawaban: "A",
        pembahasan: "Mengkristal (deposisi) adalah peristiwa perubahan wujud zat dari gas menjadi padat tanpa melalui fase cair terlebih dahulu."
      },
      {
        no: 3,
        soal: "Suhu badan seorang anak ketika demam menunjukkan 40°C. Jika suhu tersebut diukur menggunakan termometer Reamur, suhunya adalah...",
        options: {
          A: "32°R",
          B: "50°R",
          C: "80°R",
          D: "45°R"
        },
        jawaban: "A",
        pembahasan: "Konversi Celsius ke Reamur menggunakan rumus: R = (4 / 5) x C. Maka: R = (4 / 5) x 40 = 32°R."
      },
      {
        no: 4,
        soal: "Perpindahan panas melalui zat perantara tanpa disertai perpindahan partikel-partikel zat tersebut dinamakan...",
        options: {
          A: "Radiasi",
          B: "Konveksi",
          C: "Konduksi",
          D: "Evaporasi"
        },
        jawaban: "C",
        pembahasan: "Konduksi adalah perpindahan panas melalui media padat (seperti logam) di mana panas mengalir dari partikel ke partikel tanpa perpindahan partikel itu sendiri."
      },
      {
        no: 5,
        soal: "Gaya gesek yang bekerja saat rem sepeda ditekan untuk memperlambat sepeda merupakan contoh dari gaya...",
        options: {
          A: "Gaya tak sentuh",
          B: "Gaya sentuh",
          C: "Gaya gravitasi",
          D: "Gaya magnet"
        },
        jawaban: "B",
        pembahasan: "Gaya gesek timbul dari sentuhan langsung dua permukaan yang bergerak relatif satu sama lain, sehingga termasuk gaya sentuh."
      },
      {
        no: 6,
        soal: "Organisme yang sel-selnya tidak memiliki membran pelindung inti (membran nukleus) disebut organisme...",
        options: {
          A: "Eukariotik",
          B: "Prokariotik",
          C: "Multiseluler",
          D: "Uniseluler"
        },
        jawaban: "B",
        pembahasan: "Organisme prokariotik (seperti bakteri dan alga biru) tidak memiliki membran inti sel."
      },
      {
        no: 7,
        soal: "Hubungan simbiosis di mana satu pihak diuntungkan sedangkan pihak lainnya menderita kerugian disebut simbiosis...",
        options: {
          A: "Mutualisme",
          B: "Parasitisme",
          C: "Komensalisme",
          D: "Amensalisme"
        },
        jawaban: "B",
        pembahasan: "Simbiosis parasitisme merupakan interaksi antara dua organisme di mana salah satunya diuntungkan (parasit) dan yang lainnya dirugikan (inang)."
      },
      {
        no: 8,
        soal: "Lapisan atmosfer bumi yang terletak paling bawah dan menjadi tempat terjadinya berbagai fenomena cuaca (hujan, angin, awan) adalah...",
        options: {
          A: "Stratosfer",
          B: "Troposfer",
          C: "Mesosfer",
          D: "Termosfer"
        },
        jawaban: "B",
        pembahasan: "Troposfer adalah lapisan atmosfer terendah (0 hingga sekitar 12 km dari permukaan bumi) tempat segala fenomena cuaca berlangsung."
      },
      {
        no: 9,
        soal: "Planet terdekat keempat dari Matahari yang dikenal dengan sebutan Planet Merah karena warna tanahnya mengandung karat besi adalah...",
        options: {
          A: "Venus",
          B: "Merkurius",
          C: "Mars",
          D: "Jupiter"
        },
        jawaban: "C",
        pembahasan: "Mars disebut Planet Merah karena kandungan besi oksida di permukaannya memberikan warna kemerahan yang khas."
      },
      {
        no: 10,
        soal: "Organel sel berbentuk lonjong yang bertindak sebagai pusat penghasil energi sel melalui proses respirasi seluler adalah...",
        options: {
          A: "Kloroplas",
          B: "Lisosom",
          C: "Mitokondria",
          D: "Ribosom"
        },
        jawaban: "C",
        pembahasan: "Mitokondria adalah pusat pembangkit energi sel (the powerhouse of the cell) yang menghasilkan ATP melalui pemecahan zat makanan."
      }
    ]
  },
  ips: {
    title: "IPS",
    icon: "🌍",
    desc: "Letak Geografis, Peta, Kebutuhan Manusia, Sosialisasi, dan Sejarah Praaksara.",
    color: "linear-gradient(135deg, #06b6d4, #0891b2)",
    questions: [
      {
        no: 1,
        soal: "Letak astronomis dan geografis menempatkan Indonesia di antara dua samudra, yaitu Samudra...",
        options: {
          A: "Hindia dan Pasifik",
          B: "Pasifik dan Atlantik",
          C: "Hindia dan Atlantik",
          D: "Arktik dan Pasifik"
        },
        jawaban: "A",
        pembahasan: "Secara geografis, Indonesia diapit oleh Samudra Hindia di sebelah barat/selatan dan Samudra Pasifik di sebelah timur/utara."
      },
      {
        no: 2,
        soal: "Komponen peta yang menjelaskan arti simbol-simbol yang digambarkan pada peta disebut...",
        options: {
          A: "Legenda",
          B: "Skala",
          C: "Insert",
          D: "Garis astronomis"
        },
        jawaban: "A",
        pembahasan: "Legenda adalah kolom pada peta yang menerangkan arti dari simbol-simbol gambar (seperti jalan, rel, gunung, sungai) agar peta mudah dipahami."
      },
      {
        no: 3,
        soal: "Interaksi sosial asosiatif yang berupa usaha meredakan atau menyelesaikan suatu pertentangan disebut...",
        options: {
          A: "Kerjasama",
          B: "Asimilasi",
          C: "Akulturasi",
          D: "Akomodasi"
        },
        jawaban: "D",
        pembahasan: "Akomodasi adalah proses penyesuaian sosial atau penyelesaian konflik untuk meredakan ketegangan tanpa menghancurkan pihak lawan."
      },
      {
        no: 4,
        soal: "Kebutuhan mendasar yang wajib dipenuhi oleh manusia agar kelangsungan hidupnya tetap terjaga (seperti pangan, sandang, dan papan) disebut kebutuhan...",
        options: {
          A: "Sekunder",
          B: "Primer",
          C: "Tersier",
          D: "Jasmani"
        },
        jawaban: "B",
        pembahasan: "Kebutuhan primer adalah kebutuhan pokok (paling dasar) yang mutlak harus dipenuhi manusia, yaitu makanan, pakaian, dan tempat tinggal."
      },
      {
        no: 5,
        soal: "Pembagian masa perkembangan peradaban manusia ketika manusia belum mengenal aksara atau tulisan disebut zaman...",
        options: {
          A: "Zaman Sejarah",
          B: "Zaman Batu",
          C: "Zaman Praaksara",
          D: "Zaman Logam"
        },
        jawaban: "C",
        pembahasan: "Zaman Praaksara (pra = sebelum, aksara = tulisan) merujuk pada kurun waktu sejarah ketika manusia belum mengenal bahasa tulis."
      },
      {
        no: 6,
        soal: "Kondisi kesenjangan antara jumlah alat pemuas kebutuhan yang terbatas dengan kebutuhan manusia yang tidak terbatas disebut...",
        options: {
          A: "Kelangkaan",
          B: "Kemiskinan",
          C: "Kebutuhan",
          D: "Konsumsi"
        },
        jawaban: "A",
        pembahasan: "Kelangkaan (scarcity) adalah masalah inti ekonomi di mana barang/jasa pemuas kebutuhan jumlahnya terbatas dibandingkan keinginan manusia."
      },
      {
        no: 7,
        soal: "Kerajaan bercorak Hindu paling tua di wilayah Nusantara, yang dibuktikan dengan penemuan prasasti berbentuk Yupa, adalah kerajaan...",
        options: {
          A: "Tarumanegara",
          B: "Kutai",
          C: "Sriwijaya",
          D: "Majapahit"
        },
        jawaban: "B",
        pembahasan: "Kerajaan Kutai di hulu Sungai Mahakam, Kalimantan Timur, didirikan sekitar abad ke-4 M dan merupakan kerajaan Hindu tertua di Indonesia."
      },
      {
        no: 8,
        soal: "Di bawah ini yang mencerminkan tindakan ekonomi yang didasarkan atas prinsip ekonomi rasional adalah...",
        options: {
          A: "Membeli barang mahal demi gengsi sosial",
          B: "Membeli barang tanpa memperhitungkan sisa uang saku",
          C: "Memilih produk berkualitas dengan membandingkan harga di beberapa tempat untuk mencari yang paling terjangkau",
          D: "Membeli banyak makanan yang akhirnya tidak termakan"
        },
        jawaban: "C",
        pembahasan: "Tindakan ekonomi rasional berorientasi pada pencapaian efisiensi maksimal (mencari pengorbanan sekecil-kecilnya untuk hasil tertentu)."
      },
      {
        no: 9,
        soal: "Tindakan polisi menertibkan pengendara motor yang melanggar marka jalan dan memberinya surat tilang merupakan bentuk pengendalian sosial...",
        options: {
          A: "Preventif",
          B: "Represif",
          C: "Persuasif",
          D: "Koersif"
        },
        jawaban: "B",
        pembahasan: "Pengendalian represif dilakukan setelah terjadinya pelanggaran/penyimpangan, dengan tujuan memulihkan ketertiban."
      },
      {
        no: 10,
        soal: "Lembaga sosial pertama dan utama yang bertanggung jawab menanamkan nilai-nilai dasar kepribadian kepada seorang anak adalah lembaga...",
        options: {
          A: "Pendidikan / Sekolah",
          B: "Agama",
          C: "Keluarga",
          D: "Ekonomi"
        },
        jawaban: "C",
        pembahasan: "Keluarga merupakan agen sosialisasi primer terkecil tempat individu pertama kali belajar norma-norma kehidupan sejak kecil."
      }
    ]
  },
  bahasa_indonesia: {
    title: "Bahasa Indonesia",
    icon: "📖",
    desc: "Teks Deskripsi, Teks Prosedur, Cerita Fantasi, LHO, dan EYD.",
    color: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    questions: [
      {
        no: 1,
        soal: "Jenis teks yang memaparkan suatu objek (benda, tempat, peristiwa) secara detail menggunakan panca indra sehingga pembaca seolah merasakan langsung disebut teks...",
        options: {
          A: "Narasi",
          B: "Deskripsi",
          C: "Prosedur",
          D: "Eksposisi"
        },
        jawaban: "B",
        pembahasan: "Teks deskripsi memaparkan ciri fisik, sifat, atau suasana suatu objek agar pembaca memiliki bayangan visual dan sensoris yang jelas tentang objek itu."
      },
      {
        no: 2,
        soal: "Berikut yang merupakan contoh penggunaan kata sifat (adjektiva) dalam teks deskripsi adalah...",
        options: {
          A: "Pantai itu berpasir putih, airnya jernih, dan hawanya sangat sejuk.",
          B: "Kami berjalan menyusuri pantai pada pukul lima pagi.",
          B: "Tuliskan laporan hasil perjalanan kamu di buku tugas.",
          D: "Pantai Parangtritis terletak di daerah Istimewa Yogyakarta."
        },
        jawaban: "A",
        pembahasan: "Kata 'putih', 'jernih', dan 'sejuk' merupakan kata sifat yang digunakan untuk mendeskripsikan atribut fisik pantai."
      },
      {
        no: 3,
        soal: "Bagian dari struktur teks cerita fantasi yang mengenalkan tokoh, latar cerita, dan konflik awal disebut...",
        options: {
          A: "Komplikasi",
          B: "Orientasi",
          C: "Resolusi",
          D: "Koda"
        },
        jawaban: "B",
        pembahasan: "Orientasi adalah bagian pembuka cerita yang berisi pengenalan tokoh, penentuan latar waktu/tempat, serta pemaparan awal kisah."
      },
      {
        no: 4,
        soal: "Sebuah teks yang memuat panduan, tata cara, atau langkah-langkah sistematis untuk membuat atau mengoperasikan sesuatu dinamakan teks...",
        options: {
          A: "Eksplanasi",
          B: "Laporan",
          C: "Prosedur",
          D: "Deskripsi"
        },
        jawaban: "C",
        pembahasan: "Teks prosedur berisi instruksi langkah-demi-langkah (tools, materials, steps) agar pembaca dapat melakukan suatu pekerjaan secara benar."
      },
      {
        no: 5,
        soal: "\"Tuangkan air hangat secara perlahan, lalu aduk hingga adonan mengental.\" Kalimat di atas merupakan jenis kalimat...",
        options: {
          A: "Deklaratif (Berita)",
          B: "Imperatif (Perintah)",
          C: "Interogatif (Tanya)",
          D: "Persuasif (Ajakan)"
        },
        jawaban: "B",
        pembahasan: "Kata 'tuangkan' dan 'aduk' menggunakan bentuk kata kerja perintah (imperatif), bertujuan meminta pembaca melakukan tindakan fisik."
      },
      {
        no: 6,
        soal: "Struktur teks prosedur secara umum terdiri atas...",
        options: {
          A: "Tesis - Argumentasi - Penegasan Ulang",
          B: "Tujuan - Bahan/Alat - Langkah-langkah - Penutup",
          C: "Orientasi - Komplikasi - Resolusi",
          D: "Pernyataan Umum - Deskripsi Bagian - Deskripsi Manfaat"
        },
        jawaban: "B",
        pembahasan: "Struktur standar teks prosedur meliputi judul/tujuan, daftar bahan atau peralatan yang diperlukan, langkah-langkah kerja, dan kesimpulan/penutup."
      },
      {
        no: 7,
        soal: "Surat resmi yang dikirim oleh sebuah instansi pemerintah, organisasi, atau sekolah kepada wali murid menggunakan bahasa baku disebut surat...",
        options: {
          A: "Surat Pribadi",
          B: "Surat Dinas",
          C: "Surat Niaga",
          D: "Surat Pembaca"
        },
        jawaban: "B",
        pembahasan: "Surat dinas dikeluarkan oleh instansi resmi untuk urusan kedinasan, ditandai dengan kepala surat (kop), nomor surat, cap resmi, dan bahasa formal."
      },
      {
        no: 8,
        soal: "Laporan Hasil Observasi (LHO) harus bersifat objektif, artinya...",
        options: {
          A: "Ditulis berdasarkan imajinasi dan khayalan penulis",
          B: "Ditulis apa adanya berdasarkan fakta ilmiah hasil pengamatan",
          C: "Ditulis berdasarkan perasaan suka/tidak suka penulis",
          D: "Berisi nasehat-nasehat moral kepada pembaca"
        },
        jawaban: "B",
        pembahasan: "Objektif berarti penulisan laporan didasarkan pada kenyataan/fakta yang terukur di lapangan, bukan karangan subjektif atau opini pribadi."
      },
      {
        no: 9,
        soal: "Di bawah ini, penulisan kalimat yang menggunakan huruf kapital secara tepat adalah...",
        options: {
          A: "Rudi senang memakan Pisang Ambon.",
          B: "Pada hari Senin, kami akan berkunjung ke Danau Toba.",
          C: "Bapak gubernur meresmikan jembatan baru itu.",
          D: "Ibu membeli buah jeruk bali di Pasar Baru."
        },
        jawaban: "B",
        pembahasan: "Hari 'Senin' dan nama geografi 'Danau Toba' diawali huruf kapital. Pilihan A salah karena pisang ambon (jenis pisang) tidak perlu kapital. Pilihan C salah karena jabatan 'gubernur' tidak diikuti nama spesifik."
      },
      {
        no: 10,
        soal: "Bagian alur cerita fantasi ketika konflik memuncak (klimaks) dan tokoh utama menghadapi masalah terbesar berada pada bagian...",
        options: {
          A: "Orientasi",
          B: "Komplikasi",
          C: "Resolusi",
          D: "Koda"
        },
        jawaban: "B",
        pembahasan: "Komplikasi adalah bagian munculnya konflik, perkembangan masalah, hingga konflik memuncak sebelum akhirnya diselesaikan di bagian resolusi."
      }
    ]
  },
  bahasa_inggris: {
    title: "Bahasa Inggris",
    icon: "🇬🇧",
    desc: "Greetings, Self-Introduction, Simple Present, Telling Time, and Adjectives.",
    color: "linear-gradient(135deg, #ec4899, #be185d)",
    questions: [
      {
        no: 1,
        soal: "\"Good morning, everyone. Let me introduce myself. My name is Andre. I am 13 years old. I like playing football.\" What is Andre doing?",
        options: {
          A: "Inviting friends to play football",
          B: "Introducing himself",
          C: "Greeting his teacher",
          D: "Describing his hobbies"
        },
        jawaban: "B",
        pembahasan: "Andre uses introduction markers like 'Let me introduce myself' and says his name and age, which are elements of introducing oneself."
      },
      {
        no: 2,
        soal: "Rina: \"How do you do, Mr. Smith?\" - Mr. Smith: \"...\"",
        options: {
          A: "How do you do?",
          B: "I am fine, thank you.",
          C: "Nice to meet you.",
          D: "Goodbye, Rina."
        },
        jawaban: "A",
        pembahasan: "The correct response to 'How do you do?' is always 'How do you do?'. It is used during first-time formal introductions."
      },
      {
        no: 3,
        soal: "Complete the sentence: My father is an English teacher. He ... English at SMP Negeri 1.",
        options: {
          A: "teach",
          B: "teaches",
          C: "teaching",
          D: "taught"
        },
        jawaban: "B",
        pembahasan: "The subject is 'He' (singular third person), so the verb in Simple Present Tense must take the suffix '-es' (teach + es = teaches)."
      },
      {
        no: 4,
        soal: "Look at the time! It is 07:15 in the morning. We can say: It is...",
        options: {
          A: "fifteen past seven",
          B: "quarter past seven",
          C: "quarter to seven",
          D: "seven fifteen past"
        },
        jawaban: "B",
        pembahasan: "15 minutes is equivalent to a 'quarter'. Since it is 15 minutes after 7, we say 'quarter past seven'."
      },
      {
        no: 5,
        soal: "Dina: \"What is your new school like?\" - Anita: \"It is very ... It has big classrooms, a green garden, and complete facilities.\"",
        options: {
          A: "dirty",
          B: "comfortable",
          C: "boring",
          D: "small"
        },
        jawaban: "B",
        pembahasan: "Large classrooms, gardens, and good facilities describe a positive attribute, which matches 'comfortable' (nyaman)."
      },
      {
        no: 6,
        soal: "Complete the sentence: We ... to school by bicycle every day because our house is near.",
        options: {
          A: "go",
          B: "goes",
          C: "going",
          D: "went"
        },
        jawaban: "A",
        pembahasan: "The subject is 'We' (plural), so the base form of the verb 'go' is used in Simple Present Tense."
      },
      {
        no: 7,
        soal: "What is the antonym of the adjective \"expensive\"?",
        options: {
          A: "Cheap",
          B: "Luxurious",
          C: "High",
          D: "Easy"
        },
        jawaban: "A",
        pembahasan: "The antonym (lawan kata) of 'expensive' (mahal) is 'cheap' (murah)."
      },
      {
        no: 8,
        soal: "Today is Thursday. What day was yesterday?",
        options: {
          A: "Wednesday",
          B: "Friday",
          C: "Tuesday",
          D: "Saturday"
        },
        jawaban: "A",
        pembahasan: "If today is Thursday (Kamis), yesterday (kemarin) was Wednesday (Rabu)."
      },
      {
        no: 9,
        soal: "Read the descriptive sentence: \"Giraffes have a very long neck and brown spots on their body.\" What is giraffe's body feature mentioned?",
        options: {
          A: "A long neck",
          B: "A long tail",
          C: "Black stripes",
          D: "Big wings"
        },
        jawaban: "A",
        pembahasan: "The text states 'Giraffes have a very long neck' (leher yang sangat panjang)."
      },
      {
        no: 10,
        soal: "Teacher: \"Do you understand the lesson, class?\" - Students: \"Yes, ...\"",
        options: {
          A: "we do",
          B: "we are",
          C: "we does",
          D: "we understanded"
        },
        jawaban: "A",
        pembahasan: "The question starts with 'Do you (plural)...', so the correct auxiliary for students ('we') is 'we do'."
      }
    ]
  },
  informatika: {
    title: "Informatika",
    icon: "💻",
    desc: "Perangkat Keras (Hardware), Perangkat Lunak (Software), Internet, dan WWW.",
    color: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
    questions: [
      {
        no: 1,
        soal: "Apa kepanjangan dari CPU?",
        options: {
          A: "Central Processing Unit",
          B: "Computer Processing Unit",
          C: "Central Program Unit",
          D: "Computer Program Unit"
        },
        jawaban: "A",
        pembahasan: "CPU adalah singkatan dari Central Processing Unit, yaitu komponen utama komputer yang memproses instruksi."
      },
      {
        no: 2,
        soal: "Perangkat keras yang digunakan untuk menyimpan data secara permanen disebut...",
        options: {
          A: "RAM",
          B: "ROM",
          C: "Hard Disk",
          D: "Cache"
        },
        jawaban: "C",
        pembahasan: "Hard Disk adalah media penyimpanan data secara permanen pada komputer."
      },
      {
        no: 3,
        soal: "Sistem operasi yang dikembangkan oleh Microsoft adalah...",
        options: {
          A: "macOS",
          B: "Linux",
          C: "Windows",
          D: "Android"
        },
        jawaban: "C",
        pembahasan: "Windows adalah sistem operasi yang dikembangkan oleh perusahaan Microsoft."
      },
      {
        no: 4,
        soal: "Apa fungsi dari RAM dalam komputer?",
        options: {
          A: "Menyimpan data permanen",
          B: "Memproses grafis",
          C: "Menyimpan data sementara",
          D: "Mengatur daya listrik"
        },
        jawaban: "C",
        pembahasan: "RAM (Random Access Memory) berfungsi sebagai tempat penyimpanan data sementara yang sedang diproses oleh CPU."
      },
      {
        no: 5,
        soal: "Bahasa pemrograman yang digunakan untuk membuat tampilan website adalah...",
        options: {
          A: "Python",
          B: "Java",
          C: "HTML",
          D: "C++"
        },
        jawaban: "C",
        pembahasan: "HTML (HyperText Markup Language) adalah bahasa markup yang digunakan untuk membuat struktur tampilan website."
      },
      {
        no: 6,
        soal: "Satuan kecepatan prosesor adalah...",
        options: {
          A: "MB",
          B: "GB",
          C: "GHz",
          D: "Mbps"
        },
        jawaban: "C",
        pembahasan: "GHz (Gigahertz) adalah satuan yang digunakan untuk mengukur kecepatan prosesor komputer."
      },
      {
        no: 7,
        soal: "Perangkat input yang digunakan untuk menunjuk dan mengklik pada layar komputer adalah...",
        options: {
          A: "Keyboard",
          B: "Monitor",
          C: "Mouse",
          D: "Printer"
        },
        jawaban: "C",
        pembahasan: "Mouse adalah perangkat input yang digunakan untuk menunjuk, mengklik, dan berinteraksi dengan antarmuka grafis komputer."
      },
      {
        no: 8,
        soal: "Apa yang dimaksud dengan software?",
        options: {
          A: "Perangkat keras komputer",
          B: "Komponen fisik komputer",
          C: "Program atau aplikasi komputer",
          D: "Kabel jaringan"
        },
        jawaban: "C",
        pembahasan: "Software adalah perangkat lunak berupa program atau aplikasi yang berjalan di atas hardware komputer."
      },
      {
        no: 9,
        soal: "Internet singkatan dari...",
        options: {
          A: "Internal Network",
          B: "Interconnected Network",
          C: "International Network",
          D: "Integrated Network"
        },
        jawaban: "B",
        pembahasan: "Internet adalah singkatan dari Interconnected Network, yaitu jaringan komputer yang saling terhubung secara global."
      },
      {
        no: 10,
        soal: "Protokol yang digunakan untuk mengakses halaman web adalah...",
        options: {
          A: "FTP",
          B: "SMTP",
          C: "HTTP",
          D: "POP3"
        },
        jawaban: "C",
        pembahasan: "HTTP (HyperText Transfer Protocol) adalah protokol yang digunakan untuk mengakses dan menampilkan halaman web di browser."
      },
      {
        no: 11,
        soal: "Perangkat output yang menampilkan gambar/teks di layar adalah...",
        options: {
          A: "Printer",
          B: "Speaker",
          C: "Monitor",
          D: "Scanner"
        },
        jawaban: "C",
        pembahasan: "Monitor adalah perangkat output yang menampilkan informasi dalam bentuk visual di layar."
      },
      {
        no: 12,
        soal: "Apa kepanjangan dari WWW?",
        options: {
          A: "World Wide Web",
          B: "Wide World Web",
          C: "Web Wide World",
          D: "World Web Wide"
        },
        jawaban: "A",
        pembahasan: "WWW adalah singkatan dari World Wide Web, yaitu sistem informasi yang dapat diakses melalui internet."
      },
      {
        no: 13,
        soal: "File dengan ekstensi .docx adalah file dari aplikasi...",
        options: {
          A: "Excel",
          B: "Word",
          C: "PowerPoint",
          D: "Access"
        },
        jawaban: "B",
        pembahasan: "Ekstensi .docx adalah format dokumen dari Microsoft Word, aplikasi pengolah kata."
      },
      {
        no: 14,
        soal: "Virus komputer termasuk dalam kategori...",
        options: {
          A: "Hardware",
          B: "Firmware",
          C: "Malware",
          D: "Freeware"
        },
        jawaban: "C",
        pembahasan: "Virus komputer termasuk dalam kategori malware (malicious software), yaitu perangkat lunak berbahaya."
      },
      {
        no: 15,
        soal: "Apa fungsi tombol Ctrl + C pada komputer?",
        options: {
          A: "Paste",
          B: "Cut",
          C: "Copy",
          D: "Undo"
        },
        jawaban: "C",
        pembahasan: "Shortcut Ctrl + C digunakan untuk menyalin (copy) teks atau file yang dipilih."
      }
    ]
  },
  pendidikan_pancasila: {
    title: "Pendidikan Pancasila",
    icon: "🇮🇩",
    desc: "Sejarah Pancasila, Norma Hukum & Sosial, UUD 1945, Gotong Royong.",
    color: "linear-gradient(135deg, #ef4444, #b91c1c)",
    questions: [
      {
        no: 1,
        soal: "BPUPKI dibentuk pada tanggal 1 Maret 1945. Kepanjangan dari BPUPKI adalah...",
        options: {
          A: "Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia",
          B: "Badan Pembuat Usaha-Usaha Persiapan Kemerdekaan Indonesia",
          C: "Badan Penilai Usaha-Usaha Persiapan Kemerdekaan Indonesia",
          D: "Badan Pengawas Usaha-Usaha Persiapan Kemerdekaan Indonesia"
        },
        jawaban: "A",
        pembahasan: "BPUPKI didirikan oleh Jepang dengan singkatan bahasa Indonesia yaitu Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (dalam bahasa Jepang: Dokuritsu Junbi Cosakai)."
      },
      {
        no: 2,
        soal: "Tokoh nasional yang pertama kali mengusulkan istilah Pancasila sebagai dasar negara Indonesia merdeka pada sidang BPUPKI tanggal 1 Juni 1945 adalah...",
        options: {
          A: "Mr. Muhammad Yamin",
          B: "Prof. Dr. Soepomo",
          C: "Ir. Soekarno",
          D: "Drs. Mohammad Hatta"
        },
        jawaban: "C",
        pembahasan: "Dalam pidatonya di depan sidang BPUPKI pada 1 Juni 1945, Ir. Soekarno menyampaikan gagasan dasar negara yang dinamai Pancasila, yang kini diperingati sebagai Hari Lahir Pancasila."
      },
      {
        no: 3,
        soal: "Aturan hidup atau petunjuk bertingkah laku yang berlaku di dalam kehidupan bermasyarakat disebut...",
        options: {
          A: "Adat istiadat",
          B: "Norma",
          C: "Undang-Undang",
          D: "Konstitusi"
        },
        jawaban: "B",
        pembahasan: "Norma adalah aturan, pedoman, atau ketentuan yang mengikat warga kelompok dalam masyarakat, dipakai sebagai panduan dan pengendali tingkah laku."
      },
      {
        no: 4,
        soal: "Norma yang bersumber dari suara hati nurani manusia yang membedakan perbuatan baik dan buruk disebut norma...",
        options: {
          A: "Kesusilaan",
          B: "Kesopanan",
          C: "Agama",
          D: "Hukum"
        },
        jawaban: "A",
        pembahasan: "Norma kesusilaan bersumber dari hati nurani sanubari manusia yang mengarahkan perbuatan agar selalu bertindak baik."
      },
      {
        no: 5,
        soal: "Sanksi berupa pengucilan, cemoohan, atau teguran sosial di dalam pergaulan masyarakat merupakan sanksi atas pelanggaran norma...",
        options: {
          A: "Norma Hukum",
          B: "Norma Kesopanan",
          C: "Norma Agama",
          D: "Norma Adat"
        },
        jawaban: "B",
        pembahasan: "Norma kesopanan lahir dari tata kehidupan dan pergaulan sehari-hari kelompok masyarakat, sehingga sanksi pelanggarannya berupa teguran sosial atau pengucilan."
      },
      {
        no: 6,
        soal: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 secara resmi disahkan oleh PPKI sebagai konstitusi negara Indonesia pada tanggal...",
        options: {
          A: "17 Agustus 1945",
          B: "18 Agustus 1945",
          C: "1 Juni 1945",
          D: "22 Juni 1945"
        },
        jawaban: "B",
        pembahasan: "Sidang pertama PPKI pada 18 Agustus 1945 mengesahkan Pembukaan dan Batang Tubuh UUD NRI 1945, memilih presiden dan wakil presiden pertama."
      },
      {
        no: 7,
        soal: "Makna dari semboyan lambang negara kita \"Bhinneka Tunggal Ika\" yang digenggam erat oleh cakar Burung Garuda Pancasila adalah...",
        options: {
          A: "Saling menghargai dalam perbedaan ras",
          B: "Berbeda-beda tetapi pada hakikatnya tetap satu jua",
          C: "Bersatu dalam cita-cita perjuangan kemerdekaan",
          D: "Berbeda pandangan politik tetapi berteman baik"
        },
        jawaban: "B",
        pembahasan: "Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular, yang berarti bahwa meskipun masyarakat Indonesia beraneka ragam suku, agama, dan budaya, tetapi pada dasarnya tetap satu nusa dan satu bangsa."
      },
      {
        no: 8,
        soal: "Gotong royong merupakan kepribadian asli bangsa Indonesia. Di bawah ini yang merupakan perwujudan gotong royong di sekolah adalah...",
        options: {
          A: "Bekerja sama dalam mengerjakan lembar jawaban ulangan harian",
          B: "Kerja bakti membersihkan lingkungan kelas dan taman sekolah",
          C: "Membayar iuran SPP sekolah tepat waktu di loket pembayaran",
          D: "Bermain game online bersama teman-teman sekelas saat jam pelajaran"
        },
        jawaban: "B",
        pembahasan: "Kerja bakti sekolah untuk kebersihan lingkungan kelas/taman adalah wujud konkret gotong royong berlandaskan kebersamaan tanpa pamrih."
      },
      {
        no: 9,
        soal: "Tindakan mencintai dan menggunakan produk-produk buatan dalam negeri Indonesia merupakan salah satu bentuk pengamalan Pancasila, terutama sila ke...",
        options: {
          A: "Satu",
          B: "Dua",
          C: "Tiga",
          D: "Empat"
        },
        jawaban: "C",
        pembahasan: "Mencintai produk dalam negeri merupakan wujud rasa nasionalisme dan cinta tanah air, yang merupakan implementasi sila ke-3 Pancasila (Persatuan Indonesia)."
      },
      {
        no: 10,
        soal: "Panitia bentukan BPUPKI yang menyusun rancangan naskah Piagam Jakarta (Jakarta Charter) pada tanggal 22 Juni 1945 adalah...",
        options: {
          A: "Panitia Sembilan",
          B: "Panitia Delapan",
          C: "PPKI",
          D: "KNIP"
        },
        jawaban: "A",
        pembahasan: "Panitia Sembilan yang diketuai Ir. Soekarno berhasil merumuskan rancangan pembukaan dasar negara yang dikenal sebagai Piagam Jakarta pada 22 Juni 1945."
      }
    ]
  }
};
