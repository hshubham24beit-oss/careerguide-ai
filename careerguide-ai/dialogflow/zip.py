"""Rebuild careerguide-agent.zip with forward-slash paths (Dialogflow-compatible)."""
import os
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "agent-src")
OUT = os.path.join(HERE, "careerguide-agent.zip")

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk(SRC):
        for name in files:
            full = os.path.join(root, name)
            arc = os.path.relpath(full, SRC).replace(os.sep, "/")
            z.write(full, arc)

with zipfile.ZipFile(OUT) as z:
    print(f"Wrote {OUT} ({len(z.namelist())} entries)")
