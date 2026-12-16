"""Metadata for 'Most Visited? You're OUT' (tourism group chat).
Builds out/tour/metadata.json, final_long.txt, shorts.json, final_S1..S3.txt.
Run: python3 meta.py [LONG_ID]  -- pass the long's YouTube id after upload to fill the Shorts' links.
"""
import json, sys

OUT = "out/tour"
LONG_ID = sys.argv[1] if len(sys.argv) > 1 else ""
LONG_URL = f"https://youtu.be/{LONG_ID}" if LONG_ID else "LINK_TO_LONG"

m = {}
m["title"] = "Croatia Has 4 Million People and 17 Million Tourists 😳 193 Countries Group Chat"
m["title_alts"] = [
    "India vs Croatia: 400,000 Tourists Decided It 😳 193 Countries Group Chat",
    "Most Visited? You're OUT 🌍 193 Countries Group Chat",
]
m["description"] = """193 countries enter one group chat. Eight rules. Every round, whoever is below the line is out.

Croatia has 4 million people and 17 million tourists. India has 1.4 billion people and 17.7 million tourists. One of them leaves the chat over 400,000 arrivals. Twenty-four countries never filed a number at all, so they are gone before round one. Then the last six stand there, and the winner comes down to a gap of 7 million tourists.

And then the Admin flips the scoreboard to tourists per resident, where the visitors outnumber the people who actually live there. France has 91 million tourists and still loses that one.

Data: international tourist arrivals (overnight visitors), 2019, the last full year before the pandemic closed borders. Source: the UNWTO arrivals series published by Our World in Data, plus the World Bank arrivals series for 18 countries. 24 UN members report no arrivals at all and open the episode as round one.

The voices in this video are AI-generated.

Chapters
0:00 Cold open: the countries with no numbers
0:12 Rule 1: no tourist numbers? out
0:37 Rule 2: under 1 million tourists
1:03 Rule 3: under 3 million
1:29 Rule 4: under 8 million
2:00 Rule 5: under 15 million
2:29 Rule 6: under 20 million (Croatia vs India)
3:07 Rule 7: under 30 million
3:42 Rule 8: only the top six stay
4:12 Final: most tourists wins
5:16 Bonus: tourists per resident
"""
m["tags"] = [
    "most visited countries", "tourist arrivals", "tourism statistics", "country comparison",
    "group chat", "193 countries", "world bank data", "unwto", "data visualization",
    "world statistics", "ranking", "france tourism", "spain tourism", "croatia tourism",
    "tourism 2019",
]
m["translations"] = {
    "ar": {
        "title": "كرواتيا ٤ مليون نسمة و١٧ مليون سايح 😳 193 دولة في جروب واحد",
        "description": """193 دولة في جروب واحد. ثماني قواعد، وكل جولة يخرج من هو تحت الخط.

كرواتيا فيها ٤ مليون نسمة و١٧ مليون سايح. الهند فيها ١.٤ مليار نسمة و١٧.٧ مليون سايح. واحدة منهم تخرج من الجروب بفارق ٤٠٠ ألف سايح. و٢٤ دولة لم ترسل أرقامها أصلًا، فخرجت قبل الجولة الأولى. ثم يبقى آخر ست دول، ويُحسم الفائز بفارق ٧ مليون سايح.

وبعدها يقلب الأدمن اللوحة إلى «سائح لكل مقيم»، حيث عدد السياح أكبر من عدد السكان. فرنسا عندها ٩١ مليون سايح وتخسر هذه أيضًا.

المصدر: عدد الوافدين السياحيين الدوليين (الزوار المبيتون) لعام 2019، آخر سنة كاملة قبل إغلاق الحدود. البيانات من سلسلة منظمة السياحة العالمية المنشورة عبر Our World in Data، مع سلسلة البنك الدولي لعدد 18 دولة. و24 دولة عضو في الأمم المتحدة لا تنشر أرقامًا، وهي تبدأ الحلقة كجولة أولى.

الأصوات في هذا الفيديو مولدة بالذكاء الاصطناعي.""",
    },
    "es": {
        "title": "Croacia: 4 millones de personas y 17 millones de turistas 😳 193 países en un chat",
        "description": """193 países entran en un chat de grupo. Ocho reglas. En cada ronda, quien queda por debajo de la línea sale.

Croacia tiene 4 millones de habitantes y 17 millones de turistas. India tiene 1.400 millones de habitantes y 17,7 millones de turistas. Uno de los dos sale del chat por 400.000 llegadas. 24 países ni siquiera enviaron sus cifras, así que se van antes de la primera ronda. Luego quedan seis, y el ganador se decide por 7 millones de turistas.

Después el Admin cambia el marcador a turistas por habitante, donde los visitantes superan a la gente que vive allí. Francia tiene 91 millones de turistas y aun así pierde esa.

Datos: llegadas de turistas internacionales (visitantes que pernoctan), 2019, el último año completo antes de que la pandemia cerrara las fronteras. Fuente: la serie de llegadas de la OMT publicada por Our World in Data, más la serie de llegadas del Banco Mundial para 18 países. 24 Estados miembros de la ONU no reportan llegadas y abren el episodio como primera ronda.

Las voces de este vídeo están generadas con IA.""",
    },
    "fr": {
        "title": "La Croatie : 4 millions d'habitants, 17 millions de touristes 😳 193 pays dans un chat",
        "description": """193 pays entrent dans une conversation de groupe. Huit règles. À chaque manche, ceux qui passent sous la barre sortent.

La Croatie compte 4 millions d'habitants et 17 millions de touristes. L'Inde compte 1,4 milliard d'habitants et 17,7 millions de touristes. L'un des deux quitte le chat pour 400 000 arrivées. 24 pays n'ont même pas envoyé leurs chiffres : ils sortent avant la première manche. Il reste six pays, et le vainqueur se joue à 7 millions de touristes.

Puis l'Admin bascule le tableau sur les touristes par habitant, là où les visiteurs dépassent la population locale. La France a 91 millions de touristes et perd quand même cette manche.

Données : arrivées de touristes internationaux (visiteurs qui passent la nuit), 2019, dernière année complète avant la fermeture des frontières. Source : la série d'arrivées de l'OMT publiée par Our World in Data, complétée par la série du Banque mondiale pour 18 pays. 24 États membres de l'ONU ne déclarent aucune arrivée et ouvrent l'épisode comme première manche.

Les voix de cette vidéo sont générées par IA.""",
    },
    "pt": {
        "title": "Croácia: 4 milhões de pessoas e 17 milhões de turistas 😳 193 países num chat",
        "description": """193 países entram num grupo de conversa. Oito regras. A cada rodada, quem fica abaixo da linha sai.

A Croácia tem 4 milhões de habitantes e 17 milhões de turistas. A Índia tem 1,4 bilhão de habitantes e 17,7 milhões de turistas. Um dos dois sai do chat por 400 mil chegadas. 24 países nem enviaram os números, então saem antes da primeira rodada. Depois restam seis, e o vencedor é decidido por 7 milhões de turistas.

Aí o Admin vira o placar para turistas por habitante, onde os visitantes superam quem mora ali. A França tem 91 milhões de turistas e perde essa também.

Dados: chegadas de turistas internacionais (visitantes que pernoitam), 2019, o último ano completo antes de a pandemia fechar as fronteiras. Fonte: a série de chegadas da OMT publicada pelo Our World in Data, mais a série de chegadas do Banco Mundial para 18 países. 24 Estados-membros da ONU não reportam chegadas e abrem o episódio como primeira rodada.

As vozes deste vídeo são geradas por IA.""",
    },
    "hi": {
        "title": "क्रोएशिया: 4 मिलियन लोग, 17 मिलियन पर्यटक 😳 193 देशों का ग्रुप चैट",
        "description": """193 देश एक ग्रुप चैट में। आठ नियम। हर राउंड में जो लाइन से नीचे है वो बाहर।

क्रोएशिया में 4 मिलियन लोग और 17 मिलियन पर्यटक हैं। भारत में 1.4 अरब लोग और 17.7 मिलियन पर्यटक हैं। इनमें से एक 400,000 पर्यटकों के फ़र्क़ से चैट से बाहर होता है। 24 देशों ने अपने आँकड़े ही नहीं भेजे, इसलिए वे पहले राउंड से पहले बाहर हैं। फिर छह देश बचते हैं, और जीत 7 मिलियन पर्यटकों के अंतर से तय होती है।

फिर Admin स्कोरबोर्ड को "प्रति निवासी पर्यटक" पर पलट देता है, जहाँ पर्यटक वहाँ रहने वालों से ज़्यादा हैं। फ़्रांस के पास 91 मिलियन पर्यटक हैं और वो ये भी हार जाता है।

डेटा: अंतरराष्ट्रीय पर्यटक आगमन (रात रुकने वाले पर्यटक), 2019, महामारी से सीमाएँ बंद होने से पहले का आख़िरी पूरा साल। स्रोत: Our World in Data पर प्रकाशित UNWTO आगमन श्रृंखला, और 18 देशों के लिए विश्व बैंक की आगमन श्रृंखला। 24 संयुक्त राष्ट्र सदस्य कोई आँकड़ा नहीं देते, वे एपिसोड की पहली राउंड हैं।

इस वीडियो की आवाज़ें AI से बनी हैं।""",
    },
}

# YouTube caps the description at 5,000 characters: keep the two fact paragraphs of each
# translation (the English block already carries sources and the AI-voice line).
for _c, _t in m["translations"].items():
    _paras = [x for x in _t["description"].split("\n\n") if x.strip()]
    _t["description"] = "\n\n".join(_paras[:2])

json.dump(m, open(f"{OUT}/metadata.json", "w"), ensure_ascii=False, indent=1)

LANG = [("ar", "العربية"), ("es", "Español"), ("fr", "Français"), ("pt", "Português"), ("hi", "हिन्दी")]
parts = [m["description"]]
for c, l in LANG:
    t = m["translations"][c]
    parts.append("\n\n— " + l + " —\n" + t["title"] + "\n\n" + t["description"])
txt = "".join(parts) + "\n"
open(f"{OUT}/final_long.txt", "w").write(txt)

SUB = "🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
shorts = [
    dict(id="S1", segment="round 1, 0:00-0:41", hook="24 countries are OUT before round one",
         title="24 Countries Are OUT Before Round One 😳 #shorts",
         pinned="Does YOUR country even publish tourist numbers? 👀\n" + SUB),
    dict(id="S2", segment="round 6, 3:28-4:07", hook="Croatia is out. India stays.",
         title="Croatia Out. India Stays. By 400,000 Tourists 😭 #shorts",
         pinned="Croatia: 4M people, 17M tourists. India: 1.4B people, 17.7M tourists. Fair? 😭\n" + SUB),
    dict(id="S3", segment="bonus board, 5:52-6:48", hook="Andorra: 37 tourists per resident",
         title="37 Tourists for Every Single Resident 🤯 #shorts",
         pinned="Would you live somewhere with 37 tourists per resident? 🤯\n" + SUB),
]
for s in shorts:
    s["description"] = (
        f"{s['hook'].rstrip('.')}. The full game, 193 countries and eight rules: {LONG_URL}\n\n"
        "Data: UNWTO international tourist arrivals, 2019 (via Our World in Data); World Bank arrivals for 18 countries.\n\n"
        "The voices in this video are AI-generated."
    )
json.dump(dict(long_id=LONG_ID, shorts=shorts), open(f"{OUT}/shorts.json", "w"), ensure_ascii=False, indent=1)
for s in shorts:
    open(f"{OUT}/final_{s['id']}.txt", "w").write(s["title"] + "\n\n" + s["description"] + "\n\nPinned:\n" + s["pinned"] + "\n")

print("title", len(m["title"]), "| desc chars", len(txt), "| tags chars", len(",".join(m["tags"])))
for c, _ in LANG:
    print(c, "title", len(m["translations"][c]["title"]), "desc", len(m["translations"][c]["description"]))
print("shorts", [len(s["title"]) for s in shorts])
