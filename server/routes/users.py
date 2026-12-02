from flask import Blueprint, jsonify, request, send_from_directory
from flask_jwt_extended import get_jwt_identity, jwt_required

import storage
from extensions import db
from images import InvalidImage, process_avatar
from models import User
from validation import normalize_name

users_bp = Blueprint("users", __name__)


def _current_user():
    return db.session.get(User, int(get_jwt_identity()))


@users_bp.patch("/users/me")
@jwt_required()
def update_me():
    user = _current_user()
    if user is None:
        return jsonify({"error": "User not found."}), 401

    data = request.get_json(silent=True) or {}
    if "name" in data:
        name, err = normalize_name(data.get("name"))
        if err:
            return jsonify({"errors": {"name": err}}), 400
        user.name = name

    db.session.commit()
    return jsonify({"user": user.to_dict()})


@users_bp.put("/users/me/avatar")
@jwt_required()
def upload_avatar():
    user = _current_user()
    if user is None:
        return jsonify({"error": "User not found."}), 401

    file = request.files.get("avatar")
    if file is None or not file.filename:
        return jsonify({"errors": {"avatar": "Choose an image to upload."}}), 400

    try:
        webp = process_avatar(file.read())
    except InvalidImage as e:
        return jsonify({"errors": {"avatar": str(e)}}), 400

    old_key = user.avatar_key
    user.avatar_key = storage.save_avatar(webp)
    db.session.commit()
    storage.delete(old_key)  # only after the new one is safely saved
    return jsonify({"user": user.to_dict()})


@users_bp.delete("/users/me/avatar")
@jwt_required()
def delete_avatar():
    user = _current_user()
    if user is None:
        return jsonify({"error": "User not found."}), 401

    old_key, user.avatar_key = user.avatar_key, None
    db.session.commit()
    storage.delete(old_key)
    return jsonify({"user": user.to_dict()})


@users_bp.get("/avatars/<filename>")
def serve_avatar(filename):
    """Public, like an S3/CDN URL. Keys are random, so they can be cached forever."""
    response = send_from_directory(storage.avatar_dir(), filename, mimetype="image/webp")
    response.headers["Cache-Control"] = "public, max-age=31536000, immutable"
    return response
