import os
import subprocess
import tempfile

FPS = 30
INTRO_SILENCE = 1.8   # seconds before first scene audio
OUTRO_SILENCE = 2.0   # seconds after last scene audio


def add_audio_to_video(
    silent_video: str,
    audio_files: list,
    scene_durations: list,
    output_path: str,
) -> str:
    """Merge audio track into the Remotion-rendered silent video."""
    audio_path = _build_audio_track(audio_files, scene_durations)

    if audio_path:
        cmd = [
            "ffmpeg", "-y",
            "-i", silent_video,
            "-i", audio_path,
            "-c:v", "copy",
            "-c:a", "aac",
            "-b:a", "128k",
            "-shortest",
            "-movflags", "+faststart",
            output_path,
        ]
    else:
        cmd = [
            "ffmpeg", "-y",
            "-i", silent_video,
            "-c:v", "copy",
            "-movflags", "+faststart",
            output_path,
        ]

    result = subprocess.run(cmd, capture_output=True, text=True, shell=True)
    if result.returncode != 0:
        raise RuntimeError(f"FFmpeg audio merge failed:\n{result.stderr}")

    if audio_path and os.path.exists(audio_path):
        os.unlink(audio_path)

    return output_path


def _build_audio_track(audio_files: list, scene_durations: list) -> str | None:
    valid = [(f, d) for f, d in zip(audio_files, scene_durations) if f and os.path.exists(f)]
    if not valid:
        return None

    tmp_dir = tempfile.mkdtemp()

    intro_sil = _make_silence(INTRO_SILENCE, os.path.join(tmp_dir, "intro.mp3"))
    outro_sil = _make_silence(OUTRO_SILENCE, os.path.join(tmp_dir, "outro.mp3"))

    parts = [intro_sil]
    for i, (audio_f, duration) in enumerate(valid):
        padded = _pad_audio(audio_f, duration, os.path.join(tmp_dir, f"scene_{i:02d}.mp3"))
        parts.append(padded)
    parts.append(outro_sil)

    concat_list = os.path.join(tmp_dir, "concat.txt")
    with open(concat_list, "w") as f:
        for p in parts:
            f.write(f"file '{p}'\n")

    out = os.path.join(tmp_dir, "full_audio.mp3")
    result = subprocess.run(
        ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat_list, "-c", "copy", out],
        capture_output=True, shell=True,
    )
    if result.returncode != 0:
        out2 = os.path.join(tmp_dir, "full_audio_simple.mp3")
        subprocess.run(
            ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat_list,
             "-acodec", "libmp3lame", out2],
            capture_output=True, shell=True,
        )
        return out2
    return out


def _make_silence(duration_s: float, out: str) -> str:
    subprocess.run(
        ["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono",
         "-t", str(duration_s), "-q:a", "9", "-acodec", "libmp3lame", out],
        capture_output=True, shell=True,
    )
    return out


def _pad_audio(audio_file: str, target_duration: float, out: str) -> str:
    result = subprocess.run(
        ["ffmpeg", "-y", "-i", audio_file,
         "-af", f"apad=whole_dur={target_duration}",
         "-t", str(target_duration), out],
        capture_output=True, shell=True,
    )
    return out if result.returncode == 0 else audio_file
