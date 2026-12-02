"""File storage for user uploads.

Today files live on local disk under UPLOAD_DIR. Everything else in the app only
uses the functions below and stores the returned *key* in the database, so moving
to S3 (or similar) later means rewriting just this module.
"""
import os
import uuid

from flask import current_app

AVATAR_PREFIX = "avatars"


def _path(key):
    return os.path.join(current_app.config["UPLOAD_DIR"], key)


def save_avatar(data, extension="webp"):
    """Store avatar bytes under a new random key and return the key."""
    key = f"{AVATAR_PREFIX}/{uuid.uuid4().hex}.{extension}"
    path = _path(key)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(data)
    return key


def delete(key):
    """Remove a stored file. Missing files are ignored."""
    if not key:
        return
    try:
        os.remove(_path(key))
    except FileNotFoundError:
        pass


def avatar_url(key):
    """Public URL for an avatar key, or None. With S3 this would be the bucket/CDN URL."""
    if not key:
        return None
    return f"/api/avatars/{os.path.basename(key)}"


def avatar_dir():
    """Directory avatars are served from (local-disk storage only)."""
    return os.path.join(current_app.config["UPLOAD_DIR"], AVATAR_PREFIX)
