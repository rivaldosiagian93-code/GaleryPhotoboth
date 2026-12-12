import base64
import binascii
import io
import re
from pathlib import Path

from flask import Flask, jsonify, render_template, request, send_file, send_from_directory
from PIL import Image, ImageOps, UnidentifiedImageError


app = Flask(__name__, static_folder=None)
app.config["MAX_CONTENT_LENGTH"] = 4 * 1024 * 1024
PUBLIC_DIR = Path(__file__).resolve().parent / "public"
PUBLIC_ASSET_DIR = PUBLIC_DIR / "assets"

DATA_URL_PATTERN = re.compile(r"^data:image/(?:jpeg|png|webp);base64,")


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/assets/<path:filename>")
def assets(filename):
    return send_from_directory(PUBLIC_ASSET_DIR, filename)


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


@app.errorhandler(413)
def request_too_large(_error):
    return jsonify(error="Ukuran foto terlalu besar untuk dibuat menjadi GIF."), 413


if __name__ == "__main__":
    app.run()
