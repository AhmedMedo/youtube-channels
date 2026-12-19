"""Metadata for 'Too Short? You're OUT' (height group chat, built 19 Dec 2026).
Builds out/height/metadata.json, final_long.txt, shorts.json, final_S1..S3.txt.
Run from numbers-in-motion/: python3 out/height/meta.py [LONG_ID]  (pass the long's id after upload).
The winner is never named in the title, description or Shorts text.
"""
import json, sys

OUT = "out/height"
LONG_ID = sys.argv[1] if len(sys.argv) > 1 else ""
LONG_URL = f"https://youtu.be/{LONG_ID}" if LONG_ID else "LINK_TO_LONG"

m = {}
# Ahmed picked this title on 19 Dec 22:55 Cairo after a vidIQ check (94 vs 86 for the first draft).
m["title"] = "Too Short? You're OUT 📏 193 Countries Group Chat"
m["title_alts"] = [
    "The Tallest Country Won by 0.17 mm 😳 193 Countries Group Chat",
    "Egypt Survived by 0.05 mm, Then Got Kicked Out 😭 193 Countries Group Chat",
]
m["description"] = """193 countries enter one group chat. One bar: average height. It goes up every round, and anyone below it is out.

Egypt survives round three by five hundredths of a millimetre. Portugal goes out by a tenth of a millimetre. Canada stays in by a hundredth of one. The countries that get kicked out start their own group, Short Kings, and it keeps growing. The final comes down to 0.17 millimetres.

And all game long, the chat keeps asking the Admin one question: how tall are YOU?

Data: NCD Risk Factor Collaboration (NCD-RisC), "A century of trends in adult human height", eLife 2016. Mean height at age 18 of people born in 1996, men and women; each country's score is the average of the two. Liechtenstein, Monaco, San Marino and South Sudan have no estimate and go out in round one. Gaps of a fraction of a millimetre are far inside the study's margins of error; in this game the numbers decide anyway.

The voices in this video are AI-generated.

Chapters
0:00 The game: one bar, 193 countries
0:17 Rule 1: no height on record? out
0:45 Rule 2: under 158 cm
1:14 Rule 3: under 162 cm (Egypt by 0.05 mm)
1:59 Rule 4: under 165 cm
2:40 Rule 5: under 168 cm
3:16 Rule 6: under 171 cm
3:55 Rule 7: under 174 cm
4:32 Rule 8: under 175.5 cm
4:53 Final: tallest wins
5:35 The Admin's height
"""
m["tags"] = [
    "average height by country", "tallest countries", "shortest countries", "height comparison",
    "country comparison", "group chat", "193 countries", "ncd-risc", "data visualization",
    "world statistics", "ranking", "average height", "tallest people in the world",
    "egypt height", "funny countries",
]
m["translations"] = {
    "ar": {
        "title": "أطول دولة كسبت بفرق 0.17 مليمتر 😳 193 دولة في جروب واحد",
        "description": """193 دولة في جروب واحد. خط واحد: متوسط الطول. الخط بيعلى كل جولة، واللي تحته يخرج.

مصر بتعدي الجولة الثالثة بفرق خمسة من مية من المليمتر. البرتغال بتخرج بعُشر مليمتر. كندا بتفضل بفرق جزء من مية من المليمتر. والدول اللي بتخرج بتعمل جروب لوحدها اسمه Short Kings، وبيكبر كل جولة. والنهائي بيتحسم بفرق 0.17 مليمتر. وطول الحلقة الكل بيسأل الأدمن سؤال واحد: انت طولك كام؟""",
    },
    "es": {
        "title": "El país más alto ganó por 0,17 mm 😳 193 países en un chat",
        "description": """193 países entran en un chat de grupo. Una barra: la estatura media. Sube cada ronda, y quien queda por debajo sale.

Egipto sobrevive a la tercera ronda por cinco centésimas de milímetro. Portugal cae por una décima de milímetro. Canadá sigue dentro por una centésima. Los eliminados fundan su propio grupo, Short Kings, que no para de crecer. La final se decide por 0,17 milímetros. Y todo el juego el chat le pregunta lo mismo al Admin: ¿y tú cuánto mides?""",
    },
    "fr": {
        "title": "Le pays le plus grand a gagné de 0,17 mm 😳 193 pays dans un chat",
        "description": """193 pays entrent dans une conversation de groupe. Une barre : la taille moyenne. Elle monte à chaque manche, et ceux qui passent dessous sortent.

L'Égypte passe la troisième manche à cinq centièmes de millimètre. Le Portugal sort pour un dixième de millimètre. Le Canada reste pour un centième. Les éliminés créent leur propre groupe, Short Kings, qui grossit à chaque manche. La finale se joue à 0,17 millimètre. Et pendant tout le jeu, le chat pose la même question à l'Admin : et toi, tu mesures combien ?""",
    },
    "pt": {
        "title": "O país mais alto venceu por 0,17 mm 😳 193 países num chat",
        "description": """193 países entram num grupo de conversa. Uma barra: a altura média. Ela sobe a cada rodada, e quem fica abaixo sai.

O Egito passa da terceira rodada por cinco centésimos de milímetro. Portugal cai por um décimo de milímetro. O Canadá fica por um centésimo. Os eliminados criam o próprio grupo, Short Kings, que cresce a cada rodada. A final é decidida por 0,17 milímetro. E o jogo inteiro o chat faz a mesma pergunta ao Admin: e você, quanto mede?""",
    },
    "hi": {
        "title": "सबसे लंबा देश 0.17 मिमी से जीता 😳 193 देशों का ग्रुप चैट",
        "description": """193 देश एक ग्रुप चैट में। एक लाइन: औसत लंबाई। हर राउंड में लाइन ऊपर जाती है, और जो नीचे रह जाए वो बाहर।

मिस्र तीसरा राउंड एक मिलीमीटर के पाँच सौवें हिस्से से बचता है। पुर्तगाल एक मिलीमीटर के दसवें हिस्से से बाहर होता है। कनाडा एक सौवें हिस्से से बचा रहता है। बाहर हुए देश अपना ग्रुप Short Kings बनाते हैं, जो हर राउंड बड़ा होता जाता है। फ़ाइनल 0.17 मिलीमीटर से तय होता है। और पूरे गेम में चैट Admin से एक ही सवाल पूछता है: तुम्हारी लंबाई कितनी है?""",
    },
}
json.dump(m, open(f"{OUT}/metadata.json", "w"), ensure_ascii=False, indent=1)

LANG = [("ar", "العربية"), ("es", "Español"), ("fr", "Français"), ("pt", "Português"), ("hi", "हिन्दी")]
parts = [m["description"]]
for c, l in LANG:
    t = m["translations"][c]
    parts.append("\n\n— " + l + " —\n" + t["title"] + "\n\n" + t["description"])
txt = "".join(parts) + "\n"
open(f"{OUT}/final_long.txt", "w").write(txt)

m["pinned_long"] = ("The Admin is 163 cm, so he'd have been out in round four 😂 Where did YOUR country go out?\n"
                    "🌍 Subscribe for the next group chat: 193 countries, eight rules, one winner.")
json.dump(m, open(f"{OUT}/metadata.json", "w"), ensure_ascii=False, indent=1)

SUB = "🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
shorts = [
    dict(id="S1", segment="rounds 3-4, 1:35-2:14", hook="Egypt survived by 0.05 millimetres 😳",
         title="Egypt Survived by 0.05 mm… Then Round 4 Came 😭 #shorts",
         pinned="Egypt survived by 0.05 mm, then got kicked out one round later 😭 Fair?\n" + SUB),
    dict(id="S2", segment="round 6, 3:16-3:55", hook="Canada survives by 0.01 mm 🍁",
         title="Canada Stayed In by 0.01 mm 🍁 #shorts",
         pinned="Canada by 0.01 mm. Poland beat the UK by 0.1 mm. Is that even a difference? 😂\n" + SUB),
    dict(id="S3", segment="round 7, 3:55-4:31", hook="Upside down, we are taller 🦘",
         title="\"Upside Down, We're Taller!\" 🦘 #shorts",
         pinned="Germany says engineering can't fix this 😂 Which country got robbed?\n" + SUB),
]
for s in shorts:
    s["description"] = (
        f"{s['hook']}\nThe full game, 193 countries and one rising bar: {LONG_URL}\n\n"
        "Data: NCD-RisC (eLife 2016), mean height at 18 of people born in 1996, average of men and women.\n\n"
        "The voices in this video are AI-generated."
    )
json.dump(dict(long_id=LONG_ID, shorts=shorts), open(f"{OUT}/shorts.json", "w"), ensure_ascii=False, indent=1)
for s in shorts:
    open(f"{OUT}/final_{s['id']}.txt", "w").write(s["title"] + "\n\n" + s["description"] + "\n\nPinned:\n" + s["pinned"] + "\n")

print("title", len(m["title"]), "| desc chars", len(txt), "| tags chars", len(",".join(m["tags"])))
for c, _ in LANG:
    print(c, "title", len(m["translations"][c]["title"]))
print("shorts", [len(s["title"]) for s in shorts])
