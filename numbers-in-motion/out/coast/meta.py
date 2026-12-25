"""Metadata for "No Beach? You're OUT" (Only 1 Survives, coastline episode, built 25-26 Dec 2026).
Builds out/coast/metadata.json, final_long.txt, shorts.json, final_S1..S3.txt.
Run from numbers-in-motion/: python3 out/coast/meta.py [LONG_ID]  (pass the long's id after upload).
The winner and the finalists are never named in the title, description or Shorts text.
"""
import json, sys

OUT = "out/coast"
LONG_ID = sys.argv[1] if len(sys.argv) > 1 else ""
LONG_URL = f"https://youtu.be/{LONG_ID}" if LONG_ID else "LINK_TO_LONG"
tl = json.load(open("remotion_coast/public/timeline.json"))
C = [e["t"] for e in tl["events"] if e["type"] == "card"]
CH = ["The game, and Round 1: no beach at all", "Round 2: under 100 km", "Round 3: under 500 km (Kuwait, by 1 km)",
      "Round 4: under 1,000 km", "Round 5: under 2,500 km (Egypt, by 50 km)", "Round 6: under 5,000 km", "Round 7: under 7,000 km",
      "Round 8: under 10,000 km", "Round 9: under 15,000 km", "Round 10: under 20,000 km (USA, by 76 km)",
      "Round 11: under 40,000 km", "Final: the longest coastline wins"]
st = [0] + [int(c) for c in C[1:]]
assert len(st) == len(CH) and all(b - a >= 10 for a, b in zip(st, st[1:])) and tl["dur"] - st[-1] >= 10
chapters = "\n".join(f"{s // 60}:{s % 60:02d} {n}" for s, n in zip(st, CH))

m = {}
m["title"] = "No Beach? You're OUT 🏖️ 193 Countries, Only 1 Survives"
m["title_alts"] = ["Kuwait Got Kicked Out by ONE Kilometer 😭 193 Countries, Only 1 Survives",
                   "Which Country Has the MOST Beach? 🏖️ Only 1 Survives"]
m["description"] = f"""193 countries enter one group chat. One bar: the length of your coastline. It grows every round, and any country below it is out.

43 countries have no beach at all, and Bolivia still has a navy. Kuwait misses by ONE kilometer and starts a support group called So Close. Egypt brings two seas and it's not enough. The USA misses by 76 km. And Kazakhstan would like everyone to know that the Caspian is a SEA.

Data: CIA World Factbook, coastline length, last edition (the Factbook closed in February 2026), one source for all 193 countries, islands included. Coastlines are tricky: the finer you measure, the longer they get, so other sources give other numbers. The Factbook counts the Caspian as a lake.

The voices in this video are AI-generated.

Chapters
{chapters}

#onlyonesurvives #countries #geography
"""
m["tags"] = ["only 1 survives", "only one survives", "longest coastline in the world", "countries by coastline", "landlocked countries",
             "coastline length", "country comparison", "193 countries", "geography", "group chat", "countryballs", "data visualization",
             "which country has the most beaches", "caspian sea or lake", "world geography"]
m["translations"] = {
    "ar": {"title": "مفيش بحر؟ برّه 🏖️ 193 دولة، واحدة بس تكسب",
           "description": """193 دولة في جروب واحد، والشرط طول الساحل. كل جولة الرقم المطلوب بيكبر، واللي ساحله أقصر بيخرج.

43 دولة من غير بحر خالص، وبوليفيا عندها أسطول بحري. الكويت خرجت بفرق كيلومتر واحد وعملت جروب اسمه So Close. مصر عندها بحرين ومكفّوش. وأمريكا خرجت بفرق 76 كيلو.

المصدر: كتاب حقائق العالم (CIA World Factbook)، آخر إصدار، نفس المصدر لكل الدول والجزر محسوبة."""},
    "es": {"title": "¿Sin playa? FUERA 🏖️ 193 países, solo 1 sobrevive",
           "description": """193 países en un chat de grupo. Una sola regla: la longitud de tu costa. El mínimo sube en cada ronda y quien no llega queda fuera.

43 países no tienen playa, y Bolivia tiene una armada. Kuwait se queda fuera por UN kilómetro. Egipto trae dos mares y no le alcanza. Y Estados Unidos cae por 76 km.

Datos: CIA World Factbook, última edición, la misma fuente para todos, islas incluidas."""},
    "fr": {"title": "Pas de plage ? DEHORS 🏖️ 193 pays, 1 seul survit",
           "description": """193 pays dans une discussion de groupe. Une seule règle : la longueur du littoral. Le minimum augmente à chaque manche, et ceux qui sont en dessous sortent.

43 pays n'ont pas de plage, et la Bolivie a une marine. Le Koweït sort pour UN kilomètre. L'Égypte a deux mers et ça ne suffit pas. Et les États-Unis tombent pour 76 km.

Données : CIA World Factbook, dernière édition, même source pour tous, îles comprises."""},
    "pt": {"title": "Sem praia? FORA 🏖️ 193 países, só 1 sobrevive",
           "description": """193 países num grupo de conversa. Uma só regra: o tamanho do litoral. O mínimo sobe a cada rodada, e quem fica abaixo sai.

43 países não têm praia, e a Bolívia tem uma marinha. O Kuwait sai por UM quilômetro. O Egito tem dois mares e não basta. E os Estados Unidos caem por 76 km.

Dados: CIA World Factbook, última edição, a mesma fonte para todos, ilhas incluídas."""},
    "hi": {"title": "समुद्र तट नहीं? बाहर 🏖️ 193 देश, सिर्फ 1 बचेगा",
           "description": """193 देश एक ग्रुप चैट में। नियम एक: समुद्र तट की लंबाई। हर राउंड में सीमा बढ़ती है, और जो उससे कम है वो बाहर।

43 देशों के पास कोई समुद्र तट नहीं, फिर भी बोलीविया के पास नौसेना है। कुवैत सिर्फ एक किलोमीटर से बाहर। मिस्र के पास दो समुद्र हैं, फिर भी कम पड़ गए। और अमेरिका 76 किलोमीटर से बाहर।

डेटा: CIA World Factbook, आखिरी संस्करण, सबके लिए एक ही स्रोत, द्वीप शामिल।"""},
}
LANG = [("ar", "العربية"), ("es", "Español"), ("fr", "Français"), ("pt", "Português"), ("hi", "हिन्दी")]
parts = [m["description"].rstrip()]
for c, l in LANG:
    t = m["translations"][c]
    parts.append("\n\n— " + l + " —\n" + t["title"] + "\n\n" + t["description"])
txt = "".join(parts) + "\n"
open(f"{OUT}/final_long.txt", "w").write(txt)
m["pinned_long"] = ("Kuwait missed by ONE kilometer 😭 How far are YOU from the nearest beach?\n"
                    "🌍 Subscribe for the next Only 1 Survives: 193 countries, one winner.")
json.dump(m, open(f"{OUT}/metadata.json", "w"), ensure_ascii=False, indent=1)

SUB = "🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
DATA = "Data: CIA World Factbook, coastline length, last edition, islands included."
shorts = [
    dict(id="S1", hook="Kuwait: out by ONE kilometer 😭", title="Kuwait Got Kicked Out by ONE Kilometer 😭 #shorts",
         pinned="One. Kilometer. 😭 Should the Admin let Kuwait back in?\n" + SUB),
    dict(id="S2", hook="No beach? 43 countries OUT in ONE rule 🏖️", title="43 Countries Have NO Beach 😳 #shorts",
         pinned="Is the Caspian a sea or a lake? 🌊 Settle it here.\n" + SUB),
    dict(id="S3", hook="Egypt has TWO seas. Still out 💔", title="Egypt Has TWO Seas and Still Got Kicked Out 💔 #shorts",
         pinned="Two seas and 50 km short 💔 Where would YOU add the missing beach?\n" + SUB),
]
for s in shorts:
    s["description"] = (f"{s['hook']}\nOnly 1 Survives, the full game with 193 countries and a coastline that has to grow every round: {LONG_URL}\n\n"
                        f"{DATA}\n\nThe voices in this video are AI-generated.\n\n#shorts #onlyonesurvives #countries")
json.dump(dict(long_id=LONG_ID, shorts=shorts), open(f"{OUT}/shorts.json", "w"), ensure_ascii=False, indent=1)
for s in shorts:
    open(f"{OUT}/final_{s['id']}.txt", "w").write(s["title"] + "\n\n" + s["description"] + "\n\nPinned:\n" + s["pinned"] + "\n")
print(chapters)
print("title", len(m["title"]), "| desc chars", len(txt), "| tags chars", len(",".join(m["tags"])), "| shorts", [len(s["title"]) for s in shorts])
for w in ("Canada", "Norway", "Indonesia", "كندا", "النرويج", "إندونيسيا", "Canadá", "Norvège"):
    assert w not in txt and all(w not in open(f"{OUT}/final_{s['id']}.txt").read() for s in shorts), w
