"""Cross-platform 9:16 vertical renderer for ep04-false-positive-9x16."""
import base64
from concurrent.futures import ThreadPoolExecutor
import hashlib
import http.server
import io
from pathlib import Path
import random
import shutil
import subprocess
import sys
import tempfile
import threading

PROJECT = Path(__file__).resolve().parent
ROOT = PROJECT.parent.parent
OUT = PROJECT / "renders"
REVIEW = PROJECT / "review"
BGM = ROOT / "SVID_20261220_213921_1.mp3"

LOCAL_ENGINE = ROOT / ".venv/vibe-knowledge-film/engine"
GLOBAL_ENGINE = Path.home() / ".gemini/config/skills/vibe-knowledge-film/engine"
ENGINE = LOCAL_ENGINE if LOCAL_ENGINE.exists() else GLOBAL_ENGINE

FFMPEG = str(ROOT / ".venv/Scripts/ffmpeg.exe") if sys.platform == "win32" else (shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg")
FF = [FFMPEG, "-hide_banner", "-v", "error", "-y"]
W, H = 1080, 1920
FPS = 30


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = path.split("?", 1)[0].split("#", 1)[0]
        if p.startswith("/engine/"):
            return str(ENGINE / p[len("/engine/"):])
        return str(PROJECT / p.lstrip("/")) if p != "/" else str(PROJECT / "index.html")

    def do_GET(self):
        if self.path.startswith("/favicon"):
            self.send_response(204)
            self.end_headers()
            return
        super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass


def with_page(fn, width=W, height=H):
    from playwright.sync_api import sync_playwright
    http.server.ThreadingHTTPServer.request_queue_size = 64
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{srv.server_address[1]}/"
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(
                channel="chrome",
                args=[
                    "--disable-lcd-text",
                    "--run-all-compositor-stages-before-draw",
                    "--force-color-profile=srgb",
                ],
            )
            pg = b.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
            pg.on("console", lambda m: m.type in ("error", "warning") and print("[page]", m.text))
            pg.on("pageerror", lambda e: print("[pageerror]", e))
            pg.goto(url)
            pg.wait_for_function("window.READY === true", timeout=180000)
            try:
                return fn(pg)
            finally:
                b.close()
    finally:
        srv.shutdown()


def snap(pg, t):
    pg.evaluate(f"seek({t})")
    return pg.screenshot(type="png")


def cmd_det():
    def go(pg):
        end = pg.evaluate("END")
        ts = [0.8, 8.0, 20.3, 27.6, 33.2, 42.2, min(51.0, end - 0.5)]
        h1 = {t: hashlib.sha256(snap(pg, t)).hexdigest() for t in ts}
        order = ts[:]
        random.Random(42).shuffle(order)
        h2 = {t: hashlib.sha256(snap(pg, t)).hexdigest() for t in order}
        bad = [t for t in ts if h1[t] != h2[t]]
        if bad:
            print("NOT deterministic at", bad)
            sys.exit(1)
        print("deterministic")
    with_page(go)


def cmd_stills(ts):
    REVIEW.mkdir(exist_ok=True)
    def go(pg):
        for t in ts:
            (REVIEW / f"s_{t:07.2f}.png").write_bytes(snap(pg, t))
        print("stills:", len(ts))
    with_page(go)


def cmd_sheet():
    from PIL import Image, ImageDraw, ImageFont
    REVIEW.mkdir(exist_ok=True)
    def go(pg):
        ts = [2.6, 8.0, 12.8, 16.8, 20.3, 23.5, 27.6, 33.2, 36.8, 42.2, 46.2, 51.0]
        cols, rows = 4, 3
        tw, th = 360, 640
        out = Image.new("RGB", (cols * tw, rows * th), (10, 12, 18))
        d = ImageDraw.Draw(out)
        try:
            font = ImageFont.truetype(str(ENGINE / "fonts/JetBrainsMono.ttf"), 20)
        except Exception:
            font = ImageFont.load_default()
        for i, t in enumerate(ts):
            im = Image.open(io.BytesIO(snap(pg, t))).convert("RGB").resize((tw, th), Image.LANCZOS)
            x, y = (i % cols) * tw, (i // cols) * th
            out.paste(im, (x, y))
            d.rectangle([x, y + th - 28, x + 82, y + th], fill=(0, 0, 0))
            d.text((x + 6, y + th - 25), f"{t:.2f}", font=font, fill=(255, 230, 0))
        out.save(REVIEW / "sheet.jpg", quality=92)
        print("sheet:", REVIEW / "sheet.jpg", len(ts))
    with_page(go)


def cmd_covers():
    OUT.mkdir(exist_ok=True)
    def go(pg):
        pg.evaluate("""() => {
            const cv = document.createElement('canvas');
            cv.id = 'cover';
            cv.style.cssText = 'width:100vw;height:100vh;max-height:none;max-width:none';
            document.body.replaceChildren(cv);
        }""")
        for label, cw, ch in [("3x4", 1080, 1440), ("4x3", 1440, 1080), ("9x16", 1080, 1920)]:
            pg.set_viewport_size({"width": cw, "height": ch})
            pg.evaluate("([w,h]) => paintCover(document.querySelector('#cover'), w, h)", [cw, ch])
            pg.evaluate("document.fonts.ready")
            out = OUT / f"cover_{label}.png"
            pg.screenshot(path=str(out))
            print("done", out)
    with_page(go)


def render_chunk(part):
    path, start, end = part
    def go(pg):
        args = FF + [
            "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
            "-c:v", "libx264", "-threads", "2", "-crf", "17", "-preset", "veryfast",
            "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-vf", "scale=out_color_matrix=bt709",
            str(path),
        ]
        with subprocess.Popen(args, stdin=subprocess.PIPE) as proc:
            for i in range(start, end):
                jpeg = pg.evaluate(
                    """i => {
                        seek(i / FPS);
                        return document.getElementById('stage').toDataURL('image/jpeg', 0.96).split(',')[1];
                    }""",
                    i,
                )
                proc.stdin.write(base64.b64decode(jpeg))
                if (i - start) % 120 == 0:
                    print(path.name, i - start, "/", end - start, flush=True)
            proc.stdin.close()
            if proc.wait() != 0:
                raise RuntimeError(path)
    with_page(go)


def cmd_final():
    OUT.mkdir(exist_ok=True)
    total = with_page(lambda pg: pg.evaluate("Math.round(END * FPS)"))
    with tempfile.TemporaryDirectory(dir=OUT) as tmp:
        folder = Path(tmp)
        cuts = [round(total * i / 4) for i in range(5)]
        parts = [(folder / f"part{i}.mp4", a, b) for i, (a, b) in enumerate(zip(cuts, cuts[1:]))]
        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(render_chunk, parts))
        playlist = folder / "parts.txt"
        playlist.write_text("".join(f"file '{p.name}'\n" for p, _, _ in parts), encoding="ascii")
        # 保留无声画轨（方便手机端挂抖音官方音乐库《We Never》原声）
        raw_out = OUT / "raw.mp4"
        subprocess.run(
            FF + ["-f", "concat", "-i", str(playlist), "-c:v", "copy", "-movflags", "+faststart", str(raw_out)],
            check=True,
        )
        # 混入内置《We Never (Remix)》生成完整版 final.mp4（零合成音效）
        final_out = OUT / "final.mp4"
        dur = total / FPS
        subprocess.run(
            FF + [
                "-i", str(raw_out), "-i", str(BGM),
                "-map", "0:v", "-map", "1:a", "-t", f"{dur:.3f}",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "224k",
                "-af", "volume=-0.5dB,afade=t=out:st=51.85:d=1.65",
                "-movflags", "+faststart", str(final_out),
            ],
            check=True,
        )
        print("done", raw_out, final_out, f"{dur:.2f}s")


if __name__ == "__main__":
    a = sys.argv[1:]
    if "--det" in a:
        cmd_det()
    elif "--sheet" in a:
        cmd_sheet()
    elif "--covers" in a:
        cmd_covers()
    elif "--stills" in a:
        idx = a.index("--stills")
        cmd_stills([float(x) for x in a[idx + 1:]])
    elif "--final" in a:
        cmd_final()
    else:
        print("usage: render_vertical.py [--det | --sheet | --covers | --stills t1 t2... | --final]")
