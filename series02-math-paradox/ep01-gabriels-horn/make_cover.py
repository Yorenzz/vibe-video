# -*- coding: utf-8 -*-
"""生成《数学反常识 · 第 1 集：加百列号角》3:4 / 4:3 / 16:9 三版高清抖音封面到 renders/。"""
import http.server
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

PROJ = Path(__file__).resolve().parent
ENGINE = PROJ.parents[1] / ".venv/vibe-knowledge-film/engine"
if not ENGINE.is_dir():
    ENGINE = Path.home() / ".gemini/config/skills/vibe-knowledge-film/engine"


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = path.split("?", 1)[0].split("#", 1)[0]
        if p.startswith("/engine/"):
            return str(ENGINE / p[len("/engine/"):])
        return str(PROJ / p.lstrip("/")) if p != "/" else str(PROJ / "cover.html")

    def log_message(self, *a):
        pass


def main():
    (PROJ / "renders").mkdir(exist_ok=True)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/cover.html"
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(channel="chrome", args=["--disable-lcd-text", "--force-color-profile=srgb"])
            for mode, w, h, out_name in [
                ("wide", 1920, 1080, "cover_16x9.png"),
                ("4x3", 1440, 1080, "cover_4x3.png"),
                ("tall", 1080, 1440, "cover_3x4.png"),
            ]:
                pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
                pg.on("pageerror", lambda e: print("PAGEERROR:", e))
                pg.goto(f"{base}?mode={mode}")
                pg.wait_for_function("window.COVER_READY === true || window.COVER_ERROR", timeout=30000)
                err = pg.evaluate("window.COVER_ERROR || null")
                if err:
                    raise RuntimeError(f"Cover {mode} error: {err}")
                pg.screenshot(path=str(PROJ / "renders" / out_name), type="png")
                pg.close()
                print("done", PROJ / "renders" / out_name)
            b.close()
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()
