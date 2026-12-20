# -*- coding: utf-8 -*-
"""生成「夜航船 · 七大认知陷阱」1:1 / 4:3 / 16:9 三版高清合集封面到 renders/。"""
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

PROJ = Path(__file__).resolve().parent
ENGINE = PROJ.parents[0] / ".venv/vibe-knowledge-film/engine"
if not ENGINE.is_dir():
    ENGINE = Path.home() / ".gemini/config/skills/vibe-knowledge-film/engine"


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = path.split("?", 1)[0].split("#", 1)[0]
        if p.startswith("/engine/"):
            return str(ENGINE / p[len("/engine/"):])
        return str(PROJ / p.lstrip("/")) if p != "/" else str(PROJ / "collection_cover.html")

    def log_message(self, *a):
        pass


def main():
    (PROJ / "renders").mkdir(exist_ok=True)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/collection_cover.html"
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(channel="chrome", args=["--disable-lcd-text", "--force-color-profile=srgb"])
            for mode, w, h, out_name in [
                ("1x1", 1080, 1080, "collection_cover_1x1.png"),
                ("4x3", 1440, 1080, "collection_cover_4x3.png"),
                ("16x9", 1920, 1080, "collection_cover_16x9.png"),
            ]:
                pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
                pg.goto(f"{base}?mode={mode}")
                pg.wait_for_function("window.COVER_READY === true", timeout=30000)
                pg.screenshot(path=str(PROJ / "renders" / out_name), type="png")
                pg.close()
                print("done", PROJ / "renders" / out_name)
            b.close()
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()
