"""Make everything the site needs from the original films. Originals are only read.
Needs FFmpeg on PATH.  Run from anywhere:
    python make.py web posters previews showreel hls      (any of these)

Originals:  ../private/video/originals
Web copies, adaptive streams and the showreel draft:  ../private/video  (never committed)
Posters and hover previews:  assets/films  (part of the site)
"""
import json
import subprocess
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parents[2]
VIDEO = SITE.parent / "private" / "video"
ORIGINALS, WEB, HLS = VIDEO / "originals", VIDEO / "web", VIDEO / "hls"
ASSETS = SITE / "assets" / "films"

# poster and preview times (seconds) were chosen by eye: no patients, no pupils, no names on screen
FILMS = {
    "upriser": {"file": "THE UPRISER _2.avi", "poster": 253, "preview": 251},
    "st-charles": {"file": "ST.CHARLES LWANGA.wmv", "poster": 139, "preview": 82},
    "jaramogi": {"file": "JARAMOGI OGINGA ODINGA REFERRAL HOSPITAL1.wmv", "poster": 183, "preview": 182},
    "countdown": {"file": "New Year Countdown.mp4", "poster": 30, "preview": 29},
}
REEL = [("upriser", 25, 5), ("upriser", 251, 6), ("st-charles", 82, 5), ("st-charles", 138, 5),
        ("jaramogi", 182, 5), ("jaramogi", 224, 5), ("countdown", 29, 5), ("countdown", 62, 6)]


def ff(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], check=True)


def source(name):
    return ORIGINALS / FILMS[name]["file"]


def h264(rate, crf=23):
    return ["-c:v", "libx264", "-preset", "medium", "-crf", crf, "-maxrate", f"{rate}k",
            "-bufsize", f"{rate * 2}k", "-pix_fmt", "yuv420p"]


# aresample: some WMV sound has uneven timestamps, which upsets streaming
AAC = ["-af", "aresample=async=1000", "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-ar", "48000"]


def web():
    WEB.mkdir(parents=True, exist_ok=True)
    for name in FILMS:
        ff("-i", source(name), "-map", "0:v:0", "-map", "0:a:0?", "-vf", "scale=-2:'min(720,ih)'",
           *h264(2200), *AAC, "-movflags", "+faststart", WEB / f"{name}.mp4")
        print("web", name, flush=True)


def posters():
    ASSETS.mkdir(parents=True, exist_ok=True)
    for name, film in FILMS.items():
        ff("-ss", film["poster"], "-i", source(name), "-frames:v", 1, "-vf", "scale=1280:-2",
           "-q:v", 4, ASSETS / f"{name}.jpg")


def previews():
    """Six silent seconds for the programme cards."""
    for name, film in FILMS.items():
        ff("-ss", film["preview"], "-t", 6, "-i", source(name), "-an", "-vf", "scale=480:-2,fps=24",
           *h264(500, 28), "-movflags", "+faststart", ASSETS / f"{name}-preview.mp4")


def showreel():
    args, graph, joins = [], [], ""
    for i, (name, start, seconds) in enumerate(REEL):
        args += ["-ss", start, "-t", seconds, "-i", source(name)]
        out = seconds - .4
        graph.append(f"[{i}:v]scale=1280:720,setsar=1,fps=30,format=yuv420p,setpts=PTS-STARTPTS,"
                     f"fade=t=in:d=0.4,fade=t=out:st={out}:d=0.4[v{i}]")
        graph.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,asetpts=PTS-STARTPTS,"
                     f"apad,atrim=0:{seconds},afade=t=in:d=0.4,afade=t=out:st={out}:d=0.4[a{i}]")
        joins += f"[v{i}][a{i}]"
    graph.append(f"{joins}concat=n={len(REEL)}:v=1:a=1[v][a]")
    graph.append("[a]loudnorm=I=-16:TP=-1.5[loud]")
    ff(*args, "-filter_complex", ";".join(graph), "-map", "[v]", "-map", "[loud]",
       *h264(3500, 21), *AAC[2:], "-movflags", "+faststart", VIDEO / "showreel-draft.mp4")


def hls():
    """Adaptive streams for the two long films: 360p for slow phones, 720p otherwise."""
    for name in ("st-charles", "jaramogi"):
        out = HLS / name
        for folder in ("0", "1"):
            (out / folder).mkdir(parents=True, exist_ok=True)
        ff("-i", source(name), "-filter_complex", "[0:v]split[a][b];[a]scale=-2:360[low];[b]scale=-2:720[high]",
           "-map", "[low]", "-map", "0:a:0", "-map", "[high]", "-map", "0:a:0",
           "-c:v", "libx264", "-preset", "medium", "-crf", 23, "-pix_fmt", "yuv420p",
           "-maxrate:v:0", "700k", "-bufsize:v:0", "1400k", "-maxrate:v:1", "2200k", "-bufsize:v:1", "4400k",
           "-force_key_frames", "expr:gte(t,n_forced*6)", "-sc_threshold", 0, *AAC,
           "-f", "hls", "-hls_time", 6, "-hls_playlist_type", "vod", "-master_pl_name", "master.m3u8",
           "-var_stream_map", "v:0,a:0 v:1,a:1", "-hls_segment_filename", out / "%v" / "part%03d.ts",
           out / "%v" / "index.m3u8")
        print("hls", name, flush=True)


if __name__ == "__main__":
    for step in sys.argv[1:]:
        {"web": web, "posters": posters, "previews": previews, "showreel": showreel, "hls": hls}[step]()
        print("done", step, flush=True)
