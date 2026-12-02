"""Validate and normalize uploaded images with Pillow."""
import io

from PIL import Image, ImageOps, UnidentifiedImageError

ALLOWED_FORMATS = {"JPEG", "PNG", "WEBP"}
AVATAR_SIZE = 256
# Refuse absurd dimensions before decoding ("decompression bombs").
MAX_PIXELS = 40_000_000
Image.MAX_IMAGE_PIXELS = MAX_PIXELS


class InvalidImage(ValueError):
    pass


def process_avatar(file_bytes):
    """Return square AVATAR_SIZE WebP bytes, or raise InvalidImage.

    Re-encoding from pixels means nothing from the original file survives:
    no EXIF/GPS metadata, and nothing that isn't a real image.
    """
    try:
        with Image.open(io.BytesIO(file_bytes)) as img:
            if img.format not in ALLOWED_FORMATS:
                raise InvalidImage("Use a JPEG, PNG, or WebP image.")
            # Checked from the header, before any pixels are decoded.
            if img.width * img.height > MAX_PIXELS:
                raise InvalidImage("That image's dimensions are too large.")
            img.load()
            img = ImageOps.exif_transpose(img)  # respect phone camera rotation
            img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
            # The client sends a square crop, but center-crop anyway in case it didn't.
            img = ImageOps.fit(img, (AVATAR_SIZE, AVATAR_SIZE), Image.Resampling.LANCZOS)
    except InvalidImage:
        raise
    except (UnidentifiedImageError, Image.DecompressionBombError, Image.DecompressionBombWarning, OSError):
        raise InvalidImage("That file isn't a valid image.")

    out = io.BytesIO()
    img.save(out, format="WEBP", quality=85, method=6)
    return out.getvalue()
