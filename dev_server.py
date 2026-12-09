"""Local development server for the portfolio + /api/contact Python serverless route."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path

from api.contact import handler as ContactHandler


ROOT = Path(__file__).resolve().parent


def load_local_env() -> None:
    env_path = ROOT / ".env"
    if not env_path.is_file():
        return
    try:
        from dotenv import load_dotenv
        load_dotenv(env_path)
        return
    except ImportError:
        pass
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


class DevHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _delegate_contact(self, method: str) -> None:
        self._send_json = ContactHandler._send_json.__get__(self, DevHandler)
        getattr(ContactHandler, f"do_{method}")(self)

    def do_OPTIONS(self) -> None:
        if self.path.split("?", 1)[0] == "/api/contact":
            self._delegate_contact("OPTIONS")
        else:
            super().do_OPTIONS()

    def do_GET(self) -> None:
        if self.path.split("?", 1)[0] == "/api/contact":
            self._delegate_contact("GET")
        else:
            super().do_GET()

    def do_POST(self) -> None:
        if self.path.split("?", 1)[0] == "/api/contact":
            self._delegate_contact("POST")
        else:
            self.send_error(404, "Not Found")


if __name__ == "__main__":
    load_local_env()
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), DevHandler)
    has_smtp = bool(os.environ.get("SMTP_USER") and os.environ.get("SMTP_PASS"))
    print(f"Portfolio dev server running at http://127.0.0.1:{port}")
    print("SMTP configured:" , "YES" if has_smtp else "NO (copy .env.example to .env and set SMTP_PASS)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()
