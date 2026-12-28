# FaceMatch AI

MVP pengenalan dan pencocokan wajah (1:N) berbasis browser.

## Fitur
- Deteksi banyak wajah dari kamera atau foto.
- Registrasi wajah referensi dengan nama.
- Pencocokan terhadap daftar referensi yang disimpan secara lokal.
- IndexedDB, impor/ekspor JSON, hapus satu atau semua data.
- UI responsif untuk desktop dan Android.

## Deploy ke Vercel
Repository ini berupa static HTML. Impor repository ke Vercel dengan Framework Preset **Other**. Build Command dan Output Directory dapat dikosongkan. Setiap push ke branch produksi akan memicu deployment otomatis.

## Privasi dan batasan
- Foto dan descriptor biometrik disimpan di IndexedDB browser; tidak dikirim ke server.
- Data lokal tidak tersinkron otomatis antarperangkat/browser.
- File ekspor memuat descriptor biometrik; lindungi file tersebut.
- Model AI dimuat dari jsDelivr dan memerlukan internet saat pertama kali digunakan.
- Skor adalah indikator kemiripan, bukan probabilitas atau bukti identitas.
- Tidak ada liveness detection/anti-spoofing. Jangan gunakan untuk autentikasi, pengawasan, atau keputusan berisiko tinggi.
- Hanya daftarkan wajah milik sendiri atau orang yang memberikan persetujuan eksplisit. Sediakan cara menghapus data.
- Kamera memerlukan HTTPS atau localhost.
