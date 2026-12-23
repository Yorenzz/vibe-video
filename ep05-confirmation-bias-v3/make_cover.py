"""Export three cover sizes using the film's Canvas artwork and local fonts."""
from pathlib import Path
import sys

PROJECT = Path(__file__).resolve().parent
LOCAL_ENGINE = PROJECT.parent / ".venv/vibe-knowledge-film/engine"
GLOBAL_ENGINE = Path.home() / ".gemini/config/skills/vibe-knowledge-film/engine"
sys.path.insert(0, str(LOCAL_ENGINE if LOCAL_ENGINE.exists() else GLOBAL_ENGINE))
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
        page.evaluate("([w,h]) => paintCover(document.querySelector('#cover'),w,h)", [w,h])
        page.evaluate("document.fonts.ready")
        page.screenshot(path=str(PROJECT / "renders" / f"cover_{label}.png"))


if __name__ == "__main__":
    (PROJECT / "renders").mkdir(exist_ok=True)
    renderer.with_page(PROJECT, export)
