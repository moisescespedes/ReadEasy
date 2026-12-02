from flask import Blueprint, current_app, jsonify, request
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

import storage
from extensions import db
from google_auth import GoogleTokenError, fetch_photo, verify_credential
from images import InvalidImage, process_avatar
from models import User
from validation import normalize_email, normalize_name, parse_birthday, validate_registration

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

    user = User(name=cleaned["name"], email=cleaned["email"], birthday=cleaned["birthday"])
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


@auth_bp.post("/google")
def google():
    """Sign in (or sign up) with a Google ID token from the Sign in with Google button.

    Body: { credential, name?, birthday? }
    - Existing account (by Google ID, or by verified email -> linked): logs in.
    - New account without birthday: 200 { status: "needs_profile", profile } so the
      client can ask for a birthday (Google doesn't share it), then call again with it.
    """
    client_id = current_app.config.get("GOOGLE_CLIENT_ID")
    if not client_id:
        return jsonify({"error": "Google sign-in isn't configured on the server."}), 503

    data = request.get_json(silent=True) or {}
    try:
        claims = verify_credential(data.get("credential"), client_id)
    except GoogleTokenError:
        return jsonify({"error": "Google sign-in failed. Please try again."}), 401

    google_sub = claims["sub"]
    email = claims["email"].lower()

    user = User.query.filter_by(google_sub=google_sub).first()
    if user is None:
        user = User.query.filter_by(email=email).first()
        if user is not None:
            # Same verified email as an existing password account: link it.
            user.google_sub = google_sub
            db.session.commit()
    if user is not None:
        return _login_response(user)

    # New account: Google doesn't provide a birthday, so ask for one first.
    if data.get("birthday") is None:
        return jsonify({
            "status": "needs_profile",
            "profile": {"name": claims.get("name") or "", "email": email},
        })

    errors = {}
    name, err = normalize_name(data.get("name") or claims.get("name"))
    if err:
        errors["name"] = err
    birthday, err = parse_birthday(data.get("birthday"))
    if err:
        errors["birthday"] = err
    if errors:
        return jsonify({"errors": errors}), 400

    user = User(name=name, email=email, birthday=birthday, google_sub=google_sub)
    photo = fetch_photo(claims.get("picture"))
    if photo:
        try:
            user.avatar_key = storage.save_avatar(process_avatar(photo))
        except InvalidImage:
            pass  # no photo is fine
    db.session.add(user)
    try:
        db.session.commit()
    except IntegrityError:
        # Same Google account finishing sign-up twice at once.
        db.session.rollback()
        storage.delete(user.avatar_key)
        return jsonify({"error": "This Google account is already registered. Try signing in again."}), 409

    return _login_response(user, 201)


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
