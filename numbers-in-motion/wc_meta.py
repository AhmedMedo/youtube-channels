"""Build title options, description with chapters, and tags for the World Cup group-chat episode."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
os.chdir(HERE)
os.environ.setdefault("CHAT_CLIPS", "/tmp/w/clips")
from cv2wc import Chat2

R = json.load(open(os.path.join(HERE, "data/chat_wc/rounds.json")))
ch = Chat2()

def ts(x):
    x = int(x)
    return f"{x // 60:02d}:{x % 60:02d}"

def clean(rule):
    s = rule.replace("? Out.", "").replace(". Out.", "").replace(" Out.", "").strip().rstrip("?")
    return s if len(s) <= 62 else s[:59].rstrip() + "..."

chapters = [("00:00", "Intro + Rule 1: Never played at a World Cup")]
for (t0, r) in ch.cards:
    if t0 < 12:
        continue
    chapters.append((ts(t0), f"Rule {r['idx']}: {clean(r['rule'])}"))
chapters.append((ts(ch.t_win), "The last country standing"))

TITLES = [
    "Brazil, Germany, Argentina: 14 Rules, One Country Leaves the Chat ⚽",
    "84 World Cup Nations, 14 Rules, One Survivor: Who Leaves the Chat? ⚽",
    "Every World Cup Country in One Group Chat: 3 Giants Get Kicked Out ⚽",
]

DESC = """Every World Cup nation in one group chat. The admin applies 14 rules, one at a time, and removes teams until a single country is left.

84 teams have played at a World Cup, and they map to 79 of the 193 countries in this chat. The rest are removed before the first rule even lands. Then the admin gets stricter: never past the group stage, never a semi-final, never a final, lost every final, missed 2026, only one title, no title since 1950, no title in the last 20 years, no title in the last 10 years, no title since 2020. Brazil, Germany and Argentina all leave. Spain is the last one standing.

CHAPTERS
{chapters}

Which rule would have knocked out YOUR country? Tell us in the comments.

Data source: Wikipedia, National team appearances in the FIFA World Cup, as of the 2026 World Cup.
Narration is AI-generated. Flags, animation, script and editing are original work made for this channel.

#worldcup #football #groupchat #countryballs #data
"""

TAGS = ["world cup", "world cup 2026", "football", "soccer", "group chat", "countryballs",
        "last country standing", "world cup winners", "brazil", "germany", "argentina", "spain",
        "data visualization", "ranking", "football facts"]

if __name__ == "__main__":
    out = ["TITLE OPTIONS"] + [f"- {t}" for t in TITLES]
    out.append("")
    out.append(DESC.format(chapters="\n".join(f"{a} {b}" for a, b in chapters)))
    out.append("TAGS\n" + ", ".join(TAGS))
    txt = "\n".join(out)
    open(os.environ.get("WC_META_OUT", "wc_meta.txt"), "w").write(txt)
    print(txt[:1400])
    print("...\nt_win", round(ch.t_win, 1), "total", round(ch.total, 1))
