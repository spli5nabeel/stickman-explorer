import asyncio
import os
import edge_tts

DEFAULT_VOICE = "en-US-AndrewNeural"


async def _synthesize(text: str, output_path: str, voice: str):
    communicate = edge_tts.Communicate(text, voice)
    await communicate.save(output_path)


def synthesize_scene(text: str, output_path: str, voice: str = DEFAULT_VOICE):
    asyncio.run(_synthesize(text, output_path, voice))


def synthesize_all_scenes(scenes: list, audio_dir: str, voice: str = DEFAULT_VOICE) -> list:
    os.makedirs(audio_dir, exist_ok=True)
    audio_files = []
    for i, scene in enumerate(scenes):
        narration = scene.get("narration", "")
        if not narration:
            audio_files.append(None)
            continue
        out = os.path.join(audio_dir, f"scene_{i:02d}.mp3")
        synthesize_scene(narration, out, voice)
        audio_files.append(out)
    return audio_files
