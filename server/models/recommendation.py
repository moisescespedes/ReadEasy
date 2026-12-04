from datetime import datetime, timezone

from extensions import db


class Recommendation(db.Model):
    """
    A book suggested to one user. Rows are written by the (future) analytics
    pipeline; the API only reads them.
    """

    __tablename__ = "recommendations"
    __table_args__ = (
        db.UniqueConstraint("user_id", "book_id", name="uq_recommendations_user_book"),
    )

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    book_id = db.Column(
        db.Integer, db.ForeignKey("books.id", ondelete="CASCADE"), nullable=False
    )
    # Higher = shown first. Scale is up to the analytics pipeline.
    score = db.Column(db.Float, nullable=False, default=0.0)
    # Short, user-facing explanation, e.g. "Because you finished Piranesi".
    reason = db.Column(db.String(255), nullable=True)
    # Which model/strategy produced it, e.g. "similar_readers" or "popular".
    source = db.Column(db.String(32), nullable=True)
    created_at = db.Column(
        db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc)
    )
    # Set when the user hides it; dismissed rows are never returned.
    dismissed_at = db.Column(db.DateTime, nullable=True)

    book = db.relationship("Book", lazy="joined")

    def to_dict(self):
        return {
            "id": self.id,
            "book": self.book.to_dict(),
            "score": self.score,
            "reason": self.reason,
            "source": self.source,
            "created_at": self.created_at.isoformat(),
        }
