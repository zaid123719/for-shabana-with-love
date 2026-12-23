from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import socket
import webbrowser

BASE = Path(__file__).resolve().parent
HOST = "127.0.0.1"
START_PORT = 4173
END_PORT = 4190

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Keep the preview window readable; Python still prints server errors.
        pass

def find_port():
    for port in range(START_PORT, END_PORT + 1):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            try:
                sock.bind((HOST, port))
                return port
            except OSError:
                continue
    raise RuntimeError(
        f"Ports {START_PORT}-{END_PORT} are busy. Close an old preview window and try again."
    )

def main():
    port = find_port()
    handler = partial(Handler, directory=str(BASE))
    server = ThreadingHTTPServer((HOST, port), handler)
    url = f"http://{HOST}:{port}/"
    print()
    print("  FOR SHABANA, WITH LOVE")
    print("  -----------------------------------------")
    print(f"  Project folder : {BASE}")
    print(f"  Preview URL    : {url}")
    print()
    print("  Keep this window open while viewing the site.")
    print("  Press Ctrl + C here to stop the preview.")
    print()
    try:
        webbrowser.open(url, new=2)
    except Exception:
        print("  Browser did not open automatically; copy the URL above.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\\nPreview stopped.")
    finally:
        server.server_close()

if __name__ == "__main__":
    main()
