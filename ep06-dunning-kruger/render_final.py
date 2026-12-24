"""Render ep06-dunning-kruger with the pure local We Never (Remix) track."""
import base64
from concurrent.futures import ThreadPoolExecutor
import http.server
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

PROJECT = Path(__file__).resolve().parent
ROOT = PROJECT.parent
OUT = PROJECT / "renders"
BGM = ROOT / ".agents/skills/vibe-knowledge/assets/music/vibe-bgm.m4a"
LOCAL_ENGINE = ROOT / ".venv/vibe-knowledge-film/engine"
GLOBAL_ENGINE = Path.home() / ".gemini/config/skills/vibe-knowledge-film/engine"
sys.path.insert(0, str(LOCAL_ENGINE if LOCAL_ENGINE.exists() else GLOBAL_ENGINE))
if sys.platform == "win32":
    import render_win as renderer
else:
    import render as renderer

FFMPEG = str(ROOT / ".venv/Scripts/ffmpeg.exe") if sys.platform == "win32" else (shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg")
FF = [FFMPEG, "-hide_banner", "-v", "error", "-y"]
FPS = 30
TOTAL = 2299


def render_chunk(part):
    path, start, end = part

    def draw(page):
        assert page.evaluate("Math.round(END * FPS)") == TOTAL
        args = FF + [
            "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
            "-c:v", "libx264", "-threads", "2", "-crf", "17", "-preset", "veryfast",
            "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-vf", "scale=out_color_matrix=bt709",
            str(path),
        ]
        with subprocess.Popen(args, stdin=subprocess.PIPE) as process:
            for i in range(start, end):
                jpeg = page.evaluate(
                    """i => {
                        seek(i / FPS);
                        return document.getElementById('stage').toDataURL('image/jpeg', .97).split(',')[1];
                    }""",
                    i,
                )
                process.stdin.write(base64.b64decode(jpeg))
                if (i - start) % 150 == 0:
                    print(path.name, i - start, "/", end - start, flush=True)
            process.stdin.close()
            if process.wait() != 0:
                raise RuntimeError(path)

    renderer.with_page(PROJECT, draw)


def main():
    OUT.mkdir(exist_ok=True)
    http.server.ThreadingHTTPServer.request_queue_size = 64
    with tempfile.TemporaryDirectory(dir=OUT) as tmp:
        folder = Path(tmp)
        cuts = [round(TOTAL * i / 4) for i in range(5)]
        parts = [(folder / f"part{i}.mp4", a, b) for i, (a, b) in enumerate(zip(cuts, cuts[1:]))]
        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(render_chunk, parts))
        playlist = folder / "parts.txt"
        playlist.write_text("".join(f"file '{p.name}'\n" for p, _, _ in parts), encoding="ascii")
        subprocess.run(
            FF + [
                "-f", "concat", "-i", str(playlist), "-i", str(BGM),
                "-map", "0:v", "-map", "1:a", "-t", str(TOTAL / FPS),
                "-c:v", "copy", "-c:a", "aac", "-b:a", "224k",
                "-af", "volume=-1.5dB,afade=t=out:st=75.25:d=1.35",
                "-movflags", "+faststart", str(folder / "final.mp4"),
            ],
            check=True,
        )
        (folder / "final.mp4").replace(OUT / "final.mp4")
        print("done", OUT / "final.mp4", f"{TOTAL / FPS:.2f}s")


if __name__ == "__main__":
    main()
