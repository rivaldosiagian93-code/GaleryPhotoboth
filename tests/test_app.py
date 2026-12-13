import base64
import io
import os
from types import SimpleNamespace
import unittest
from unittest.mock import patch

from PIL import Image

from app import app, blob_sync


class PhotoboothAppTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def image_data_url(self, color):
        image_buffer = io.BytesIO()
        Image.new("RGB", (32, 24), color).save(image_buffer, format="PNG")
        encoded = base64.b64encode(image_buffer.getvalue()).decode("ascii")
        return f"data:image/png;base64,{encoded}"

    def test_home_page_loads(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"StarsPhotobooth", response.data)
        self.assertIn(b'id="frameSearch"', response.data)
        self.assertIn(b'data-frame-category="Popular 2026"', response.data)
        self.assertIn(b'data-frame-category="Christmas"', response.data)
        self.assertIn(b'id="frameDetailVisual"', response.data)
        self.assertIn(b'id="frameContinueAside"', response.data)
        self.assertIn(b'id="editorFrameName"', response.data)
        self.assertIn(b'id="photoZoom"', response.data)
        self.assertIn(b'id="photoOffsetX"', response.data)
        self.assertIn('data-sticker="🐰"'.encode("utf-8"), response.data)
        self.assertIn(b'id="stickerSelectionMarker"', response.data)
        self.assertIn(b'id="stickerInstructions"', response.data)

    def test_christmas_frame_asset_is_available(self):
        response = self.client.get("/assets/frames/merry-christmas-2026.png")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.mimetype, "image/png")
        response.close()

    def test_public_config_exposes_drive_settings(self):
        with patch.dict(
            os.environ,
            {
                "GOOGLE_DRIVE_CLIENT_ID": "photobooth-client.apps.googleusercontent.com",
                "GOOGLE_DRIVE_FOLDER_ID": "drive-folder-id",
            },
        ):
            response = self.client.get("/api/config")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.get_json(),
            {
                "google_drive_client_id": "photobooth-client.apps.googleusercontent.com",
                "google_drive_folder_id": "drive-folder-id",
            },
        )

    def test_drive_qr_points_to_configured_folder(self):
        with patch.dict(os.environ, {"GOOGLE_DRIVE_FOLDER_ID": "drive-folder-id"}):
            response = self.client.post("/api/drive-qr", json={})

        self.assertEqual(response.status_code, 200)
        result = response.get_json()
        self.assertEqual(
            result["folder_url"],
            "https://drive.google.com/drive/folders/drive-folder-id?usp=drive_link",
        )
        qr_bytes = base64.b64decode(result["qr_data_url"].split(",", 1)[1])
        with Image.open(io.BytesIO(qr_bytes)) as qr_image:
            self.assertEqual(qr_image.format, "PNG")

    def test_gif_endpoint_creates_animation_from_two_photos(self):
        response = self.client.post(
            "/api/gif",
            json={"photos": [self.image_data_url("#7a68ad"), self.image_data_url("#e4c990")]},
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.mimetype, "image/gif")
        with Image.open(io.BytesIO(response.data)) as gif:
            self.assertEqual(gif.n_frames, 2)

    def test_gif_endpoint_rejects_too_few_photos(self):
        response = self.client.post(
            "/api/gif",
            json={"photos": [self.image_data_url("#7a68ad")]},
        )
        self.assertEqual(response.status_code, 400)

    def test_share_endpoint_uploads_photo_and_returns_qr(self):
        uploaded = SimpleNamespace(download_url="https://photos.public.blob.vercel-storage.com/result.jpg")
        with patch.dict(os.environ, {"BLOB_READ_WRITE_TOKEN": "test-token"}):
            with patch.object(blob_sync, "put_blob", return_value=uploaded) as put_blob:
                response = self.client.post(
                    "/api/share",
                    json={"photo": self.image_data_url("#7a68ad")},
                )

        self.assertEqual(response.status_code, 200)
        result = response.get_json()
        self.assertEqual(result["download_url"], uploaded.download_url)
        qr_bytes = base64.b64decode(result["qr_data_url"].split(",", 1)[1])
        with Image.open(io.BytesIO(qr_bytes)) as qr_image:
            self.assertEqual(qr_image.format, "PNG")
        put_blob.assert_called_once()

    def test_share_endpoint_requires_blob_storage(self):
        with patch.dict(os.environ, {}, clear=True):
            response = self.client.post(
                "/api/share",
                json={"photo": self.image_data_url("#7a68ad")},
            )

        self.assertEqual(response.status_code, 503)


if __name__ == "__main__":
    unittest.main()
