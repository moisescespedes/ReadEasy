from datetime import datetime, timezone

from werkzeug.security import check_password_hash, generate_password_hash

import storage
from extensions import db


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    # None for accounts that only sign in with Google.
    password_hash = db.Column(db.String(255), nullable=True)
    # Google's stable account ID ("sub" claim); set once the account is linked to Google.
    google_sub = db.Column(db.String(255), unique=True, nullable=True, index=True)
    birthday = db.Column(db.Date, nullable=False)
    # Storage key of the profile picture (see storage.py), or None.
    avatar_key = db.Column(db.String(255), nullable=True)
    created_at = db.Column(
        db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc)
    )

    def set_password(self, password):
        # Werkzeug's default is scrypt with a per-password salt.
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        if not self.password_hash:  # Google-only account
            return False
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        """Public representation — never includes the password hash."""
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "birthday": self.birthday.isoformat(),
            "avatar_url": storage.avatar_url(self.avatar_key),
            "created_at": self.created_at.isoformat(),
        }
