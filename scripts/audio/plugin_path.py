# Locate the cartoon-2d-short plugin's audio engine (templates/audio_generic + templates/audio).
import glob, os, sys
def add():
    env = os.environ.get("CARTOON_2D_SHORT")
    roots = [env] if env else glob.glob("/root/.claude/plugins/**/cartoon-2d-short", recursive=True)
    for r in roots:
        g = os.path.join(r, "templates", "audio_generic")
        if os.path.isdir(g):
            sys.path[:0] = [g, os.path.join(r, "templates", "audio")]; return r
    sys.exit("cartoon-2d-short plugin not found: set CARTOON_2D_SHORT=<plugin root>")
