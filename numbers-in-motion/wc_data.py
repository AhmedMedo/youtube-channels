#!/usr/bin/env python3
"""World Cup group chat: rounds from the national-team appearances table (Wikipedia, as of the 2026 World Cup)."""
import json, re, sys, pandas as pd
TABLE = "/tmp/wc_table.txt"
D = pd.read_csv("data/lcs/base3.csv")
names = set(D.name)
MAP = {"Turkey": "Türkiye", "Czech Republic": "Czechia", "Republic of Ireland": "Ireland", "United States": "United States"}
UK = {"England", "Scotland", "Wales", "Northern Ireland"}
SKIP = {"East Germany", "Curaçao"}   # no UN member today / not in the 193
rows = {}
for ln in open(TABLE):
    if not ln.startswith("|") or ln.startswith("| ---") or ln.startswith("| Team"): continue
    c = [x.strip() for x in ln.strip().strip("|").split("|")]
    if len(c) < 7: continue
    nm = re.sub(r"\s*\[[a-z]\]", "", c[0]).strip()
    app = int(c[1]); last = int(c[5]); best = c[6]
    if nm in SKIP: continue
    rows[nm] = (app, last, best)
tm = {}
for nm, (app, last, best) in rows.items():
    key = "United Kingdom" if nm in UK else MAP.get(nm, nm)
    assert key in names, nm
    if key in tm:   # UK: merge four teams
        a, l, b = tm[key]; tm[key] = (a + app, max(l, last), b if "Champions" in b else best if "Champions" in best else b)
    else: tm[key] = (app, last, best)
def cat(b):
    if "Champions" in b: return "champ"
    if "Runners-up" in b: return "final"
    if "Third" in b or "Fourth" in b: return "semi"
    if "Quarter" in b: return "qf"
    if "Round of" in b: return "r16"
    if "Group" in b: return "grp"
    raise Exception(b)
C = {k: cat(v[2]) for k, v in tm.items()}
alive = sorted(names)
SPEC = [
 dict(rule="Never played at a World Cup? Out.", card="NEVER PLAYED AT A", card2="WORLD CUP → OUT", src="National team appearances, as of the 2026 World Cup", ep="Only 79 of the 193 ever qualified", f=lambda k: k not in tm),
 dict(rule="Only ONE World Cup ever? One-hit wonders. Out.", card="ONLY ONE WORLD CUP", card2="EVER → OUT", src="National team appearances, as of the 2026 World Cup", ep="Seen once, never again", f=lambda k: tm[k][0] == 1),
 dict(rule="Never got past the group stage? Out.", card="NEVER PASSED THE", card2="GROUP STAGE → OUT", src="Best result per team, as of the 2026 World Cup", ep="Went home early, every time", f=lambda k: C[k] == "grp"),
 dict(rule="Best result is the last 16 or the last 32? Out.", card="BEST: LAST 16", card2="OR LAST 32 → OUT", src="Best result per team, as of the 2026 World Cup", ep="Knockouts, but never a quarter-final", f=lambda k: C[k] == "r16"),
 dict(rule="Never reached the semi-finals? Out.", card="NEVER REACHED", card2="A SEMI-FINAL → OUT", src="Best result per team, as of the 2026 World Cup", ep="Best result: quarter-finals", f=lambda k: C[k] == "qf"),
 dict(rule="Reached the semi-finals but never the final? Out.", card="NEVER REACHED", card2="A FINAL → OUT", src="Best result per team, as of the 2026 World Cup", ep="Third or fourth place at best", f=lambda k: C[k] == "semi"),
 dict(rule="Played a final but never won it? Out.", card="LOST EVERY FINAL", card2="NEVER WON → OUT", src="Best result per team, as of the 2026 World Cup", ep="Runners-up forever", f=lambda k: C[k] == "final"),
 dict(rule="Missed the 2026 World Cup? Out.", card="MISSED THE", card2="2026 WORLD CUP → OUT", src="Most recent qualification, as of the 2026 World Cup", ep="Eight champions. One stayed home.", f=lambda k: tm[k][1] != 2026),
 dict(rule="Only one title? Out.", card="ONLY ONE TITLE", card2="→ OUT", src="Champions list, as of the 2026 World Cup", ep="England won once, in 1966", f=lambda k: k == "United Kingdom"),
 dict(rule="No title since 1950? Out.", card="NO TITLE SINCE", card2="1950 → OUT", src="Champions list, as of the 2026 World Cup", ep="Uruguay: 1930 and 1950", f=lambda k: k == "Uruguay"),
 dict(rule="No title in the last 20 years? Out.", card="NO TITLE IN THE", card2="LAST 20 YEARS → OUT", src="Champions list, as of the 2026 World Cup", ep="Brazil: 2002 was the last", f=lambda k: k == "Brazil"),
 dict(rule="No title in the last ten years? Out.", card="NO TITLE IN THE", card2="LAST 10 YEARS → OUT", src="Champions list, as of the 2026 World Cup", ep="Germany: 2014 was the last", f=lambda k: k == "Germany"),
 dict(rule="Three left. Last title before 2020? Out.", card="LAST TITLE", card2="BEFORE 2020 → OUT", src="Champions list, as of the 2026 World Cup", ep="France: 2018", f=lambda k: k == "France"),
 dict(rule="FINAL. Who won the latest World Cup? That one stays.", card="FINAL: WON THE", card2="LATEST CUP? STAYS", src="2026 FIFA World Cup", ep="Spain won in 2026", f=lambda k: k != "Spain"),
]
out = []
for i, s in enumerate(SPEC):
    o = sorted(k for k in alive if s["f"](k))
    alive = [k for k in alive if k not in o]
    r = {k: v for k, v in s.items() if k != "f"}
    r.update(kind="wc", idx=i + 1, out=o, left=len(alive), alive=list(alive))
    out.append(r)
    print(i + 1, s["card"], s["card2"], "out", len(o), "left", len(alive), o if len(o) < 20 else o[:8])
json.dump(out, open("data/chat_wc/rounds.json", "w"), indent=1, ensure_ascii=False)
json.dump({k: dict(app=v[0], last=v[1], best=v[2]) for k, v in tm.items()}, open("data/chat_wc/teams.json", "w"), indent=1, ensure_ascii=False)
print("teams", len(tm), "winner", alive)
