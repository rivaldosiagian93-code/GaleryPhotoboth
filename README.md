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

## Fitur

- Sesi lima foto bebas atau sesi dengan bingkai dan jumlah slot yang dipandu.
- Sembilan filter live, cermin, pergantian kamera, timer, dan perekaman klip WebM.
- Bingkai Bima Sakti, stiker, pratinjau komposit, unduhan PNG, dan GIF animasi.
- Foto dan klip disimpan di memori browser. Saat membuat GIF, foto dikirim hanya ke endpoint Flask aplikasi ini untuk diproses dengan Pillow; tidak ada layanan pihak ketiga.