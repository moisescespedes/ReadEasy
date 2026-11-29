from flask import Flask
from flask_cors import CORS

from config import Config
from routes import register_blueprints


def create_app(config_class=Config):
    """Application factory. `flask --app app run` finds this automatically."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    # The Vite dev server proxies /api to Flask, so CORS is only needed if the
    # client is ever served from a different origin without the proxy.
    CORS(app, resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}})

    register_blueprints(app)
    return app


if __name__ == "__main__":
    create_app().run(debug=True)
