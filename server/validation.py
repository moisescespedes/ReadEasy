"""Input validation for auth. The client mirrors these rules, but these are authoritative."""
import re
from datetime import date

from email_validator import EmailNotValidError, validate_email

MIN_AGE = 13
MAX_AGE = 120
NAME_MAX_LENGTH = 100
PASSWORD_MIN_LENGTH = 8
PASSWORD_MAX_LENGTH = 128


def normalize_name(raw):
    """Return (name, error). Trims and collapses internal whitespace."""
    if not isinstance(raw, str) or not raw.strip():
        return None, "Full name is required."
    name = " ".join(raw.split())
    if len(name) > NAME_MAX_LENGTH:
        return None, f"Name must be at most {NAME_MAX_LENGTH} characters."
    return name, None


def normalize_email(raw):
    """Return (email, error). Email is lowercased so lookups are case-insensitive."""
    if not raw or not isinstance(raw, str):
        return None, "Email is required."
    try:
        result = validate_email(raw.strip(), check_deliverability=False)
    except EmailNotValidError:
        return None, "Enter a valid email address."
    return result.normalized.lower(), None


def password_error(password):
    if not password or not isinstance(password, str):
        return "Password is required."
    if len(password) < PASSWORD_MIN_LENGTH:
        return f"Password must be at least {PASSWORD_MIN_LENGTH} characters."
    if len(password) > PASSWORD_MAX_LENGTH:
        return f"Password must be at most {PASSWORD_MAX_LENGTH} characters."
    if not re.search(r"[A-Za-z]", password) or not re.search(r"\d", password):
        return "Password must include at least one letter and one number."
    return None


def _age_on(birthday, today):
    had_birthday = (today.month, today.day) >= (birthday.month, birthday.day)
    return today.year - birthday.year - (0 if had_birthday else 1)


def parse_birthday(raw, today=None):
    """Return (date, error). Expects ISO format YYYY-MM-DD (what <input type=date> sends)."""
    if not raw or not isinstance(raw, str):
        return None, "Birthday is required."
    try:
        birthday = date.fromisoformat(raw)
    except ValueError:
        return None, "Enter a valid date."

    today = today or date.today()
    if birthday > today:
        return None, "Birthday can't be in the future."
    age = _age_on(birthday, today)
    if age < MIN_AGE:
        return None, f"You must be at least {MIN_AGE} to join ReadEasy."
    if age > MAX_AGE:
        return None, "Enter a valid birthday."
    return birthday, None


def validate_registration(data):
    """Return (cleaned, errors). `errors` maps field name -> message; empty if valid."""
    errors = {}
    name, err = normalize_name(data.get("name"))
    if err:
        errors["name"] = err
    email, err = normalize_email(data.get("email"))
    if err:
        errors["email"] = err
    err = password_error(data.get("password"))
    if err:
        errors["password"] = err
    birthday, err = parse_birthday(data.get("birthday"))
    if err:
        errors["birthday"] = err

    cleaned = {"name": name, "email": email, "password": data.get("password"), "birthday": birthday}
    return cleaned, errors
