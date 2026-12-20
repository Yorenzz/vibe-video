# -*- coding: utf-8 -*-
"""渲染《加百列号角》3 套不同画风正片级样帧（1920x1080 PNG）。"""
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
        return str(PROJ / p.lstrip("/")) if p != "/" else str(PROJ / "styles.html")

    def log_message(self, *a):
        pass


def main():
    (PROJ / "renders").mkdir(exist_ok=True)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/styles.html"
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(
                channel="chrome",
                args=["--disable-lcd-text", "--force-color-profile=srgb"],
            )
            for idx, out_name in [
                ("1", "style1_obsidian_gold.png"),
                ("2", "style2_copperplate_1641.png"),
                ("3", "style3_swiss_lab.png"),
            ]:
                pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
                pg.on("pageerror", lambda e: print("PAGEERROR:", e))
                pg.goto(f"{base}?style={idx}")
                pg.wait_for_function("window.STYLE_READY === true || window.STYLE_ERROR", timeout=30000)
                err = pg.evaluate("window.STYLE_ERROR || null")
                if err:
                    raise RuntimeError(f"Style {idx} render error: {err}")
                pg.screenshot(path=str(PROJ / "renders" / out_name), type="png")
                pg.close()
                print("done", PROJ / "renders" / out_name)
            b.close()
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()
