import base64
import binascii
import io
import os
import re
from pathlib import Path
from uuid import uuid4

from flask import Flask, jsonify, render_template, request, send_file, send_from_directory
from PIL import Image, ImageOps, UnidentifiedImageError
import qrcode
from vercel.blob import BlobError, sync as blob_sync


app = Flask(__name__, static_folder=None)
app.config["MAX_CONTENT_LENGTH"] = 4 * 1024 * 1024
PUBLIC_DIR = Path(__file__).resolve().parent / "public"
PUBLIC_ASSET_DIR = PUBLIC_DIR / "assets"

DATA_URL_PATTERN = re.compile(r"^data:image/(jpeg|png|webp);base64,")
DEFAULT_DRIVE_FOLDER_ID = "11cwOqqW2KtXm8f0BVlp9sq60sSJYHEfZ"


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/assets/<path:filename>")
def assets(filename):
    return send_from_directory(PUBLIC_ASSET_DIR, filename)


@app.get("/api/config")
def public_config():
    return jsonify(
        google_drive_client_id=os.environ.get("GOOGLE_DRIVE_CLIENT_ID", "").strip(),
        google_drive_folder_id=os.environ.get("GOOGLE_DRIVE_FOLDER_ID", DEFAULT_DRIVE_FOLDER_ID).strip(),
    )


@app.post("/api/drive-qr")
def create_drive_qr():
    folder_id = os.environ.get("GOOGLE_DRIVE_FOLDER_ID", DEFAULT_DRIVE_FOLDER_ID).strip()
    if not re.fullmatch(r"[A-Za-z0-9_-]+", folder_id):
        return jsonify(error="ID folder Google Drive belum valid."), 503

    folder_url = f"https://drive.google.com/drive/folders/{folder_id}?usp=drive_link"
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=8, border=4)
    qr.add_data(folder_url)
    qr.make(fit=True)
    qr_image = qr.make_image(fill_color="#111126", back_color="#ffffff")
    qr_output = io.BytesIO()
    qr_image.save(qr_output, format="PNG")
    qr_data = base64.b64encode(qr_output.getvalue()).decode("ascii")
    return jsonify(folder_url=folder_url, qr_data_url=f"data:image/png;base64,{qr_data}")


@app.post("/api/gif")
def create_gif():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict) or not isinstance(payload.get("photos"), list):
        return jsonify(error="Pilih foto yang ingin dijadikan GIF."), 400

    photos = payload["photos"]
    if not 2 <= len(photos) <= 5:
        return jsonify(error="GIF memerlukan 2 sampai 5 foto."), 400

    frames = []
    try:
        for photo in photos:
            if not isinstance(photo, str) or not DATA_URL_PATTERN.match(photo):
                return jsonify(error="Format foto tidak didukung."), 400
            image_data = base64.b64decode(photo.split(",", 1)[1], validate=True)
            with Image.open(io.BytesIO(image_data)) as image:
                if image.width * image.height > 20_000_000:
                    return jsonify(error="Resolusi foto terlalu besar."), 400
                image = ImageOps.exif_transpose(image).convert("RGB")
                image.thumbnail((480, 480), Image.Resampling.LANCZOS)
                frames.append(image.convert("P", palette=Image.Palette.ADAPTIVE, colors=128))
    except (binascii.Error, UnidentifiedImageError, OSError, ValueError):
        return jsonify(error="Satu atau beberapa foto tidak dapat dibaca."), 400

    output = io.BytesIO()
    frames[0].save(
        output,
        format="GIF",
        save_all=True,
        append_images=frames[1:],
        duration=500,
        loop=0,
        optimize=True,
    )
    output.seek(0)
    return send_file(output, mimetype="image/gif", as_attachment=True, download_name="stars-photobooth.gif")


@app.post("/api/share")
def create_share():
    payload = request.get_json(silent=True)
    photo = payload.get("photo") if isinstance(payload, dict) else None
    match = DATA_URL_PATTERN.match(photo) if isinstance(photo, str) else None
    if not match:
        return jsonify(error="Format foto tidak didukung."), 400

    try:
        image_data = base64.b64decode(photo[match.end():], validate=True)
        if not image_data or len(image_data) > 2 * 1024 * 1024:
            return jsonify(error="Ukuran foto harus di bawah 2 MB."), 400
        with Image.open(io.BytesIO(image_data)) as image:
            if image.width * image.height > 20_000_000:
                return jsonify(error="Resolusi foto terlalu besar."), 400
            image = ImageOps.exif_transpose(image).convert("RGB")
            image.thumbnail((1600, 4000), Image.Resampling.LANCZOS)
            jpeg = io.BytesIO()
            image.save(jpeg, format="JPEG", quality=88, optimize=True)
            image_data = jpeg.getvalue()
    except (binascii.Error, UnidentifiedImageError, OSError, ValueError):
        return jsonify(error="Foto tidak dapat dibaca."), 400

    has_oidc_credentials = os.environ.get("VERCEL_OIDC_TOKEN") and os.environ.get("BLOB_STORE_ID")
    has_read_write_token = os.environ.get("BLOB_READ_WRITE_TOKEN") or os.environ.get("VERCEL_BLOB_READ_WRITE_TOKEN")
    if not (has_oidc_credentials or has_read_write_token):
        return jsonify(error="Penyimpanan QR belum aktif. Hubungkan Vercel Blob ke proyek ini."), 503

    try:
        uploaded = blob_sync.put_blob(
            f"stars-photobooth/{uuid4().hex}.jpg",
            image_data,
            access="public",
            content_type="image/jpeg",
            cache_control_max_age=3600,
        )
    except BlobError:
        app.logger.exception("Vercel Blob photo upload failed")
        return jsonify(error="Foto belum dapat disimpan. Coba lagi sebentar."), 502

    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=8, border=4)
    qr.add_data(uploaded.download_url)
    qr.make(fit=True)
    qr_image = qr.make_image(fill_color="#111126", back_color="#ffffff")
    qr_output = io.BytesIO()
    qr_image.save(qr_output, format="PNG")
    qr_data = base64.b64encode(qr_output.getvalue()).decode("ascii")
    return jsonify(download_url=uploaded.download_url, qr_data_url=f"data:image/png;base64,{qr_data}")


@app.errorhandler(413)
def request_too_large(_error):
    return jsonify(error="Foto terlalu besar. Coba ambil foto dengan resolusi lebih rendah."), 413


if __name__ == "__main__":
    app.run()
