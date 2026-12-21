"""Metadata for 'Smaller Than a City? You're OUT' (Only 1 Survives, cities vs countries, built 21 Dec 2026).
Builds out/cities/metadata.json, final_long.txt, shorts.json, final_S1..S3.txt.
Run from numbers-in-motion/: python3 out/cities/meta.py [LONG_ID]  (pass the long's id after upload).
The winner and the two finalists are never named in the title, description or Shorts text.
"""
import json, sys

OUT = "out/cities"
LONG_ID = sys.argv[1] if len(sys.argv) > 1 else ""
LONG_URL = f"https://youtu.be/{LONG_ID}" if LONG_ID else "LINK_TO_LONG"

m = {}
m["title"] = "Smaller Than a City? You're OUT 🏙️ 193 Countries, Only 1 Survives"
m["title_alts"] = [
    "Egypt Got Kicked Out by CAIRO 💔 193 Countries, Only 1 Survives",
    "Can Your Country Beat ONE City? 🏙️ Only 1 Survives",
]
m["description"] = """193 countries enter one group chat. Every round, a capital city joins, and any country with fewer people than that city is out.

Monaco gets kicked out by Monaco. Portugal loses to London by 4,569 people. Canada loses to one single city. The capitals start their own group, Capitals United, and it keeps growing. Egypt trusts Cairo until the very end. And in the last rounds, whole countries face the top 5, the top 10 and the top 20 capitals put together.

Data: UN World Urbanization Prospects 2025 (capital cities, mid-2025, urban agglomeration by the UN's Degree of Urbanisation definition) and UN World Population Prospects 2024 (country populations, mid-2025). A city's number is its whole urban area, so it can be bigger than the country it is named after, as with Monaco.

The voices in this video are AI-generated.

Chapters
0:00 The game, and Round 1: smaller than Monaco?
0:34 Round 2: Doha
0:52 Round 3: Riyadh
1:08 Round 4: London (Portugal by 4,569)
1:28 Round 5: Moscow
1:55 Round 6: Cairo
2:20 Round 7: Tokyo
2:39 Round 8: Jakarta
3:07 Round 9: the top 5 capitals together
3:35 Round 10: the top 10 capitals
3:55 Round 11: the top 20 capitals
4:18 Final: most people wins

#onlyonesurvives #countries #population
"""
m["tags"] = [
    "only 1 survives", "only one survives", "cities vs countries", "city vs country population",
    "biggest cities in the world", "capital cities", "population comparison", "country comparison",
    "193 countries", "group chat", "world population", "data visualization", "countryballs",
    "cairo population", "un population data",
]
m["translations"] = {
    "ar": {
        "title": "أصغر من مدينة؟ برّه 🏙️ 193 دولة، واحدة بس تكسب",
        "description": """193 دولة في جروب واحد. كل جولة عاصمة بتدخل الجروب، وأي دولة عدد سكانها أقل من المدينة دي بتخرج.

موناكو بتتطرد بسبب موناكو. البرتغال بتخسر قدام لندن بفرق 4,569 شخص. كندا بتخسر قدام مدينة واحدة. العواصم بتعمل جروب لوحدها اسمه Capitals United، وبيكبر كل جولة. ومصر واثقة في القاهرة لحد الآخر.

المصدر: الأمم المتحدة، توقعات التحضر في العالم 2025 (العواصم، منتصف 2025) وتوقعات سكان العالم 2024 (الدول، منتصف 2025).""",
    },
    "es": {
        "title": "¿Más pequeño que una ciudad? FUERA 🏙️ 193 países, solo 1 sobrevive",
        "description": """193 países entran en un chat de grupo. En cada ronda entra una capital, y todo país con menos habitantes que esa ciudad queda fuera.

Mónaco es expulsado por Mónaco. Portugal pierde contra Londres por 4.569 personas. Canadá pierde contra una sola ciudad. Las capitales crean su propio grupo, Capitals United, que no para de crecer. Y Egipto confía en El Cairo hasta el final.

Datos: ONU, World Urbanization Prospects 2025 (capitales, mediados de 2025) y World Population Prospects 2024 (países, mediados de 2025).""",
    },
    "fr": {
        "title": "Plus petit qu'une ville ? DEHORS 🏙️ 193 pays, un seul survit",
        "description": """193 pays entrent dans une conversation de groupe. À chaque manche, une capitale arrive, et tout pays moins peuplé que cette ville est éliminé.

Monaco se fait éliminer par Monaco. Le Portugal perd contre Londres pour 4 569 personnes. Le Canada perd contre une seule ville. Les capitales créent leur propre groupe, Capitals United, qui grossit à chaque manche. Et l'Égypte fait confiance au Caire jusqu'au bout.

Données : ONU, World Urbanization Prospects 2025 (capitales, mi-2025) et World Population Prospects 2024 (pays, mi-2025).""",
    },
    "pt": {
        "title": "Menor que uma cidade? FORA 🏙️ 193 países, só 1 sobrevive",
        "description": """193 países entram num grupo de conversa. A cada rodada entra uma capital, e todo país com menos habitantes que essa cidade sai.

Mônaco é expulso por Mônaco. Portugal perde para Londres por 4.569 pessoas. O Canadá perde para uma única cidade. As capitais criam o próprio grupo, Capitals United, que cresce a cada rodada. E o Egito confia no Cairo até o fim.

Dados: ONU, World Urbanization Prospects 2025 (capitais, meados de 2025) e World Population Prospects 2024 (países, meados de 2025).""",
    },
    "hi": {
        "title": "एक शहर से भी छोटे? बाहर 🏙️ 193 देश, सिर्फ 1 बचेगा",
        "description": """193 देश एक ग्रुप चैट में। हर राउंड में एक राजधानी शहर आता है, और जिस देश की आबादी उस शहर से कम है वो बाहर।

मोनाको को मोनाको ही बाहर कर देता है। पुर्तगाल लंदन से 4,569 लोगों से हारता है। कनाडा एक अकेले शहर से हार जाता है। राजधानियाँ अपना ग्रुप बनाती हैं, Capitals United, जो हर राउंड में बढ़ता है। और मिस्र आखिर तक काहिरा पर भरोसा करता है।

डेटा: संयुक्त राष्ट्र, World Urbanization Prospects 2025 (राजधानियाँ, 2025 के मध्य) और World Population Prospects 2024 (देश, 2025 के मध्य)।""",
    },
}

LANG = [("ar", "العربية"), ("es", "Español"), ("fr", "Français"), ("pt", "Português"), ("hi", "हिन्दी")]
parts = [m["description"].rstrip()]
for c, l in LANG:
    t = m["translations"][c]
    parts.append("\n\n— " + l + " —\n" + t["title"] + "\n\n" + t["description"])
txt = "".join(parts) + "\n"
open(f"{OUT}/final_long.txt", "w").write(txt)

m["pinned_long"] = ("Monaco got kicked out by Monaco and Egypt got kicked out by Cairo 😂 Which city would beat YOUR country?\n"
                    "🌍 Subscribe for the next Only 1 Survives: 193 countries, one winner.")
json.dump(m, open(f"{OUT}/metadata.json", "w"), ensure_ascii=False, indent=1)

SUB = "🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
DATA = ("Data: UN World Urbanization Prospects 2025 (capital cities, mid-2025) and "
        "UN World Population Prospects 2024 (countries, mid-2025).")
shorts = [
    dict(id="S1", segment="round 9, 3:00-3:33", hook="Egypt trusted Cairo. Cairo kicked Egypt out 💔",
         title="Egypt Got Kicked Out by CAIRO 💔 #shorts",
         pinned="Cairo kicked out its own country 💔 Was that fair, or just maths?\n" + SUB),
    dict(id="S2", segment="round 4, 1:07-1:46", hook="Portugal lost to London by 4,569 people 😭",
         title="Portugal Lost to London by 4,569 People 😭 #shorts",
         pinned="4,569 people. That's one small town 😭 Which country got robbed the most?\n" + SUB),
    dict(id="S3", segment="rounds 7-8, 2:20-3:00", hook="Canada lost to ONE city 🍁",
         title="Canada Lost to ONE City 🍁 #shorts",
         pinned="A whole country vs one city, and the city won 🍁 Which city would beat YOUR country?\n" + SUB),
]
for s in shorts:
    s["description"] = (
        f"{s['hook']}\nOnly 1 Survives, the full game with 193 countries and a capital city every round: {LONG_URL}\n\n"
        f"{DATA}\n\nThe voices in this video are AI-generated.\n\n#shorts #onlyonesurvives #countries"
    )
json.dump(dict(long_id=LONG_ID, shorts=shorts), open(f"{OUT}/shorts.json", "w"), ensure_ascii=False, indent=1)
for s in shorts:
    open(f"{OUT}/final_{s['id']}.txt", "w").write(s["title"] + "\n\n" + s["description"] + "\n\nPinned:\n" + s["pinned"] + "\n")

print("title", len(m["title"]), "| desc chars", len(txt), "| tags chars", len(",".join(m["tags"])))
for c, _ in LANG:
    print(c, "title", len(m["translations"][c]["title"]))
print("shorts", [len(s["title"]) for s in shorts])
for w in ("India", "China", "india", "china", "الهند", "الصين"):
    assert w not in txt and all(w not in open(f"{OUT}/final_{s['id']}.txt").read() for s in shorts), w
