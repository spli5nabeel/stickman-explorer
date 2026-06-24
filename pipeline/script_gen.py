import subprocess
import json
import re

PROMPT_TEMPLATE = """OUTPUT ONLY A SINGLE JSON OBJECT. NO EXPLANATION. NO MARKDOWN. NO EXTRA TEXT.

Task: produce a stick man animation script for a YouTube Short about: "{topic}"

Requirements:
- 5 to 8 scenes, each 4-8 seconds
- Each scene has ONE clear idea
- narration: short, punchy, max 15 words
- stick_man_action must be one of: idle, talk, point_right, point_left, think, celebrate, write, walk
- title: 2-4 words

JSON schema (output this exact structure):
{{
  "topic": "string",
  "scenes": [
    {{
      "title": "string",
      "narration": "string",
      "stick_man_action": "string",
      "duration_seconds": 5,
      "visuals": [
        {{"type": "text_label", "text": "...", "x": 540, "y": 900}}
      ]
    }}
  ]
}}

Visual types allowed:
- {{"type":"text_label","text":"...","x":540,"y":900}}
- {{"type":"array","values":[1,3,5,7,9],"highlight":2,"y":950}}
- {{"type":"arrow","x1":300,"y1":960,"x2":780,"y2":960}}
- {{"type":"box","text":"Server","x":390,"y":880,"w":300,"h":100}}
- {{"type":"code","lines":["if mid == target:","  return mid"],"x":80,"y":900}}

Keep visual y values between 200 and 800. Multi-line code blocks need room — place them at y=300–500. Never exceed y=800.

RESPOND WITH ONLY THE JSON OBJECT STARTING WITH {{ AND ENDING WITH }}. NOTHING ELSE.
"""


def generate_script(topic: str) -> dict:
    full_prompt = PROMPT_TEMPLATE.format(topic=topic)

    # Pass prompt via stdin to avoid shell mangling of special characters on Windows
    result = subprocess.run(
        "claude --print",
        input=full_prompt,
        capture_output=True,
        text=True,
        timeout=120,
        shell=True
    )

    if result.returncode != 0:
        raise RuntimeError(
            f"Claude CLI failed (exit {result.returncode}):\n"
            f"stdout: {result.stdout!r}\nstderr: {result.stderr!r}"
        )

    # stdout can be None on some Windows subprocess configurations; try stderr as fallback
    raw = (result.stdout or result.stderr or "").strip()

    if not raw:
        raise ValueError(
            f"Claude returned empty output.\n"
            f"stdout: {result.stdout!r}\nstderr: {result.stderr!r}"
        )

    # strip markdown fences if claude wraps the JSON anyway
    raw = re.sub(r"^```(?:json)?\s*", "", raw, flags=re.MULTILINE)
    raw = re.sub(r"```\s*$", "", raw, flags=re.MULTILINE)
    raw = raw.strip()

    # extract first JSON object
    match = re.search(r"\{.*\}", raw, re.DOTALL)
    if not match:
        raise ValueError(f"No JSON found in Claude response:\n{raw[:500]}")

    script = json.loads(match.group())
    return script
