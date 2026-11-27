// NusaStat — seluruh angka situs ini.
// Sumber: Badan Pusat Statistik (BPS), publikasi dan Berita Resmi Statistik.
// Setiap angka di bawah disertai sumber dan tahunnya di halaman yang menampilkannya.
// Satuan: penduduk dalam juta jiwa, uang dalam rupiah kecuali disebut lain.

const NUSA = {
  meta: {
    name: "NusaStat",
    tagline: "Angka Indonesia, terbuka untuk semua.",
    updated: "Data terakhir: publikasi BPS 2024 dan awal 2025.",
    note: "Situs independen yang menyajikan ulang angka resmi. Bukan situs resmi Badan Pusat Statistik."
  },

  // Indikator utama di Beranda (semua 2024, kecuali disebut lain).
  kpi: [
    { id: "penduduk", label: "Penduduk", value: 281.6, unit: "juta jiwa", fmt: "281,6", detail: "Pertengahan 2024, naik 1,04% dari 2023", source: "BPS, 2024", href: "#/penduduk" },
    { id: "ekonomi", label: "Pertumbuhan ekonomi", value: 5.03, unit: "%", fmt: "5,03", detail: "Tumbuh 5,03% sepanjang 2024", source: "BPS, Berita Resmi Statistik 5 Feb 2025", href: "#/ekonomi" },
    { id: "pdb", label: "PDB harga berlaku", value: 22139, unit: "Rp triliun", fmt: "22.139", detail: "PDB per kapita Rp78,6 juta (US$4.960,3)", source: "BPS, 2024", href: "#/ekonomi" },
    { id: "inflasi", label: "Inflasi tahunan", value: 1.57, unit: "%", fmt: "1,57", detail: "Desember 2024 (yoy), terendah sejak 2019", source: "BPS, 2 Jan 2025", href: "#/harga" },
    { id: "miskin", label: "Penduduk miskin", value: 8.57, unit: "%", fmt: "8,57", detail: "24,06 juta jiwa, September 2024", source: "BPS, Jan 2025", href: "#/kemiskinan" },
    { id: "tpt", label: "Pengangguran terbuka", value: 4.91, unit: "%", fmt: "4,91", detail: "Agustus 2024; 7,47 juta orang menganggur", source: "BPS, Nov 2024", href: "#/ketenagakerjaan" },
    { id: "ipm", label: "Indeks Pembangunan Manusia", value: 75.02, unit: "poin", fmt: "75,02", detail: "IPM 2024; harapan hidup 74,23 tahun", source: "BPS, 2024", href: "#/penduduk" },
    { id: "ekspor", label: "Ekspor", value: 264.7, unit: "US$ miliar", fmt: "264,7", detail: "Surplus perdagangan US$31,0 miliar", source: "BPS, 2024", href: "#/ekonomi" }
  ],

  // Deret waktu. label = tahun/periode, value = angka.
  series: {
    penduduk: {
      title: "Jumlah penduduk, pertengahan tahun",
      unit: "juta jiwa",
      source: "BPS, Hasil Proyeksi Penduduk 2020–2050 dan Statistik Indonesia 2024",
      points: [
        { label: "2020", value: 270.20 },
        { label: "2022", value: 275.77 },
        { label: "2023", value: 278.70 },
        { label: "2024", value: 281.60 }
      ]
    },
    ipm: {
      title: "Indeks Pembangunan Manusia (IPM)",
      unit: "poin",
      source: "BPS, Indeks Pembangunan Manusia 2024",
      points: [
        { label: "2020", value: 71.94 },
        { label: "2021", value: 72.29 },
        { label: "2022", value: 73.37 },
        { label: "2023", value: 74.39 },
        { label: "2024", value: 75.02 }
      ]
    },
    ekonomi: {
      title: "Pertumbuhan ekonomi (PDB, yoy)",
      unit: "%",
      source: "BPS, Berita Resmi Statistik, 5 Februari 2025",
      points: [
        { label: "2019", value: 5.02 },
        { label: "2020", value: -2.07 },
        { label: "2021", value: 3.70 },
        { label: "2022", value: 5.31 },
        { label: "2023", value: 5.05 },
        { label: "2024", value: 5.03 }
      ]
    },
    inflasi: {
      title: "Inflasi tahunan (Desember, yoy)",
      unit: "%",
      source: "BPS, Berita Resmi Statistik, 2 Januari 2025",
      points: [
        { label: "2019", value: 2.72 },
        { label: "2020", value: 1.68 },
        { label: "2021", value: 1.87 },
        { label: "2022", value: 5.51 },
        { label: "2023", value: 2.61 },
        { label: "2024", value: 1.57 }
      ]
    },
    kemiskinan: {
      title: "Persentase penduduk miskin",
      unit: "%",
      source: "BPS, Profil Kemiskinan di Indonesia, September 2024",
      points: [
        { label: "Mar 2022", value: 9.54 },
        { label: "Sep 2022", value: 9.57 },
        { label: "Mar 2023", value: 9.36 },
        { label: "Sep 2023", value: 9.36 },
        { label: "Mar 2024", value: 9.03 },
        { label: "Sep 2024", value: 8.57 }
      ]
    },
    tpt: {
      title: "Tingkat Pengangguran Terbuka (Agustus)",
      unit: "%",
      source: "BPS, Keadaan Ketenagakerjaan Indonesia, Agustus 2024",
      points: [
        { label: "2020", value: 7.07 },
        { label: "2021", value: 6.49 },
        { label: "2022", value: 5.86 },
        { label: "2023", value: 5.32 },
        { label: "2024", value: 4.91 }
      ]
    }
  },

  // Fakta penduduk.
  pendudukFacts: [
    { label: "Luas daratan", value: "1.890.180 km²", source: "BPS, 2024" },
    { label: "Jumlah pulau", value: "17.380 pulau", source: "BPS, 2024" },
    { label: "Penduduk di Pulau Jawa", value: "Sekitar 56%", source: "BPS, 2024" },
    { label: "Laju pertumbuhan penduduk", value: "1,04% per tahun", source: "BPS, 2023–2024" },
    { label: "Provinsi terpadat", value: "DKI Jakarta, ±16.100 jiwa/km²", source: "BPS, 2024" },
    { label: "Provinsi berpenduduk terbanyak", value: "Jawa Barat, 50,35 juta jiwa", source: "BPS, Juni 2024" }
  ],

  // Fakta ekonomi.
  ekonomiFacts: [
    { label: "PDB harga berlaku 2024", value: "Rp22.139,0 triliun", source: "BPS, 2024" },
    { label: "PDB per kapita 2024", value: "Rp78,6 juta (US$4.960,3)", source: "BPS, 2024" },
    { label: "Ekspor 2024", value: "US$264,7 miliar", source: "BPS, 2024" },
    { label: "Impor 2024", value: "US$233,7 miliar", source: "BPS, 2024" },
    { label: "Neraca perdagangan 2024", value: "Surplus US$31,0 miliar", source: "BPS, 2024" },
    { label: "Lapangan usaha tumbuh tertinggi 2024", value: "Jasa Lainnya, 9,80%", source: "BPS, 2024" }
  ],

  // Fakta ketenagakerjaan, Agustus 2024.
  kerjaFacts: [
    { label: "Penduduk usia kerja", value: "215,37 juta orang", source: "BPS, Agu 2024" },
    { label: "Angkatan kerja", value: "152,11 juta orang", source: "BPS, Agu 2024" },
    { label: "Penduduk bekerja", value: "144,64 juta orang", source: "BPS, Agu 2024" },
    { label: "Penduduk menganggur", value: "7,47 juta orang", source: "BPS, Agu 2024" },
    { label: "Tingkat partisipasi angkatan kerja", value: "70,63%", source: "BPS, Agu 2024" },
    { label: "Pengangguran 2020 (puncak pandemi)", value: "7,07% (Agustus 2020)", source: "BPS, Agu 2020" }
  ],

  // Fakta harga dan inflasi.
  hargaFacts: [
    { label: "Inflasi 2024", value: "1,57% (yoy, Desember)", source: "BPS, 2 Jan 2025" },
    { label: "Inflasi tertinggi 2019–2024", value: "5,51% pada 2022", source: "BPS, 2022" },
    { label: "Inflasi 2023", value: "2,61% (yoy, Desember)", source: "BPS, 2024" },
    { label: "Sasaran inflasi Bank Indonesia", value: "2,5% ± 1% (2024)", source: "Bank Indonesia, 2024" }
  ],

  // Fakta kemiskinan, September 2024 (kecuali disebut lain).
  miskinFacts: [
    { label: "Penduduk miskin", value: "24,06 juta jiwa (8,57%)", source: "BPS, Sep 2024" },
    { label: "Garis kemiskinan", value: "Rp595.242 per kapita per bulan", source: "BPS, Sep 2024" },
    { label: "Kemiskinan perkotaan", value: "6,66%", source: "BPS, Sep 2024" },
    { label: "Kemiskinan perdesaan", value: "11,34%", source: "BPS, Sep 2024" },
    { label: "Kemiskinan ekstrem", value: "1,13% (3,17 juta jiwa)", source: "BPS, Sep 2024" },
    { label: "Rasio gini", value: "0,379 (Maret 2024)", source: "BPS, 2024" }
  ],

  // Rilis terbaru (judul, tanggal, ringkas isi).
  rilis: [
    { date: "5 Feb 2025", title: "Ekonomi Indonesia 2024 tumbuh 5,03%", text: "PDB harga berlaku Rp22.139,0 triliun; PDB per kapita Rp78,6 juta.", source: "BPS, Berita Resmi Statistik" },
    { date: "15 Jan 2025", title: "Kemiskinan September 2024 turun ke 8,57%", text: "Penduduk miskin 24,06 juta jiwa, turun 1,16 juta dari Maret 2024.", source: "BPS, Berita Resmi Statistik" },
    { date: "2 Jan 2025", title: "Inflasi 2024 tercatat 1,57%", text: "Inflasi tahunan terendah sejak 2019; inflasi Desember 2024 sebesar 0,44% (mtm).", source: "BPS, Berita Resmi Statistik" },
    { date: "5 Nov 2024", title: "Pengangguran Agustus 2024 turun ke 4,91%", text: "Angkatan kerja 152,11 juta orang; penduduk bekerja 144,64 juta orang.", source: "BPS, Berita Resmi Statistik" }
  ],

  // Penduduk per provinsi, pertengahan (Juni) 2024, juta jiwa.
  // Sumber: BPS, Statistical Yearbook of Indonesia 2024 / tabel penduduk per provinsi.
  // Angka memakai pembulatan satu desimal; total nasional 281,6 juta jiwa.
  provinsi: [
    { nama: "Aceh", penduduk: 5.56 },
    { nama: "Sumatera Utara", penduduk: 15.59 },
    { nama: "Sumatera Barat", penduduk: 5.82 },
    { nama: "Riau", penduduk: 6.73 },
    { nama: "Jambi", penduduk: 3.68 },
    { nama: "Sumatera Selatan", penduduk: 8.84 },
    { nama: "Bengkulu", penduduk: 2.10 },
    { nama: "Lampung", penduduk: 9.42 },
    { nama: "Kepulauan Bangka Belitung", penduduk: 1.49 },
    { nama: "Kepulauan Riau", penduduk: 2.19 },
    { nama: "DKI Jakarta", penduduk: 10.68 },
    { nama: "Jawa Barat", penduduk: 50.35 },
    { nama: "Jawa Tengah", penduduk: 37.89 },
    { nama: "DI Yogyakarta", penduduk: 3.77 },
    { nama: "Jawa Timur", penduduk: 41.81 },
    { nama: "Banten", penduduk: 12.43 },
    { nama: "Bali", penduduk: 4.36 },
    { nama: "Nusa Tenggara Barat", penduduk: 5.60 },
    { nama: "Nusa Tenggara Timur", penduduk: 5.66 },
    { nama: "Kalimantan Barat", penduduk: 5.80 },
    { nama: "Kalimantan Tengah", penduduk: 2.83 },
    { nama: "Kalimantan Selatan", penduduk: 4.20 },
    { nama: "Kalimantan Timur", penduduk: 3.91 },
    { nama: "Kalimantan Utara", penduduk: 0.74 },
    { nama: "Sulawesi Utara", penduduk: 2.74 },
    { nama: "Sulawesi Tengah", penduduk: 3.13 },
    { nama: "Sulawesi Selatan", penduduk: 9.46 },
    { nama: "Sulawesi Tenggara", penduduk: 2.82 },
    { nama: "Gorontalo", penduduk: 1.24 },
    { nama: "Sulawesi Barat", penduduk: 1.55 },
    { nama: "Maluku", penduduk: 1.99 },
    { nama: "Maluku Utara", penduduk: 1.43 },
    { nama: "Papua", penduduk: 1.34 },
    { nama: "Papua Barat", penduduk: 0.56 },
    { nama: "Papua Selatan", penduduk: 0.55 },
    { nama: "Papua Tengah", penduduk: 1.35 },
    { nama: "Papua Pegunungan", penduduk: 1.46 },
    { nama: "Papua Barat Daya", penduduk: 0.64 }
  ]
};
