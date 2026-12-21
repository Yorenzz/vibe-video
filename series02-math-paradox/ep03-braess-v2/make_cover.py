"""Export three Douyin cover sizes (3:4, 4:3, 16:9) using the film's Canvas artwork."""
from pathlib import Path
import sys

PROJECT = Path(__file__).resolve().parent
ROOT = PROJECT.parent.parent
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


def export(page):
    page.evaluate("""() => {
        const cv = document.createElement('canvas');
        cv.id = 'cover';
        cv.style.cssText = 'width:100vw;height:100vh;max-height:none;max-width:none';
        document.body.replaceChildren(cv);
    }""")
    for label, w, h in [("3x4", 1080, 1440), ("4x3", 1440, 1080), ("16x9", 1920, 1080)]:
        page.set_viewport_size({"width": w, "height": h})
        page.evaluate("([w,h]) => paintCover(document.querySelector('#cover'), w, h)", [w, h])
        page.evaluate("document.fonts.ready")
        out = PROJECT / "renders" / f"cover_{label}.png"
        page.screenshot(path=str(out))
        print("done", out)


if __name__ == "__main__":
    (PROJECT / "renders").mkdir(exist_ok=True)
    renderer.with_page(PROJECT, export)
