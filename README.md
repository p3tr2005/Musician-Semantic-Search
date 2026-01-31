# 🎸 M-SEARCH: Musician Semantic Search Engine

Tugas Mandiri Case Study - Matakuliah Semantik Web (CPMK 4)
**Dosen Pengampu:** Fadli H. Wattiheluw, S.kom,. M.Kom

## 📝 Deskripsi Proyek

M-SEARCH adalah aplikasi pencarian profil musisi dan band berbasis **Linked Data**. Aplikasi ini tidak menggunakan database konvensional (SQL/NoSQL), melainkan mengambil data real-time dari **DBpedia** menggunakan query **SPARQL**. Proyek ini mendemonstrasikan bagaimana prinsip _Semantic Web_ dapat digunakan untuk mengintegrasikan data terstruktur dari Wikipedia secara otomatis.

## 🚀 Fitur Utama

- **Real-time SPARQL Query:** Mengambil data langsung dari endpoint DBpedia.
- **Semantic Filtering:** Memastikan hasil pencarian akurat menggunakan ontologi `dbo:Band` dan `dbo:MusicalArtist`.

## 🛠️ Teknologi yang Digunakan

- **HTML5 & CSS3**
- **Vanilla JavaScript**
- **SPARQL**
- **DBpedia Ontology**
- **Google Fonts:**

## 🔍 Properti Ontologi yang Digunakan

Aplikasi ini memanfaatkan properti spesifik dari ontologi DBpedia:

- `rdfs:label`: Nama Musisi/Band.
- `dbo:abstract`: Deskripsi singkat (Mendukung Multi-bahasa: ID/EN).
- `dbo:genre`: Aliran musik (diambil labelnya).
- `dbo:hometown`: Kota asal musisi/band.
- `dbo:activeYearsStartYear`: Tahun awal mulai aktif.
- `dbo:thumbnail`: Gambar/foto profil dari Wikimedia Commons.

## 📖 Cara Penggunaan

1. Buka file `index.html` pada browser.
2. Masukkan nama musisi atau band pada kolom pencarian (Contoh: `Queen`, `Coldplay`, atau `Nidji`).
3. Tekan tombol **SEARCH** atau tombol **Enter**.
4. Tunggu skeleton loading selesai, dan data semantik akan ditampilkan.

## 📂 Struktur File

```text
.
├── index.html    # Struktur halaman & elemen Semantic Web
├── style.css     # Styling Neobrutalism & Animasi Shimmer
├── index.js      # Logika Fetch SPARQL & DOM Manipulation
└── README.md     # Dokumentasi proyek
```
