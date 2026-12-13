# StarsPhotobooth

Photobooth akhir tahun bertema Bima Sakti, dibuat dengan Python Flask dan antarmuka browser.

## Menjalankan aplikasi

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Buka `http://127.0.0.1:5000` di browser. Kamera memerlukan izin pengguna dan konteks aman seperti `localhost` atau HTTPS.

## Deploy ke Vercel

Impor repositori GitHub ini ke Vercel, atau jalankan `npx vercel@latest deploy`. Vercel mendeteksi aplikasi Flask di `app.py`; aset statis berada di `public/`.

Untuk preview sementara tanpa login gunakan `npx vercel@latest deploy --temporary`, kemudian klaim proyek dari tautan yang ditampilkan agar deployment tetap tersedia.

### Mengaktifkan unggah Google Drive

1. Aktifkan Google Drive API dan buat OAuth Client ID jenis **Web application** di Google Cloud.
2. Tambahkan origin situs (dan `http://localhost:5000` untuk pengembangan lokal) ke **Authorized JavaScript origins** OAuth.
3. Atur `GOOGLE_DRIVE_CLIENT_ID` pada environment aplikasi/Vercel. Folder tujuan bawaan sudah memakai folder Drive yang ditentukan di aplikasi; untuk menggantinya, atur `GOOGLE_DRIVE_FOLDER_ID`.
4. Pastikan akun Google yang menyetujui izin OAuth memiliki akses **Editor** ke folder tujuan. Tambahkan akun sebagai OAuth test user selama aplikasi masih berstatus testing.

Saat tombol QR dipilih, pengunjung menyetujui akses Google Drive, lalu semua foto sesi dan hasil frame diunggah ke folder tersebut. QR yang muncul membuka folder Drive. Izin OAuth diperlukan karena tautan folder saja tidak dapat mengunggah berkas.

## Fitur

- Sesi lima foto bebas atau sesi dengan bingkai dan jumlah slot yang dipandu.
- Sembilan filter live, cermin, pergantian kamera, timer, dan perekaman klip WebM.
- 46 bingkai, termasuk delapan desain kosong dari arsip ZIP. Editor mendukung zoom hingga 400%, slider geser, seret langsung untuk mengatur posisi foto, serta stiker lucu tambahan.
- Foto bisa diunduh gratis atau diunggah bersama hasil frame ke folder Google Drive. QR membuka folder Drive; aksesnya mengikuti setelan berbagi folder.
- Foto dan klip tetap di browser kecuali pengguna memilih membuat GIF atau mengunggah foto ke Drive.