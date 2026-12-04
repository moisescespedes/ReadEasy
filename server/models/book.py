from datetime import datetime, timezone

from extensions import db


class Book(db.Model):
    """A book in the catalog. Shared by recommendations, feed items, and (later) shelves."""

    __tablename__ = "books"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    author = db.Column(db.String(255), nullable=False)
    isbn = db.Column(db.String(20), unique=True, nullable=True)
    cover_url = db.Column(db.String(512), nullable=True)
    description = db.Column(db.Text, nullable=True)
    published_year = db.Column(db.SmallInteger, nullable=True)
    created_at = db.Column(
        db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc)
    )

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "author": self.author,
            "isbn": self.isbn,
            "cover_url": self.cover_url,
            "description": self.description,
            "published_year": self.published_year,
        }
