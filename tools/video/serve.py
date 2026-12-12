"""Local preview server with byte ranges (needed for seeking), serving the site
and the web film copies at /media/.  Optional speed limit for testing:
    python tools/video/serve.py 5501            full speed
    python tools/video/serve.py 5502 10         about 10 Mbps per response, 60 ms delay
"""
import os
import re
import sys
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

SITE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MEDIA = os.path.join(os.path.dirname(SITE), "private", "video", "web")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5501
MBPS = float(sys.argv[2]) if len(sys.argv) > 2 else 0


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mp4": "video/mp4", ".webp": "image/webp"}

    def log_message(self, *args):
        pass

    def translate_path(self, path):
        clean = path.split("?")[0].split("#")[0]
        if clean.startswith("/media/"):
            return os.path.join(MEDIA, os.path.basename(clean))
        return super().translate_path(path)

    def do_GET(self):
        if MBPS:
            time.sleep(0.06)
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            path = os.path.join(path, "index.html")
        if not os.path.isfile(path):
            return self.send_error(404)
        size = os.path.getsize(path)
        start, end = 0, size - 1
        wanted = re.match(r"bytes=(\d*)-(\d*)$", self.headers.get("Range", ""))
        if wanted and any(wanted.groups()):
            first, last = wanted.groups()
            if first:
                start, end = int(first), min(int(last or end), end)
            else:
                start = max(0, size - int(last))
            if start > end:
                return self.send_error(416)
            self.send_response(206)
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        else:
            self.send_response(200)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        left, began, sent = end - start + 1, time.time(), 0
        try:
            with open(path, "rb") as source:
                source.seek(start)
                while left:
                    block = source.read(min(65536, left))
                    self.wfile.write(block)
                    left -= len(block)
                    sent += len(block)
                    if MBPS:
                        ahead = sent * 8 / (MBPS * 1e6) - (time.time() - began)
                        if ahead > 0:
                            time.sleep(ahead)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass


ThreadingHTTPServer(("127.0.0.1", PORT), partial(Handler, directory=SITE)).serve_forever()
