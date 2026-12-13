# blueprint for scrapbook flipbook page

from pathlib import Path
import re

from flask import Blueprint, current_app, render_template, url_for


scrapbook_bp = Blueprint("scrapbook", __name__, template_folder="templates")

# Keep this list aligned with the image formats browsers can display reliably.
_ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}


def _natural_sort_key(filename: str):
    """Sort 2.jpg before 10.jpg, while remaining case-insensitive."""
    parts = re.split(r"(\d+)", filename)
    return tuple(
        (0, int(part)) if part.isdigit() else (1, part.casefold())
        for part in parts
    )


@scrapbook_bp.route("/scrapbook", methods=["GET"])
def flipbook_page():
    """Render all supported images found in static/img/flipbook/."""
    static_root = (
        Path(current_app.static_folder)
        if current_app.static_folder
        else Path(current_app.root_path) / "static"
    )
    image_directory = static_root / "img" / "flipbook"

    images = []
    if image_directory.is_dir():
        for image_path in sorted(image_directory.iterdir(), key=lambda p: _natural_sort_key(p.name)):
            if (
                image_path.is_file()
                and not image_path.name.startswith(".")
                and image_path.suffix.lower() in _ALLOWED_IMAGE_EXTENSIONS
            ):
                caption = image_path.stem.replace("_", " ").replace("-", " ").strip()
                images.append(
                    {
                        "url": url_for("static", filename=f"img/flipbook/{image_path.name}"),
                        "caption": caption or "A scrapbook memory",
                        "alt": caption or "Scrapbook photograph",
                    }
                )

    return render_template(
        "scrapbook.html",
        images=images,
        image_count=len(images),
    )
