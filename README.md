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
- 28 bingkai dalam kategori Galaxy, Aesthetic, Friends, Retro, End Year, dan Christmas; termasuk bingkai Merry Christmas 2026 untuk satu foto portrait. Editor mendukung zoom/geser per foto serta stiker lucu yang dapat dipindahkan dengan drag; hasilnya dapat diunduh sebagai PNG atau GIF animasi.
- Hasil foto bisa diunduh gratis atau dibagikan lewat QR. Membuat QR mengunggah foto ke Vercel Blob publik; siapa pun dengan tautannya dapat melihatnya. Buat Blob store publik dan hubungkan ke proyek Vercel untuk mengaktifkan fitur tersebut.
- Foto dan klip tetap di browser kecuali pengguna memilih membuat GIF atau QR. GIF diproses aplikasi; QR menyimpan hasil foto di Vercel Blob dan tidak mengenakan biaya kepada pengunjung untuk mengunduh.