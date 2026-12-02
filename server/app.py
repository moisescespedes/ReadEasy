from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from extensions import db, jwt, migrate
from routes import register_blueprints


def create_app(config_class=Config):
    """Application factory. `flask --app app run` finds this automatically."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    if not app.config["SQLALCHEMY_DATABASE_URI"]:
        raise RuntimeError("DATABASE_URL is not set. Copy server/.env.example to server/.env.")

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    register_jwt_handlers()

    # The Vite dev server proxies /api to Flask, so CORS is only needed if the
    # client is ever served from a different origin without the proxy.
    CORS(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )

    import models  # noqa: F401  (registers models with SQLAlchemy / migrations)

    register_blueprints(app)

    @app.errorhandler(413)
    def too_large(e):
        return jsonify({"errors": {"avatar": "That file is too large (max 5 MB)."}}), 413

    return app


def register_jwt_handlers():
    """Return JSON (not HTML) for every JWT failure, all as 401."""

    @jwt.unauthorized_loader
    def missing_token(reason):
        return jsonify({"error": "Not logged in."}), 401

    @jwt.invalid_token_loader
    def invalid_token(reason):
        return jsonify({"error": "Invalid session."}), 401

    @jwt.expired_token_loader
    def expired_token(header, payload):
        return jsonify({"error": "Session expired."}), 401


if __name__ == "__main__":
    create_app().run(debug=True)
