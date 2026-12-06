#!/usr/bin/env python3
"""Render all Stitch HTML screens into one combined PDF via Chrome CDP."""

from __future__ import annotations

import base64
import json
import os
import socket
import struct
import subprocess
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT_DIR = ROOT / "_pdf_build"
FINAL_PDF = ROOT / "majalleh-nemooneh.pdf"
PORT = 9333
DESKTOP = (1440, 900)
MOBILE = (390, 844)
MOBILE_PAGES = {15, 16, 17, 18}
# 2x for sharper PDF; keep 1x if memory becomes an issue
DEVICE_SCALE = 2


class WebSocketClient:
    def __init__(self, url: str, timeout: float = 60.0):
        assert url.startswith("ws://")
        rest = url[len("ws://") :]
        hostport, _, path = rest.partition("/")
        host, _, port_s = hostport.partition(":")
        port = int(port_s or "80")
        path = "/" + path
        self.sock = socket.create_connection((host, port), timeout=timeout)
        self.sock.settimeout(timeout)
        key = base64.b64encode(os.urandom(16)).decode()
        req = (
            f"GET {path} HTTP/1.1\r\n"
            f"Host: {hostport}\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            "Sec-WebSocket-Version: 13\r\n"
            "\r\n"
        )
        self.sock.sendall(req.encode())
        data = b""
        while b"\r\n\r\n" not in data:
            chunk = self.sock.recv(4096)
            if not chunk:
                raise RuntimeError("websocket handshake failed")
            data += chunk
        if b"101" not in data.split(b"\r\n", 1)[0]:
            raise RuntimeError(f"websocket handshake rejected: {data[:200]!r}")

    def send(self, payload: str) -> None:
        raw = payload.encode()
        header = bytearray([0x81])
        n = len(raw)
        mask_bit = 0x80
        if n < 126:
            header.append(mask_bit | n)
        elif n < 65536:
            header.append(mask_bit | 126)
            header.extend(struct.pack("!H", n))
        else:
            header.append(mask_bit | 127)
            header.extend(struct.pack("!Q", n))
        mask = os.urandom(4)
        header.extend(mask)
        body = bytes(b ^ mask[i % 4] for i, b in enumerate(raw))
        self.sock.sendall(header + body)

    def recv(self) -> str:
        while True:
            hdr = self._recv_exact(2)
            opcode = hdr[0] & 0x0F
            masked = bool(hdr[1] & 0x80)
            length = hdr[1] & 0x7F
            if length == 126:
                length = struct.unpack("!H", self._recv_exact(2))[0]
            elif length == 127:
                length = struct.unpack("!Q", self._recv_exact(8))[0]
            mask = self._recv_exact(4) if masked else b""
            payload = self._recv_exact(length)
            if masked:
                payload = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
            if opcode == 0x8:
                raise RuntimeError("websocket closed")
            if opcode == 0x9:
                self._pong(payload)
                continue
            if opcode in (0x1, 0x2):
                return payload.decode() if opcode == 0x1 else payload.decode("utf-8", "replace")

    def _pong(self, payload: bytes) -> None:
        header = bytearray([0x8A])
        n = len(payload)
        mask_bit = 0x80
        if n < 126:
            header.append(mask_bit | n)
        else:
            header.append(mask_bit | 126)
            header.extend(struct.pack("!H", n))
        mask = os.urandom(4)
        header.extend(mask)
        body = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        self.sock.sendall(header + body)

    def _recv_exact(self, n: int) -> bytes:
        buf = b""
        while len(buf) < n:
            chunk = self.sock.recv(n - len(buf))
            if not chunk:
                raise RuntimeError("socket closed")
            buf += chunk
        return buf

    def close(self) -> None:
        try:
            self.sock.close()
        except Exception:
            pass


class CDP:
    def __init__(self, ws_url: str):
        self.ws = WebSocketClient(ws_url)
        self._id = 0

    def call(self, method: str, params: dict | None = None, timeout: float = 180.0) -> dict:
        self._id += 1
        msg_id = self._id
        payload: dict = {"id": msg_id, "method": method}
        if params is not None:
            payload["params"] = params
        self.ws.send(json.dumps(payload))
        deadline = time.time() + timeout
        while time.time() < deadline:
            data = json.loads(self.ws.recv())
            if data.get("id") == msg_id:
                if "error" in data:
                    raise RuntimeError(f"{method}: {data['error']}")
                return data.get("result", {})
        raise TimeoutError(method)

    def close(self) -> None:
        self.ws.close()


def wait_devtools(timeout: float = 20.0) -> None:
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/version") as r:
                json.load(r)
                return
        except Exception:
            time.sleep(0.15)
    raise RuntimeError("Chrome DevTools did not start")


def attach_first_page() -> CDP:
    with urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/list") as r:
        pages = json.load(r)
    for p in pages:
        if p.get("type") == "page" and "webSocketDebuggerUrl" in p:
            return CDP(p["webSocketDebuggerUrl"])
    req = urllib.request.Request(
        f"http://127.0.0.1:{PORT}/json/new?about:blank", method="PUT"
    )
    with urllib.request.urlopen(req) as r:
        info = json.load(r)
    return CDP(info["webSocketDebuggerUrl"])


def jpeg_to_single_page_pdf(jpeg: bytes, width_px: int, height_px: int, dpi: float = 96.0) -> bytes:
    """Embed one JPEG as a single PDF page sized to CSS pixels."""
    page_w = width_px * 72.0 / dpi
    page_h = height_px * 72.0 / dpi

    objects: list[bytes] = []

    def add(obj: bytes) -> int:
        objects.append(obj)
        return len(objects)

    add(b"<< /Type /Catalog /Pages 2 0 R >>")
    add(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    add(
        f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {page_w:.2f} {page_h:.2f}] "
        f"/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>".encode()
    )
    add(
        f"<< /Type /XObject /Subtype /Image /Width {width_px} /Height {height_px} "
        f"/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode "
        f"/Length {len(jpeg)} >>\nstream\n".encode()
        + jpeg
        + b"\nendstream"
    )
    content = f"q\n{page_w:.2f} 0 0 {page_h:.2f} 0 0 cm\n/Im0 Do\nQ\n".encode()
    add(f"<< /Length {len(content)} >>\nstream\n".encode() + content + b"endstream")

    out = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for i, obj in enumerate(objects, start=1):
        offsets.append(len(out))
        out.extend(f"{i} 0 obj\n".encode())
        out.extend(obj)
        out.extend(b"\nendobj\n")
    xref_pos = len(out)
    out.extend(f"xref\n0 {len(objects) + 1}\n".encode())
    out.extend(b"0000000000 65535 f \n")
    for off in offsets[1:]:
        out.extend(f"{off:010d} 00000 n \n".encode())
    out.extend(
        f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\n"
        f"startxref\n{xref_pos}\n%%EOF\n".encode()
    )
    return bytes(out)


def png_to_jpeg(png_path: Path, jpeg_path: Path, quality: int = 3) -> tuple[int, int]:
    """Convert PNG→JPEG with ffmpeg; return pixel dimensions from ffprobe/ffmpeg output."""
    subprocess.check_call(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(png_path),
            "-q:v",
            str(quality),
            str(jpeg_path),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    probe = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height",
            "-of",
            "csv=p=0:s=x",
            str(jpeg_path),
        ],
        text=True,
    ).strip()
    w_s, h_s = probe.split("x")
    return int(w_s), int(h_s)


def wait_for_ready(cdp: CDP, settle_s: float = 3.5) -> None:
    deadline = time.time() + 30
    while time.time() < deadline:
        state = cdp.call(
            "Runtime.evaluate",
            {"expression": "document.readyState", "returnByValue": True},
        )
        if state.get("result", {}).get("value") == "complete":
            break
        time.sleep(0.2)
    # Allow Tailwind CDN, webfonts, and remote images to settle
    time.sleep(settle_s)


def render_html(cdp: CDP, html_path: Path, out_pdf: Path, page_num: int) -> None:
    width, height = MOBILE if page_num in MOBILE_PAGES else DESKTOP
    url = html_path.resolve().as_uri()
    mobile = page_num in MOBILE_PAGES

    cdp.call("Page.enable")
    cdp.call("Network.enable")
    cdp.call(
        "Emulation.setDeviceMetricsOverride",
        {
            "width": width,
            "height": height,
            "deviceScaleFactor": DEVICE_SCALE,
            "mobile": mobile,
        },
    )
    cdp.call("Emulation.setEmulatedMedia", {"media": "screen"})
    cdp.call("Page.navigate", {"url": url})
    wait_for_ready(cdp)

    metrics = cdp.call(
        "Runtime.evaluate",
        {
            "expression": f"""(() => {{
              const doc = document.documentElement;
              const body = document.body;
              const h = Math.max(
                body ? body.scrollHeight : 0,
                body ? body.offsetHeight : 0,
                doc.clientHeight,
                doc.scrollHeight,
                doc.offsetHeight
              );
              return {{
                width: Math.max(doc.clientWidth, {width}),
                height: Math.max(h, {height})
              }};
            }})()""",
            "returnByValue": True,
        },
    )
    value = metrics.get("result", {}).get("value") or {}
    content_w = int(value.get("width") or width)
    content_h = int(value.get("height") or height)
    content_h = min(max(content_h, height), 30000)

    # Expand viewport so beyond-viewport capture is stable
    cdp.call(
        "Emulation.setDeviceMetricsOverride",
        {
            "width": content_w,
            "height": min(content_h, 16000),
            "deviceScaleFactor": DEVICE_SCALE,
            "mobile": mobile,
        },
    )
    time.sleep(0.6)

    shot = cdp.call(
        "Page.captureScreenshot",
        {
            "format": "png",
            "fromSurface": True,
            "captureBeyondViewport": True,
            "clip": {
                "x": 0,
                "y": 0,
                "width": content_w,
                "height": content_h,
                "scale": 1,
            },
        },
        timeout=180.0,
    )
    png_path = OUT_DIR / f"{page_num:02d}.png"
    jpg_path = OUT_DIR / f"{page_num:02d}.jpg"
    png_path.write_bytes(base64.b64decode(shot["data"]))

    px_w, px_h = png_to_jpeg(png_path, jpg_path)
    # PDF page should match CSS px size, not device-scaled bitmap px
    pdf_bytes = jpeg_to_single_page_pdf(
        jpg_path.read_bytes(),
        width_px=content_w,
        height_px=content_h,
        dpi=96.0,
    )
    out_pdf.write_bytes(pdf_bytes)
    png_path.unlink(missing_ok=True)
    jpg_path.unlink(missing_ok=True)
    print(
        f"  page {page_num:02d}: {out_pdf.name} "
        f"({content_w}x{content_h}css / {px_w}x{px_h}px, {len(pdf_bytes) // 1024} KB)"
    )


def main() -> None:
    OUT_DIR.mkdir(exist_ok=True)
    for old in OUT_DIR.glob("*"):
        if old.suffix in {".pdf", ".png", ".jpg"}:
            old.unlink()

    profile = Path("/tmp/chrome-pdf-profile")
    profile.mkdir(exist_ok=True)
    chrome = subprocess.Popen(
        [
            "google-chrome",
            "--headless=new",
            f"--remote-debugging-port={PORT}",
            "--disable-gpu",
            "--no-first-run",
            "--no-default-browser-check",
            f"--user-data-dir={profile}",
            "--hide-scrollbars",
            "--font-render-hinting=none",
            "about:blank",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    pdfs: list[Path] = []
    try:
        wait_devtools()
        cdp = attach_first_page()
        try:
            for i in range(1, 19):
                html = ROOT / "legacy-html" / f"_{i}" / "code.html"
                if not html.exists():
                    html = ROOT / f"_{i}" / "code.html"
                if not html.exists():
                    raise FileNotFoundError(html)
                out = OUT_DIR / f"{i:02d}.pdf"
                print(f"Rendering {html.relative_to(ROOT)} ...")
                render_html(cdp, html, out, i)
                pdfs.append(out)
        finally:
            cdp.close()
    finally:
        chrome.terminate()
        try:
            chrome.wait(timeout=8)
        except subprocess.TimeoutExpired:
            chrome.kill()

    if not pdfs:
        raise SystemExit("no PDFs produced")

    subprocess.check_call(["pdfunite", *[str(p) for p in pdfs], str(FINAL_PDF)])
    size_kb = FINAL_PDF.stat().st_size // 1024
    print(f"\nWrote {FINAL_PDF} ({size_kb} KB) from {len(pdfs)} screens")


if __name__ == "__main__":
    main()
