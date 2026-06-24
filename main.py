import os
import uuid
import asyncio
import json
from pathlib import Path
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import threading

from pipeline.script_gen import generate_script
from pipeline.tts import synthesize_all_scenes
from pipeline.renderer import render_with_remotion
from pipeline.encoder import add_audio_to_video

BASE_DIR = Path(__file__).parent
OUTPUT_DIR = BASE_DIR / "output"
OUTPUT_DIR.mkdir(exist_ok=True)

app = FastAPI()
app.mount("/output", StaticFiles(directory=str(OUTPUT_DIR)), name="output")
app.mount("/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")


@app.get("/")
async def index():
    return FileResponse(str(BASE_DIR / "static" / "index.html"))


@app.websocket("/ws/generate")
async def generate_ws(websocket: WebSocket):
    await websocket.accept()
    try:
        data = await websocket.receive_text()
        payload = json.loads(data)
        topic = (payload.get("topic") or "").strip()
        voice = (payload.get("voice") or "en-US-AndrewNeural").strip()

        if not topic:
            await websocket.send_json({"type": "error", "message": "Topic cannot be empty."})
            return

        job_id = str(uuid.uuid4())[:8]
        audio_dir = OUTPUT_DIR / f"audio_{job_id}"
        silent_path = OUTPUT_DIR / f"{job_id}_silent.mp4"
        video_path = OUTPUT_DIR / f"{job_id}.mp4"
        audio_dir.mkdir(parents=True, exist_ok=True)

        loop = asyncio.get_event_loop()

        def send(msg: dict):
            asyncio.run_coroutine_threadsafe(websocket.send_json(msg), loop)

        def run_pipeline():
            try:
                send({"type": "progress", "step": "script", "message": "Generating script with Claude..."})
                script = generate_script(topic)
                send({"type": "script", "data": script})

                scenes = script.get("scenes", [])
                durations = [s.get("duration_seconds", 4) for s in scenes]

                send({"type": "progress", "step": "tts", "message": f"Synthesizing narration ({voice.split('-')[2].replace('Neural','')})..."})
                audio_files = synthesize_all_scenes(scenes, str(audio_dir), voice)

                send({"type": "progress", "step": "render", "message": "Rendering with Remotion..."})
                render_with_remotion(script, str(silent_path))

                send({"type": "progress", "step": "encode", "message": "Mixing audio..."})
                add_audio_to_video(str(silent_path), audio_files, durations, str(video_path))

                # clean up silent video
                silent_path.unlink(missing_ok=True)

                send({"type": "done", "video_url": f"/output/{job_id}.mp4"})

            except Exception as e:
                send({"type": "error", "message": str(e)})

        thread = threading.Thread(target=run_pipeline, daemon=True)
        thread.start()

        while thread.is_alive():
            await asyncio.sleep(0.5)

        thread.join()

    except WebSocketDisconnect:
        pass


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=False)
