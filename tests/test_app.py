import base64
import io
import unittest

from PIL import Image

from app import app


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


if __name__ == "__main__":
    unittest.main()
