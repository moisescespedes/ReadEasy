"""Verify Google ID tokens and fetch Google profile photos."""
from urllib.parse import urlparse

import requests
from cachecontrol import CacheControl
from google.auth.transport.requests import Request
from google.oauth2 import id_token

# Reuse Google's public signing keys between requests (they're cacheable for hours).
_session = CacheControl(requests.Session())
_transport = Request(session=_session)

MAX_PHOTO_BYTES = 5 * 1024 * 1024


class GoogleTokenError(ValueError):
    pass


def verify_credential(credential, client_id):
    """Return the verified claims of a Google ID token, or raise GoogleTokenError.

    verify_oauth2_token checks the signature against Google's keys, the expiry,
    that the issuer is Google, and that the token was issued for *our* client ID.
    """
    if not credential or not isinstance(credential, str):
        raise GoogleTokenError("Missing Google credential.")
    try:
        claims = id_token.verify_oauth2_token(credential, _transport, client_id)
    except ValueError as e:
        raise GoogleTokenError(str(e)) from e
    if not claims.get("email") or not claims.get("email_verified"):
        raise GoogleTokenError("Google account email is not verified.")
    return claims


def fetch_photo(url):
    """Download a Google profile photo; return bytes or None. Never raises.

    Only Google's photo host is allowed, so a crafted token can't make the
    server request arbitrary URLs.
    """
    try:
        parsed = urlparse(url or "")
        if parsed.scheme != "https" or not parsed.hostname or not parsed.hostname.endswith(".googleusercontent.com"):
            return None
        # Google photo URLs end in a size directive like "=s96-c"; ask for a bigger square.
        if "=" in parsed.path.rsplit("/", 1)[-1]:
            url = url.rsplit("=", 1)[0] + "=s512-c"
        with requests.get(url, timeout=5, stream=True) as r:
            r.raise_for_status()
            data = r.raw.read(MAX_PHOTO_BYTES + 1, decode_content=True)
        return data if len(data) <= MAX_PHOTO_BYTES else None
    except Exception:
        return None
