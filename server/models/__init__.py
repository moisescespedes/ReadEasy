# Import every model here so Flask-Migrate sees it when generating migrations.
from .book import Book
from .feed_item import FeedItem
from .recommendation import Recommendation
from .user import User

__all__ = ["Book", "FeedItem", "Recommendation", "User"]
