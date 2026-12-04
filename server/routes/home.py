"""Read-only endpoints behind the signed-in home page (feed + recommendations)."""
from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from extensions import db
from models import FeedItem, Recommendation

home_bp = Blueprint("home", __name__)


def _int_arg(name, default, lo, hi):
    try:
        value = int(request.args.get(name, default))
    except (TypeError, ValueError):
        value = default
    return max(lo, min(hi, value))


@home_bp.get("/recommendations")
@jwt_required()
def list_recommendations():
    """The current user's top recommendations, best first."""
    user_id = int(get_jwt_identity())
    limit = _int_arg("limit", 6, 1, 24)

    recs = db.session.scalars(
        db.select(Recommendation)
        .where(Recommendation.user_id == user_id, Recommendation.dismissed_at.is_(None))
        .order_by(Recommendation.score.desc(), Recommendation.id.desc())
        .limit(limit)
    ).all()
    return jsonify({"recommendations": [r.to_dict() for r in recs]})


@home_bp.get("/feed")
@jwt_required()
def list_feed():
    """
    Newest-first feed, paginated by cursor: pass ?before=<next_cursor>.

    Everyone sees the same feed for now; once there's a follow graph and
    analytics, filter/rank it per user here.
    """
    limit = _int_arg("limit", 20, 1, 50)
    before = request.args.get("before", type=int)

    query = db.select(FeedItem).order_by(FeedItem.id.desc()).limit(limit + 1)
    if before:
        query = query.where(FeedItem.id < before)

    items = db.session.scalars(query).unique().all()
    has_more = len(items) > limit
    items = items[:limit]
    return jsonify({
        "items": [i.to_dict() for i in items],
        "next_cursor": items[-1].id if has_more else None,
    })
