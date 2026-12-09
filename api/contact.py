"""Vercel Python Serverless Function for handling portfolio contact form submissions."""

from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler
import json
import os
import re
import smtplib
import ssl
import sys
from urllib.parse import parse_qs

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass


MAX_BODY_BYTES = 16 * 1024
EMAIL_RE = re.compile(r"^[^@\s\r\n]+@[^@\s\r\n]+\.[^@\s\r\n]+$")


def _clean_header_value(value: str) -> str:
    return re.sub(r"[\r\n]+", " ", value).strip()


def _parse_payload(raw_body: bytes, content_type: str) -> dict:
    text = raw_body.decode("utf-8", errors="replace").strip()
    if not text:
        return {}
    if "application/x-www-form-urlencoded" in content_type:
        parsed = parse_qs(text, keep_blank_values=True)
        return {k: (v[0] if v else "") for k, v in parsed.items()}
    return json.loads(text)


def _send_email(name: str, sender_email: str, message_text: str) -> None:
    smtp_host = os.environ.get("SMTP_HOST", "smtp.gmail.com").strip()
    smtp_port = int(os.environ.get("SMTP_PORT", "465").strip() or "465")
    smtp_user = os.environ.get("SMTP_USER", "").strip()
    smtp_pass = os.environ.get("SMTP_PASS", "").strip()
    to_email = os.environ.get("CONTACT_TO_EMAIL", "sumontakolley5@gmail.com").strip()

    if not smtp_user or not smtp_pass:
        raise RuntimeError("SMTP_USER and SMTP_PASS environment variables are not configured.")

    if smtp_host == "smtp.gmail.com" and " " in smtp_pass and len(smtp_pass.replace(" ", "")) == 16:
        smtp_pass = smtp_pass.replace(" ", "")

    msg = EmailMessage()
    msg["Subject"] = f"Portfolio Contact from {_clean_header_value(name)}"
    msg["From"] = smtp_user
    msg["To"] = to_email
    msg["Reply-To"] = _clean_header_value(sender_email)
    msg.set_content(
        f"New message from your portfolio contact form\n"
        f"{'-' * 44}\n"
        f"Name:  {name}\n"
        f"Email: {sender_email}\n\n"
        f"Message:\n{message_text}\n"
    )

    context = ssl.create_default_context()
    if smtp_port == 465:
        try:
            with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=12, context=context) as server:
                server.ehlo()
                server.login(smtp_user, smtp_pass)
                server.send_message(msg)
            return
        except (TimeoutError, OSError, smtplib.SMTPServerDisconnected, ssl.SSLError) as exc:
            print(f"[contact.py] Port 465 failed ({type(exc).__name__}: {exc}); retrying port 587 STARTTLS...", file=sys.stderr, flush=True)
            smtp_port = 587

    with smtplib.SMTP(smtp_host, smtp_port, timeout=12) as server:
        server.ehlo()
        server.starttls(context=context)
        server.ehlo()
        server.login(smtp_user, smtp_pass)
        server.send_message(msg)


class handler(BaseHTTPRequestHandler):
    def _write_cors_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self._write_cors_headers()
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self._write_cors_headers()
        self.end_headers()

    def do_GET(self) -> None:
        self._send_json(405, {"success": False, "error": "Method not allowed. Use POST."})

    def do_POST(self) -> None:
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"success": False, "error": "Invalid Content-Length header."})
            return

        if content_length <= 0:
            self._send_json(400, {"success": False, "error": "Empty request body."})
            return
        if content_length > MAX_BODY_BYTES:
            self._send_json(413, {"success": False, "error": "Request body is too large."})
            return

        raw_body = self.rfile.read(content_length)
        content_type = (self.headers.get("Content-Type") or "").lower()

        try:
            data = _parse_payload(raw_body, content_type)
        except json.JSONDecodeError:
            self._send_json(400, {"success": False, "error": "Invalid JSON payload."})
            return

        name = str(data.get("name", "")).strip()
        email = str(data.get("email", "")).strip()
        message = str(data.get("message", "")).strip()

        if not name or len(name) > 120:
            self._send_json(400, {"success": False, "error": "Please provide a valid name (1-120 characters)."})
            return
        if not EMAIL_RE.match(email) or len(email) > 160:
            self._send_json(400, {"success": False, "error": "Please provide a valid email address."})
            return
        if not message or len(message) > 5000:
            self._send_json(400, {"success": False, "error": "Please enter a message (1-5000 characters)."})
            return

        try:
            _send_email(name, email, message)
        except RuntimeError as exc:
            print(f"[contact.py] RuntimeError: {exc}", file=sys.stderr, flush=True)
            self._send_json(500, {"success": False, "error": str(exc)})
            return
        except smtplib.SMTPAuthenticationError as exc:
            print(f"[contact.py] SMTPAuthenticationError: {exc.smtp_code} {exc.smtp_error}", file=sys.stderr, flush=True)
            self._send_json(500, {"success": False, "error": "SMTP login failed. Ensure SMTP_PASS is a valid 16-char Gmail App Password (not your regular password)."})
            return
        except smtplib.SMTPServerDisconnected as exc:
            print(f"[contact.py] SMTPServerDisconnected ({os.environ.get('SMTP_HOST', 'smtp.gmail.com')}:{os.environ.get('SMTP_PORT', '465')}): {exc}", file=sys.stderr, flush=True)
            self._send_json(500, {"success": False, "error": "SMTP connection closed unexpectedly (check SMTP_PORT=587 in .env, VPN/proxy, or antivirus Email Shield)."})
            return
        except smtplib.SMTPException as exc:
            print(f"[contact.py] {type(exc).__name__}: {exc}", file=sys.stderr, flush=True)
            self._send_json(500, {"success": False, "error": f"SMTP error ({type(exc).__name__}). Check server logs."})
            return
        except (TimeoutError, OSError, ssl.SSLError) as exc:
            print(f"[contact.py] {type(exc).__name__}: {exc}", file=sys.stderr, flush=True)
            self._send_json(500, {"success": False, "error": f"Could not reach SMTP server ({type(exc).__name__})."})
            return
        except Exception as exc:
            print(f"[contact.py] {type(exc).__name__}: {exc}", file=sys.stderr, flush=True)
            self._send_json(500, {"success": False, "error": "Failed to send email. Check server terminal for details."})
            return

        self._send_json(200, {"success": True, "message": "Message sent successfully!"})
