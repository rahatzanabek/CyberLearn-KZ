"""Rebuild the local MP4 files with Python 3, Cairo, DejaVu Sans and FFmpeg.

Compile first in the project root (Linux):
c++ -std=c++17 -O2 tools/film.cpp $(pkg-config --cflags --libs cairo) -o /tmp/film
python3 tools/films.py /tmp/film
"""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

root = Path(__file__).resolve().parents[1]
scripts = json.loads((root/'videos.js').read_text(encoding="utf8").split("const videos = ",1)[1])
(root/"media").mkdir(exist_ok=True)

def render(pair):
    index, lang = pair
    script = "\n".join(s.split("|")[lang] for s in scripts[index])+"\n"
    dest = root / "media" / f"{index+1}-{('ru','kk','en')[lang]}.mp4"
    with subprocess.Popen([sys.argv[1],str(index+1),str(lang)],stdin=subprocess.PIPE, stdout=subprocess.PIPE) as frames:
        frames.stdin.write(script.encode("utf8"))
        frames.stdin.close()
        subprocess.run(["ffmpeg","-loglevel","error","-y","-f","rawvideo","-pix_fmt","bgra","-s","1000x562","-r","16","-i","-",
                        "-c:v","libx264","-pix_fmt","yuv420p","-threads","2","-crf","21","-preset","fast","-g","112","-movflags","+faststart",str(dest)],
                       stdin=frames.stdout,check=True)
        if frames.wait():
            raise RuntimeError(dest)
    print(dest.name, dest.stat().st_size, flush=True)

with ThreadPoolExecutor(max_workers=3) as executor:
    list(executor.map(render, [(i, j) for i in range(len(scripts)) for j in range(3)]))
