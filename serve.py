#!/usr/bin/env python3
"""Local portfolio server."""
import http.server
import socket
import socketserver
import sys
import webbrowser
from pathlib import Path

HOST = "127.0.0.1"
PORTS = (5500, 5501, 8080, 8000)
ROOT = Path(__file__).resolve().parent
URL_FILE = ROOT / "server-url.txt"


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def handle_one_request(self):
        try:
            super().handle_one_request()
        except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError):
            pass

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path in ("/", "/index.html") or path.startswith("/none"):
            self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {args[0]} {args[1]}")


class ThreadedServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def start_server(open_browser=False):
    socketserver.TCPServer.allow_reuse_address = True
    last_error = None

    for port in PORTS:
        try:
            httpd = ThreadedServer((HOST, port), Handler)
        except OSError as exc:
            last_error = exc
            print(f"Port {port} unavailable: {exc}")
            continue

        url = f"http://{HOST}:{port}/index.html"
        URL_FILE.write_text(url, encoding="utf-8")
        print("=" * 50)
        print(f"Portfolio is running at:\n  {url}")
        print("=" * 50)
        print("Keep this window open while viewing the site.")
        print("Press Ctrl+C to stop.\n")

        if open_browser:
            webbrowser.open(url)

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
        finally:
            httpd.server_close()
            if URL_FILE.exists():
                URL_FILE.unlink()
        return 0

    print("ERROR: Could not start server on any port.")
    if last_error:
        print(f"Last error: {last_error}")
    input("Press Enter to close...")
    return 1


if __name__ == "__main__":
    open_browser = "--open" in sys.argv
    sys.exit(start_server(open_browser=open_browser))
