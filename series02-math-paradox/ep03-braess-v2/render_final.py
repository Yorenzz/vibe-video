"""Render Braess v2 (78.80s / 2364 frames) in 4 parallel workers and mux We Never BGM."""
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

ENGINE_CANDIDATES = [
    ROOT / ".venv/vibe-knowledge-film/engine",
    Path.home() / ".gemini/config/skills/vibe-knowledge-film/engine",
]
ENGINE = next((p for p in ENGINE_CANDIDATES if p.exists()), ENGINE_CANDIDATES[-1])
sys.path.insert(0, str(ENGINE))
if sys.platform == "win32":
    import render_win as renderer
else:
    import render as renderer


def find_ffmpeg():
    win_ff = ROOT / ".venv/Scripts/ffmpeg.exe"
    if win_ff.exists():
        return str(win_ff)
    which_ff = shutil.which("ffmpeg")
    if which_ff:
        return which_ff
    brew_ff = Path("/opt/homebrew/bin/ffmpeg")
    if brew_ff.exists():
        return str(brew_ff)
    return "ffmpeg"


FFMPEG = find_ffmpeg()
FF = [FFMPEG, "-hide_banner", "-v", "error", "-y"]
FPS = 30
TOTAL = 2364  # 78.80s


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
                jpeg = page.evaluate("""i => {
                    seek(i / FPS);
                    return document.getElementById('stage').toDataURL('image/jpeg', .97).split(',')[1];
                }""", i)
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
        cuts = [TOTAL * i // 4 for i in range(5)]
        parts = [(folder / f"part{i}.mp4", a, b) for i, (a, b) in enumerate(zip(cuts, cuts[1:]))]
        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(render_chunk, parts))
        playlist = folder / "parts.txt"
        playlist.write_text("".join(f"file '{p.name}'\n" for p, _, _ in parts), encoding="ascii")
        # Save clean silent raw.mp4
        raw_out = OUT / "raw.mp4"
        subprocess.run(
            FF + ["-f", "concat", "-i", str(playlist), "-c:v", "copy", "-movflags", "+faststart", str(raw_out)],
            check=True,
        )
        # Mux pure We Never (Remix) BGM (zero synthetic SFX)
        final_tmp = folder / "final.mp4"
        subprocess.run(
            FF + [
                "-i", str(raw_out), "-i", str(BGM),
                "-map", "0:v", "-map", "1:a", "-t", str(TOTAL / FPS),
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                "-af", "volume=-1.5dB,afade=t=out:st=76.4:d=2.4:curve=hsin",
                "-movflags", "+faststart", str(final_tmp),
            ],
            check=True,
        )
        final_tmp.replace(OUT / "final.mp4")
        print("done", OUT / "final.mp4", f"{TOTAL / FPS:.2f}s")


if __name__ == "__main__":
    main()
