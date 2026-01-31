# 🎸 M-SEARCH: Musician Semantic Search Engine

Tugas Mandiri Case Study - Matakuliah Semantik Web (CPMK 4)

**Identitas Mahasiswa:**
- **Nama:** Peter Sahanaya
- **NIM:** 230101057
- **Dosen Pengampu:** Fadli H. Wattiheluw, S.kom,. M.Kom

---

## 📝 Deskripsi Proyek
M-SEARCH adalah aplikasi pencarian profil musisi dan band berbasis **Linked Data**. Aplikasi ini tidak menggunakan database konvensional (SQL/NoSQL), melainkan melakukan pengambilan data secara real-time dari **DBpedia** menggunakan query **SPARQL**. Proyek ini mendemonstrasikan bagaimana prinsip *Semantic Web* dapat digunakan untuk mengintegrasikan data terstruktur dari Wikipedia secara otomatis.

## 🚀 Fitur Utama
- **Real-time SPARQL Query:** Mengambil data langsung dari endpoint DBpedia.
- **Semantic Filtering:** Memastikan hasil pencarian akurat menggunakan ontologi `dbo:Band` dan `dbo:MusicalArtist`.

## 🛠️ Teknologi & Sumber Data
- **Data Source:** [DBpedia Knowledge Graph](https://dbpedia.org/)
- **Query Language:** SPARQL
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Typography:** Lexend (Google Fonts)

## 📸 Dokumentasi Antarmuka (Screenshots)

Berikut adalah tampilan antarmuka M-SEARCH:

### A. Tampilan Awal (Landing Page)
<img width="848" height="937" alt="20260131_16h32m07s_grim" src="https://github.com/user-attachments/assets/f03e51c9-7229-4c2d-938d-9158799baf22" />
*Halaman bersih dengan search bar*

### B. Proses Loading (Skeleton Screen)
<img width="850" height="940" alt="20260131_16h32m16s_grim" src="https://github.com/user-attachments/assets/08e4133d-aa86-46d9-8164-452d2785c90e" />
*Feedback visual saat aplikasi sedang melakukan query ke DBpedia.*

### C. Hasil Pencarian (Data Found)
<img width="848" height="942" alt="20260131_16h34m33s_grim" src="https://github.com/user-attachments/assets/0c99028a-a18f-4eb2-bc3a-b435ea8ad620" />
*Data musisi berhasil di-mapping dari DBpedia ke elemen UI.*

### D. Hasil pencarian (Not found)
<img width="847" height="941" alt="20260131_16h32m32s_grim" src="https://github.com/user-attachments/assets/6cc35fc5-a596-49eb-b44d-aa8a247dbb7d" />
*Data Musisi yang tidak ditemukan* 

## 📖 Cara Menjalankan Aplikasi

### Menggunakan VS Code (Live Server)
1. Buka folder proyek di **VS Code**.
2. Install ekstensi **"Live Server"** jika belum punya.
3. Klik kanan pada file `index.html`.
4. Pilih **"Open with Live Server"**.
5. Aplikasi akan berjalan di `http://127.0.0.1:5500`.

