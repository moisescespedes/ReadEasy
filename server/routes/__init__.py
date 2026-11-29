from .health import health_bp


def register_blueprints(app):
    """Register every API blueprint. Add new ones here."""
    app.register_blueprint(health_bp, url_prefix="/api")
