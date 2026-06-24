"""Run this before main.py to verify all dependencies are ready."""
import subprocess
import sys


def check(label, fn):
    try:
        fn()
        print(f"  [OK] {label}")
        return True
    except Exception as e:
        print(f"  [FAIL] {label}: {e}")
        return False


print("\nChecking dependencies...\n")
ok = True

ok &= check("Python 3.10+", lambda: (
    None if sys.version_info >= (3, 10)
    else (_ for _ in ()).throw(RuntimeError(f"Python {sys.version} — need 3.10+"))
))

ok &= check("Pillow", lambda: __import__("PIL"))
ok &= check("FastAPI", lambda: __import__("fastapi"))
ok &= check("Uvicorn", lambda: __import__("uvicorn"))
ok &= check("edge-tts", lambda: __import__("edge_tts"))

def check_ffmpeg():
    r = subprocess.run(["ffmpeg", "-version"], capture_output=True, shell=True)
    if r.returncode != 0:
        raise RuntimeError("ffmpeg not found in PATH")

ok &= check("FFmpeg", check_ffmpeg)

def check_claude():
    r = subprocess.run(["claude", "--version"], capture_output=True, text=True, shell=True)
    if r.returncode != 0:
        raise RuntimeError("claude CLI not found")

ok &= check("Claude CLI", check_claude)

print()
if ok:
    print("All checks passed. Run: python main.py\n")
else:
    print("Fix the above issues then run: python main.py\n")
