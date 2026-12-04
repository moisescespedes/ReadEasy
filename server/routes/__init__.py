from .auth import auth_bp
from .health import health_bp
from .home import home_bp
from .users import users_bp


def register_blueprints(app):
    """Register every API blueprint. Add new ones here."""
    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(users_bp, url_prefix="/api")
    app.register_blueprint(home_bp, url_prefix="/api")
