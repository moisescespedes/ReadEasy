from flask import Blueprint, jsonify

health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health():
    """Lets the client check that the API is reachable."""
    return jsonify({"status": "ok"})
