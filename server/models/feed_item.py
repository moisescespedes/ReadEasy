from datetime import datetime, timezone

import storage
from extensions import db

# What kind of card the client renders.
FEED_KINDS = ("activity", "post", "news")
# For kind == "activity": what the actor did with the book.
ACTIVITY_ACTIONS = ("started", "finished", "rated", "shelved")


class FeedItem(db.Model):
    """
    One entry in the home feed. A single table with a `kind` discriminator keeps
    the feed query to one ordered scan; unused columns are null per kind:

      activity  actor + book + action (+ rating when action == "rated")
      post      actor + body (+ optional book being discussed)
      news      title + body (+ optional link_url / book); no actor
    """

    __tablename__ = "feed_items"

    id = db.Column(db.Integer, primary_key=True)
    kind = db.Column(db.String(16), nullable=False)
    actor_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=True, index=True
    )
    book_id = db.Column(
        db.Integer, db.ForeignKey("books.id", ondelete="SET NULL"), nullable=True
    )
    action = db.Column(db.String(16), nullable=True)
    rating = db.Column(db.SmallInteger, nullable=True)  # 1–5
    title = db.Column(db.String(200), nullable=True)
    body = db.Column(db.Text, nullable=True)
    link_url = db.Column(db.String(512), nullable=True)
    created_at = db.Column(
        db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc), index=True
    )

    actor = db.relationship("User", lazy="joined")
    book = db.relationship("Book", lazy="joined")

    def to_dict(self):
        return {
            "id": self.id,
            "kind": self.kind,
            "actor": self.actor and {
                "id": self.actor.id,
                "name": self.actor.name,
                "avatar_url": storage.avatar_url(self.actor.avatar_key),
            },
            "book": self.book and self.book.to_dict(),
            "action": self.action,
            "rating": self.rating,
            "title": self.title,
            "body": self.body,
            "link_url": self.link_url,
            "created_at": self.created_at.isoformat(),
        }
