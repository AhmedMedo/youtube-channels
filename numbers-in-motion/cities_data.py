"""Smaller Than a City? You're OUT -- cities group chat (Only 1 Survives, 22 Dec 2026): builds data/chat_cities/rounds.json.

Each round a capital city joins the chat. Every country with fewer people than that city is out.
From round 9 the biggest capitals team up (sum of their populations).

Data
- Cities: UN DESA, World Urbanization Prospects: The 2025 Revision, File 20 (WUP2025-F20-DEGURBA-Capital_Cities),
  population of capital cities in mid-2025, thousands. Cities as defined by the Degree of Urbanisation (contiguous
  1 km2 cells with 1,500+ people per km2 and 50,000+ people), the same rule in every country, so a "city" can spill over
  a border (Monaco's city counts the French streets around it). Values read from the UN workbook
  (population.un.org/wup/downloads, Cities tab) on 21 Dec 2026; Jakarta, Dhaka, Tokyo and New Delhi also match the
  copy of File 18 in github.com/vicmike/city-timeline (public/data/timeline.json).
- Countries: UN World Population Prospects 2024, medium variant, mid-2025 (Our World in Data co2-data repo,
  population column, year 2025) -> data/chat_cities/wpp2024_pop2025.csv.
"""
import csv, json

OUT = "data/chat_cities"
base = list(csv.DictReader(open("data/chat_rich/base.csv")))
name = {b["iso3"]: b["name"] for b in base}
cca2 = {b["iso3"]: b["cca2"] for b in base}
ALL = [b["iso3"] for b in base]
assert len(ALL) == 193
pop = {r["iso3"]: float(r["pop2025"]) for r in csv.DictReader(open(f"{OUT}/wpp2024_pop2025.csv"))}
assert set(pop) == set(ALL)

# capital cities, mid-2025, thousands (WUP 2025 File 20)
CAP = {
    "Monaco": ("MCO", 57.1), "Doha": ("QAT", 2193.7), "Riyadh": ("SAU", 6916.4), "London": ("GBR", 10416.4),
    "Moscow": ("RUS", 14524.8), "Cairo": ("EGY", 25566.1), "Tokyo": ("JPN", 33412.5), "Jakarta": ("IDN", 41913.9),
    "Dhaka": ("BGD", 36585.5), "New Delhi": ("IND", 30222.4), "Manila": ("PHL", 24735.3), "Seoul": ("KOR", 22490.5),
    "Bangkok": ("THA", 18180.3), "Mexico City": ("MEX", 17734.2), "Beijing": ("CHN", 17013.3),
    "Buenos Aires": ("ARG", 14017.7), "Luanda": ("AGO", 11370.1), "Kinshasa": ("COD", 10943.6), "Bogota": ("COL", 10624.3),
    "Lima": ("PER", 10580.2), "Paris": ("FRA", 9381.9), "Tehran": ("IRN", 9175.0), "Kuala Lumpur": ("MYS", 8443.7),
}
city = {k: v[1] * 1000 for k, v in CAP.items()}
top = sorted(city, key=lambda k: -city[k])
assert top[:5] == ["Jakarta", "Dhaka", "Tokyo", "New Delhi", "Cairo"], top[:5]
T5, T10, T20 = top[:5], top[:10], top[:20]

alive = list(ALL)
rounds = []


def rec(label, team, short):
    global alive
    th = sum(city[c] for c in team)
    out = [i for i in alive if pop[i] < th]
    before = len(alive)
    alive = [i for i in alive if i not in out]
    surv = sorted(alive, key=lambda i: pop[i])[:3]
    rounds.append(dict(rule=f"{short} Out.", label=label, team=team, bar=th, out=sorted(out, key=lambda i: pop[i]),
                       before=before, after=len(alive),
                       closest_out=[(i, pop[i], th - pop[i]) for i in sorted(out, key=lambda i: -pop[i])[:3]],
                       closest_in=[(i, pop[i], pop[i] - th) for i in surv]))


for c in ("Monaco", "Doha", "Riyadh", "London", "Moscow", "Cairo", "Tokyo", "Jakarta"):
    rec(c, [c], f"Smaller than {c}?")
rec("Top 5 capitals", T5, "Smaller than the top 5 capitals together?")
rec("Top 10 capitals", T10, "Smaller than the top 10 capitals together?")
rec("Top 20 capitals", T20, "Smaller than the top 20 capitals together?")
fin = sorted(alive, key=lambda i: -pop[i])
rounds.append(dict(rule="FINAL: most people wins", out=fin[1:], before=len(fin), after=1, detail={i: pop[i] for i in fin}))

json.dump(dict(h={i: pop[i] for i in ALL}, name=name, cca2=cca2, city=city, cap={k: v[0] for k, v in CAP.items()},
               rounds=rounds, winner=fin[0], top5=T5, top10=T10, top20=T20),
          open(f"{OUT}/rounds.json", "w"), indent=1, ensure_ascii=False)

M = lambda v: f"{v / 1e6:.3f}M"
for k, r in enumerate(rounds[:-1]):
    print(f"R{k + 1} {r['label']} {M(r['bar'])}: {r['before']}->{r['after']} out {len(r['out'])}")
    print("   just out:", [(name[i], M(p), f"short by {d:,.0f}") for i, p, d in r["closest_out"]])
    print("   just in :", [(name[i], M(p), f"ahead by {d:,.0f}") for i, p, d in r["closest_in"]])
print("FINAL", [(name[i], M(pop[i])) for i in fin], "margin", f"{pop[fin[0]] - pop[fin[1]]:,.0f}")
print("teams", T5, T10[5:], T20[10:])
