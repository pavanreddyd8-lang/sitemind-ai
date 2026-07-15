from PIL import Image
from pathlib import Path


def convert_to_jpg(image_path: str):

    path = Path(image_path)

    if path.suffix.lower() in [".jpg", ".jpeg"]:

        return image_path

    img = Image.open(image_path).convert("RGB")

    new_path = path.with_suffix(".jpg")

    img.save(new_path)

    return str(new_path)