"""Render the Banach–Tarski short with the series' local music track."""
import base64
from concurrent.futures import ThreadPoolExecutor
import http.server
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

PROJECT = Path(__file__).resolve().parent
ROOT = PROJECT.parent.parent
OUT = PROJECT / "renders"
BGM = ROOT / ".agents/skills/vibe-knowledge/assets/music/vibe-bgm.m4a"
ENGINE = ROOT / ".venv/vibe-knowledge-film/engine"
sys.path.insert(0, str(ENGINE))
if sys.platform == "win32":
    import render_win as renderer
else:
    import render as renderer

FFMPEG = str(ROOT / ".venv/Scripts/ffmpeg.exe") if sys.platform == "win32" else shutil.which("ffmpeg")
FF = [FFMPEG, "-hide_banner", "-v", "error", "-y"]
FPS = 30
TOTAL = 1852


def render_chunk(part):
    path, start, end = part

    def draw(page):
        assert page.evaluate("Math.round(END * FPS)") == TOTAL
        args = FF + ["-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                     "-c:v", "libx264", "-threads", "2", "-crf", "17", "-preset", "veryfast",
                     "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-vf", "scale=out_color_matrix=bt709", str(path)]
        with subprocess.Popen(args, stdin=subprocess.PIPE) as process:
            for i in range(start, end):
                jpeg = page.evaluate("""i => {
                    seek(i / FPS);
                    return document.getElementById('stage').toDataURL('image/jpeg', .97).split(',')[1];
                }""", i)
                process.stdin.write(base64.b64decode(jpeg))
                if (i-start) % 120 == 0:
                    print(path.name, i-start, "/", end-start, flush=True)
            process.stdin.close()
            if process.wait() != 0:
                raise RuntimeError(path)

    renderer.with_page(PROJECT, draw)


def main():
    OUT.mkdir(exist_ok=True)
    # Chrome requests the script bundle and the local fonts concurrently.
    # Allow the local render servers to queue the whole burst at startup.
    http.server.ThreadingHTTPServer.request_queue_size = 64
    with tempfile.TemporaryDirectory(dir=OUT) as tmp:
        folder = Path(tmp)
        prefix = []
        start = 0
        if "--reuse-intro" in sys.argv:
            # The previous cut starts a closed GOP at 49 s. Keep earlier frames intact.
            source = PROJECT.with_name("ep02-banach-tarski-v3") / "renders" / "final.mp4"
            start = 49 * FPS
            prefix = [folder / "intro.mp4"]
            subprocess.run(FF + ["-i", str(source), "-map", "0:v:0", "-frames:v", str(start),
                                 "-c:v", "copy", str(prefix[0])], check=True)
        cuts = [start + (TOTAL - start) * i // 4 for i in range(5)]
        parts = [(folder / f"part{i}.mp4", a, b) for i, (a, b) in enumerate(zip(cuts, cuts[1:]))]
        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(render_chunk, parts))
        playlist = folder / "parts.txt"
        clips = prefix + [p for p, _, _ in parts]
        playlist.write_text("".join(f"file '{p.name}'\n" for p in clips), encoding="ascii")
        subprocess.run(FF + ["-f", "concat", "-i", str(playlist), "-i", str(BGM),
                             "-map", "0:v", "-map", "1:a", "-t", str(TOTAL/FPS),
                             "-c:v", "copy", "-c:a", "aac", "-b:a", "224k",
                             "-af", "volume=-1.5dB,afade=t=out:st=57.78:d=3.86:curve=hsin",
                             "-movflags", "+faststart", str(folder / "final.mp4")], check=True)
        (folder / "final.mp4").replace(OUT / "final.mp4")


if __name__ == "__main__":
    main()
