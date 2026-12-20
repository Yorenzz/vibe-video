"""Provision the Windows x64 renderer in the project's virtual environment."""
import os
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
VENV = ROOT / ".venv"
BIN = VENV / "Scripts"
PYTHON = BIN / "python.exe"
REPO = VENV / "vibe-knowledge-film"
ENGINE = REPO / "engine"
REV = "f3e65d397fb7b2d43af7cf809f9befb1b4148f10"


def run(*args):
    subprocess.run(args, check=True, cwd=ROOT)


def setup():
    if not PYTHON.exists():
        run(sys.executable, "-m", "venv", VENV)
    if not REPO.exists():
        run("git", "init", REPO)
    if not (ENGINE / "render.py").exists():
        run("git", "-C", REPO, "fetch", "--depth=1",
            "https://github.com/HeyChengC/vibe-knowledge-film.git", REV)
        run("git", "-C", REPO, "checkout", "--detach", REV)
    if subprocess.check_output(["git", "-C", REPO, "rev-parse", "HEAD"]).decode().strip() != REV:
        sys.exit("Unexpected engine revision. Check .venv/vibe-knowledge-film.")
    uv = shutil.which("uv") or Path(os.environ["APPDATA"]) / "Python/Python310/Scripts/uv.exe"
    pip = [uv, "pip", "install", "--python", PYTHON] if Path(uv).exists() else [
        PYTHON, "-m", "pip", "install"]
    run(*pip, "-i", "https://pypi.org/simple", "-r", REPO / "requirements.txt",
        "-c", ROOT / "constraints-windows.txt", "imageio-ffmpeg==0.6.0")
    run(PYTHON, "-X", "utf8", ENGINE / "get_fonts.py")
    run(PYTHON, "-X", "utf8", ENGINE / "get_fonts.py", "--check")

    # Keep the upstream renderer intact. Software Canvas stabilizes random seeks.
    source = (ENGINE / "render.py").read_text(encoding="utf8")
    marker = 'channel="chrome", args=['
    if source.count(marker) != 1:
        sys.exit("Unexpected Chromium launch options")
    (ENGINE / "render_win.py").write_text(
        source.replace(marker, marker + '"--disable-accelerated-2d-canvas", '),
        encoding="utf8")
    install_media()


def install_media():
    media = VENV / "media"
    run("npm.cmd", "install", "--prefix", media, "--ignore-scripts", "--no-audit",
        "--no-fund", "@ffprobe-installer/win32-x64@5.1.0")
    probe = media / "node_modules/@ffprobe-installer/win32-x64/ffprobe.exe"
    encoder, = (VENV / "Lib/site-packages/imageio_ffmpeg/binaries").glob("ffmpeg*.exe")
    shutil.copyfile(encoder, BIN / "ffmpeg.exe")
    shutil.copyfile(probe, BIN / "ffprobe.exe")


if __name__ == "__main__":
    setup()
