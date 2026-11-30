# Import every model here so Flask-Migrate sees it when generating migrations.
from .user import User

__all__ = ["User"]
