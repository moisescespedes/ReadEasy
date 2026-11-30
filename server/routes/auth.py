from flask import Blueprint, jsonify, request
from flask_jwt_extended import (
    create_access_token,
    create_refresh_token,
    get_jwt_identity,
    jwt_required,
    set_access_cookies,
    set_refresh_cookies,
    unset_jwt_cookies,
)
from sqlalchemy.exc import IntegrityError

from extensions import db
from models import User
from validation import normalize_email, validate_registration

auth_bp = Blueprint("auth", __name__)


def _login_response(user, status=200):
    """Build a JSON response carrying the user and fresh JWT cookies."""
    identity = str(user.id)  # JWT "sub" must be a string
    response = jsonify({"user": user.to_dict()})
    set_access_cookies(response, create_access_token(identity=identity))
    set_refresh_cookies(response, create_refresh_token(identity=identity))
    return response, status


@auth_bp.post("/register")
def register():
    data = request.get_json(silent=True) or {}
    cleaned, errors = validate_registration(data)
    if errors:
        return jsonify({"errors": errors}), 400

    if User.query.filter_by(email=cleaned["email"]).first():
        return jsonify({"errors": {"email": "An account with this email already exists."}}), 409

    user = User(email=cleaned["email"], birthday=cleaned["birthday"])
    user.set_password(cleaned["password"])
    db.session.add(user)
    try:
        db.session.commit()
    except IntegrityError:
        # Two simultaneous sign-ups with the same email: the unique index catches it.
        db.session.rollback()
        return jsonify({"errors": {"email": "An account with this email already exists."}}), 409

    return _login_response(user, 201)


@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    email, _ = normalize_email(data.get("email"))
    password = data.get("password") or ""

    user = User.query.filter_by(email=email).first() if email else None
    # Same message for unknown email and wrong password, so emails can't be probed.
    if user is None or not user.check_password(password):
        return jsonify({"error": "Invalid email or password."}), 401

    return _login_response(user)


@auth_bp.post("/logout")
def logout():
    response = jsonify({"message": "Logged out."})
    unset_jwt_cookies(response)
    return response


@auth_bp.post("/refresh")
@jwt_required(refresh=True)
def refresh():
    response = jsonify({"message": "Refreshed."})
    set_access_cookies(response, create_access_token(identity=get_jwt_identity()))
    return response


@auth_bp.get("/me")
@jwt_required()
def me():
    user = db.session.get(User, int(get_jwt_identity()))
    if user is None:
        # Token is valid but the account was deleted.
        return jsonify({"error": "User not found."}), 401
    return jsonify({"user": user.to_dict()})
