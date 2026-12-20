# -*- coding: utf-8 -*-
"""生成第二系列（数学与概率反常识）两套画风主题图（1920x1080 PNG）。"""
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
        return str(PROJ / p.lstrip("/")) if p != "/" else str(PROJ / "board.html")

    def log_message(self, *a):
        pass


def main():
    (PROJ / "renders").mkdir(exist_ok=True)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/board.html"
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(
                channel="chrome",
                args=["--disable-lcd-text", "--force-color-profile=srgb"],
            )
            for style, out_name in [
                ("A", "style_A_nocturne.png"),
                ("B", "style_B_blueprint.png"),
            ]:
                pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
                pg.on("console", lambda m: print("CONSOLE:", m.type, m.text))
                pg.on("pageerror", lambda e: print("PAGEERROR:", e))
                pg.goto(f"{base}?style={style}")
                pg.wait_for_function("window.BOARD_READY === true || window.BOARD_ERROR", timeout=30000)
                err = pg.evaluate("window.BOARD_ERROR || null")
                if err:
                    raise RuntimeError(f"Board render error: {err}")
                pg.screenshot(path=str(PROJ / "renders" / out_name), type="png")
                pg.close()
                print("done", PROJ / "renders" / out_name)
            b.close()
    finally:
        srv.shutdown()


if __name__ == "__main__":
    main()
