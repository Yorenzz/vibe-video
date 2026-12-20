# -*- coding: utf-8 -*-
"""渲染《加百列号角》画风 01 高精物理质感重制版（1920x1080 PNG）。"""
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

PROJ = Path(__file__).resolve().parent
ENGINE = PROJ.parents[2] / ".venv/vibe-knowledge-film/engine"
if not ENGINE.is_dir():
    ENGINE = Path.home() / ".gemini/config/skills/vibe-knowledge-film/engine"


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = path.split("?", 1)[0].split("#", 1)[0]
        if p.startswith("/engine/"):
            return str(ENGINE / p[len("/engine/"):])
        return str(PROJ / p.lstrip("/")) if p != "/" else str(PROJ / "style1_hq.html")

    def log_message(self, *a):
        pass


def main():
    (PROJ / "renders").mkdir(exist_ok=True)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/style1_hq.html"
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(
                channel="chrome",
                args=["--disable-lcd-text", "--force-color-profile=srgb"],
            )
            pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
            pg.on("pageerror", lambda e: print("PAGEERROR:", e))
            pg.goto(base)
            pg.wait_for_function("window.HQ_READY === true || window.HQ_ERROR", timeout=30000)
            err = pg.evaluate("window.HQ_ERROR || null")
            if err:
                raise RuntimeError(f"HQ render error: {err}")
            out_path = PROJ / "renders" / "style1_obsidian_gold_hq.png"
            pg.screenshot(path=str(out_path), type="png")
            pg.close()
            print("done", out_path)
            b.close()
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()
