import json
import os
import subprocess
from pathlib import Path

REMOTION_DIR = Path(__file__).parent.parent / "remotion"
FPS = 30


def render_with_remotion(script: dict, output_path: str, progress_cb=None) -> str:
    """Render a silent MP4 using Remotion. Audio is added separately by encoder.py."""
    props = {"script": script}
    props_path = Path(output_path).with_suffix(".props.json")
    props_path.write_text(json.dumps(props, ensure_ascii=False))

    if progress_cb:
        progress_cb("render", 0.0)

    cmd = (
        f'npx --yes remotion render src/index.ts StickMan '
        f'"{Path(output_path).resolve()}" '
        f'--props "{props_path.resolve()}" '
        f'--codec h264 '
        f'--image-format jpeg '
        f'--jpeg-quality 92 '
        f'--concurrency 4 '
        f'--muted'
    )

    result = subprocess.run(
        cmd,
        cwd=str(REMOTION_DIR),
        capture_output=True,
        text=True,
        timeout=600,
        shell=True,
    )

    props_path.unlink(missing_ok=True)

    if result.returncode != 0:
        raise RuntimeError(
            f"Remotion render failed (exit {result.returncode}):\n"
            f"{result.stderr}\n{result.stdout}"
        )

    if progress_cb:
        progress_cb("render", 1.0)

    return output_path
