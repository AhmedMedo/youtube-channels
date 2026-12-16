"""Script (beats) for 'Most Visited? You're OUT' -- the tourism group chat.

Same cast and voice ids as the heat / rich / life episodes: one voice per character, kept
across episodes. `text` is what ElevenLabs speaks (with v4 audio tags); `screen` is the shorter
bubble text. Card beats are r1a..r8a (the eight rule rounds) and f1 (final).

Numbers come from data/chat_tour/rounds.json (UNWTO 2019 arrivals, World Bank gap fill).
"""
import json

V = {"Admin": "Philip - Quiet Authority", "dude": "Little Dude II - Cartoon Character",
     "genie": "Genie - Hilarious Sidekick", "nerd": "Alan Ace - Nerdy Anime Cartoon Character",
     "grump": "Wendell - Grizzley troll character", "host": "Odom - Upbeat, Energetic, Playful",
     "aussie": "Milly - Cheerful Aussie Character", "jess": "Jessica - Playful, Bright, Warm"}
VID = {"Admin": "exurTFaGNF2gnRcPNH8I", "dude": "fBD19tfE58bkETeiwUoC", "genie": "BOJvo8WJ82GISb40oWi9",
       "nerd": "1riC9LCgsmhq4ZULTvAz", "grump": "m2FyY53BxwLLDu7VNDFb", "host": "7zoixx2reelPHqsL6WsW",
       "aussie": "BB9S0ZoOunfdUYSciL2X", "jess": "cgSgspJ2msm6clMCkdW9"}

B = []


def b(id, r, who, v, text, screen, **kw):
    d = dict(id=id, r=r, who=who, v=v, text=text, screen=screen)
    d.update(kw)
    B.append(d)


# ---------------- Round 1: no arrivals data (cold open, 24 out)
b("o1", 0, "North Korea", "grump", "[flat] We have tourists. [pause] They arrive. They take photos. They leave.",
  "We have tourists. They arrive. They take photos. They leave.")
b("o2", 0, "Admin", "Admin", "[deadpan] How many?", "How many?")
b("o3", 0, "North Korea", "grump", "[flat] We don't say.", "We don't say.")
b("o4", 0, "Admin", "Admin", "[deadpan] Then you don't count. [pause] Out.",
  "Then you don't count. Out.")
b("r1a", 0, "Admin", "Admin", "[deadpan] Rule one. No tourist numbers? [pause] You're out.",
  "Rule 1: No tourist numbers? Out.")
b("o5", 0, "Slovakia", "aussie", "[cheerful] We have castles! [pause] We just forgot to send the form.",
  "We have castles! We just forgot the form 🏰")
b("o6", 0, "Admin", "Admin", "[deadpan] Out. [pause] Twenty-four countries never filed a number. One hundred sixty-nine left. [pause] Welcome to the World Group Chat. Today: tourists. Everyone claims they have the most.",
  "Out. 24 never filed a number. 169 left. Today: tourists.")
b("o7", 0, "System", None, "", "Admin pinned the rules 📌", kind="sys")

# ---------------- Round 2: under 1M (56 out)
b("r2a", 1, "Admin", "Admin", "[deadpan] Rule two. Under one million tourists a year? [pause] Out.",
  "Rule 2: Under 1M tourists? Out.")
b("o8", 1, "Tuvalu", "jess", "[cheerful] We get about four thousand. [pause] They all come for the stamps.",
  "4,000 tourists. They come for the stamps 🛂")
b("o9", 1, "Admin", "Admin", "[deadpan] Four thousand. [pause] I've been to weddings with more.",
  "4,000. I've been to weddings with more.")
b("o10", 1, "Marshall Islands", "host", "[proudly] Six thousand. [pause] Small number. Big ocean.",
  "6,000. Small number. Big ocean 🌊")
b("o11", 1, "Admin", "Admin", "[deadpan] Fifty-six out. One hundred thirteen left.",
  "56 out. 113 left.")
b("o12", 1, "System", None, "", "The Bahamas created the group “People With Beaches 🏖️”", kind="sys")

# ---------------- Round 3: under 3M (43 out)
b("r3a", 2, "Admin", "Admin", "[deadpan] Rule three. Under three million tourists? [pause] Out.",
  "Rule 3: Under 3M tourists? Out.")
b("o13", 2, "Luxembourg", "nerd", "[smug] One point one million tourists. [pause] In a country you can drive across during one podcast.",
  "1.1M tourists. You can drive across in a podcast 🎧")
b("o14", 2, "Admin", "Admin", "[deadpan] Also out.", "Also out.")
b("o15", 2, "Ghana", "aussie", "[warm] One point one million for us too. [pause] That's a lot of jollof to cook.",
  "1.1M for us too. That's a lot of jollof 🍲")
b("o16", 2, "Admin", "Admin", "[deadpan] Not enough jollof. [pause] Forty-three out. Seventy left.",
  "Not enough jollof. 43 out. 70 left.")

# ---------------- Round 4: under 8M (27 out)
b("r4a", 3, "Admin", "Admin", "[deadpan] Rule four. Under eight million tourists? [pause] Out.",
  "Rule 4: Under 8M tourists? Out.")
b("o17", 3, "Andorra", "genie", "[smug] Three million tourists. [pause] And eighty thousand of us. [pause] Do the maths.",
  "3M tourists. 80,000 of us. Do the maths 🧮")
b("o18", 3, "Admin", "Admin", "[deadpan] Three is under eight. [pause] Out. But hold on to that maths.",
  "3 is under 8. Out. Hold that maths.")
b("o19", 3, "New Zealand", "aussie", "[cheerful] Three point seven million. [pause] And the country still feels empty.",
  "3.7M tourists. And it still feels empty 🐑")
b("o20", 3, "Admin", "Admin", "[deadpan] Emptiness is not a tourist attraction. [pause] Twenty-seven out. Forty-three left.",
  "Emptiness isn't a tourist attraction. 27 out. 43 left.")

# ---------------- Round 5: under 15M (15 out)
b("r5a", 4, "Admin", "Admin", "[deadpan] Rule five. Under fifteen million? [pause] Out.",
  "Rule 5: Under 15M tourists? Out.")
b("o21", 4, "Egypt", "host", "[confident] Twelve point eight million. [pause] Pyramids. Red Sea. Everyone comes.",
  "12.8M. Pyramids. Red Sea. Everyone comes 🐪")
b("o22", 4, "Admin", "Admin", "[deadpan] Twelve point eight is under fifteen. [pause] The pyramids will survive this.",
  "12.8 is under 15. The pyramids will survive.")
b("o23", 4, "Australia", "aussie", "[shocked] Nine and a half million?! [pause] We have a whole continent!",
  "9.5M?! We have a whole continent! 🦘")
b("o24", 4, "Admin", "Admin", "[deadpan] A whole empty continent. [pause] Fifteen out. Twenty-eight left.",
  "A whole empty continent. 15 out. 28 left.")

# ---------------- Round 6: under 20M (9 out)
b("r6a", 5, "Admin", "Admin", "[deadpan] Rule six. Under twenty million? [pause] Out.",
  "Rule 6: Under 20M tourists? Out.")
b("o25", 5, "Croatia", "jess", "[proudly] Seventeen point three million tourists. [pause] Four million of us. That's four each.",
  "17.3M tourists. 4M of us. That's 4 each 🇭🇷")
b("o26", 5, "India", "nerd", "[smug] Seventeen point seven million tourists. [pause] One point four billion of us.",
  "17.7M tourists. 1.4 billion of us 🇮🇳")
b("o27", 5, "Admin", "Admin", "[deadpan] Croatia out. India in. [pause] By four hundred thousand tourists and one point four billion people.",
  "Croatia out. India in. By 400,000 tourists.")
b("o28", 5, "Poland", "grump", "[offended] Twenty-one million. More than India. [pause] Try saying that in Warsaw without smiling.",
  "21M. More than India 🇵🇱")
b("o29", 5, "Admin", "Admin", "[deadpan] Nine out. Nineteen left.", "9 out. 19 left.")

# ---------------- Round 7: under 30M (6 out)
b("r7a", 6, "Admin", "Admin", "[deadpan] Rule seven. Under thirty million? [pause] Out.",
  "Rule 7: Under 30M tourists? Out.")
b("o30", 6, "Canada", "dude", "[apologetic] Twenty-two million. Sorry. [pause] We're huge. Nobody lands.",
  "22M. Sorry. We're huge, nobody lands 🇨🇦")
b("o31", 6, "Admin", "Admin", "[deadpan] Out.", "Out.")
b("o32", 6, "United Arab Emirates", "host", "[confident] Twenty-one and a half. [pause] In a desert. We built the tourists.",
  "21.5M. In a desert. We built them 🏗️")
b("o33", 6, "Admin", "Admin", "[deadpan] Built or bought, it's under thirty. [pause] Out.",
  "Built or bought, it's under 30. Out.")
b("o34", 6, "Russia", "grump", "[cold] Twenty-four million. [pause] They come for the winter. They stay for the winter.",
  "24M. They come for the winter. They stay ❄️")
b("o35", 6, "Admin", "Admin", "[deadpan] Six out. Thirteen left.", "6 out. 13 left.")
b("o36", 6, "Notif", None, "", "Your flight to Paris is delayed 3 hours", title="Booking.com · now", kind="notif")

# ---------------- Round 8: top 6 stay (7 out)
b("r8a", 7, "Admin", "Admin", "[deadpan] Rule eight. Only the top six stay.",
  "Rule 8: Only the top 6 stay.")
b("o37", 7, "Mexico", "host", "[shocked] Forty-five million! [pause] That's not the top six?!",
  "45M! That's not top six?! 🇲🇽")
b("o38", 7, "Admin", "Admin", "[deadpan] Seventh. [pause] The beaches were lovely.",
  "Seventh. The beaches were lovely.")
b("o39", 7, "Japan", "nerd", "[calm] Thirty-one point eight million. [pause] We counted every single one.",
  "31.8M. We counted every single one 🇯🇵")
b("o40", 7, "Admin", "Admin", "[deadpan] Then you know exactly what you lost by.",
  "Then you know what you lost by.")
b("o41", 7, "United Kingdom", "jess", "[dry] Thirty-nine million. [pause] And we still can't get a table.",
  "39M. And we still can't get a table 🍽️")
b("o42", 7, "Admin", "Admin", "[deadpan] Seven out. Six left.", "7 out. 6 left.")

# ---------------- Final: most tourists wins
b("f1", 8, "Admin", "Admin", "[deadpan] Final round. Most tourists wins. [pause] No more rules. Just numbers.",
  "FINAL: Most tourists wins.")
b("o43", 8, "Türkiye", "host", "[confident] Fifty-one million. [pause] Beach, history, and the best airport food on earth.",
  "51M. Beach, history, airport food 🇹🇷")
b("o44", 8, "Admin", "Admin", "[deadpan] Sixth. [pause] A beautiful sixth.", "Sixth. A beautiful sixth.")
b("o45", 8, "China", "nerd", "[calm] Sixty-five million. [pause] And that's with the visa queue.",
  "65M. And that's with the visa queue 🇨🇳")
b("o46", 8, "Italy", "genie", "[outraged] Sixty-four point five! [pause] I lose to China by one million tourists!",
  "64.5M! I lose by one million?! 🇮🇹")
b("o47", 8, "Admin", "Admin", "[deadpan] One point two million. [pause] Italy, out.",
  "1.2 million. Italy, out.")
b("o48", 8, "United States", "host", "[confident] Seventy-nine million. [pause] Nobody beats that.",
  "79M. Nobody beats that 🇺🇸")
b("o49", 8, "Admin", "Admin", "[deadpan] France does.", "France does.")
b("o50", 8, "Spain", "jess", "[playful] Eighty-three and a half million. [pause] I'm coming for you, France.",
  "83.5M. I'm coming for you, France 🇪🇸")
b("o51", 8, "France", "grump", "[smug] Ninety point nine million. [pause] Sit down, Spain. Sit down, America.",
  "90.9M. Sit down, Spain. Sit down, America 🇫🇷")
b("o52", 8, "Admin", "Admin", "[deadpan] Ninety point nine million tourists. [pause] And every one of them thinks they're the only one in Paris.",
  "90.9M tourists. Each one thinks they're the only one in Paris 🥐", win=True)
b("o53", 8, "Admin", "Admin", "[deadpan] France keeps the crown. [pause] Now. That maths I promised.",
  "France keeps the crown 👑 Now, the maths.", crown=True)

# ---------------- Bonus: tourists per resident
b("o54", 8, "Admin", "Admin", "[deadpan] Tourists per resident. [pause] The places where the tourists outnumber the people.",
  "Tourists per resident. Where tourists outnumber people.")
b("o55", 8, "Andorra", "genie", "[triumphant] Thirty-seven point seven! [pause] Thirty-seven tourists for every single Andorran.",
  "37.7 tourists for every Andorran 🤯")
b("o56", 8, "Admin", "Admin", "[deadpan] Three million tourists. Eighty thousand people. [pause] Andorra takes this one.",
  "3M tourists. 80,000 people. Andorra takes it.", crown2=True)
b("o57", 8, "Monaco", "nerd", "[smug] Nine point four per Monegasque. [pause] But nobody can afford the hotel.",
  "9.4 per Monegasque. Nobody can afford the hotel 💶")
b("o58", 8, "Iceland", "jess", "[wry] Five tourists per Icelander. [pause] We feel it in the hot water.",
  "5 tourists per Icelander. We feel it in the hot water ♨️")
b("o59", 8, "Croatia", "aussie", "[cheerful] Four and a half per Croatian. [pause] We're not crowded. We're popular.",
  "4.5 per Croatian. We're not crowded, we're popular 😎")
b("o60", 8, "Admin", "Admin", "[deadpan] France has ninety-one million tourists and still loses this one. [pause] Where did YOUR country go out? Tell me in the comments.",
  "91M tourists, still loses this one. Where did YOUR country go out? 👇")

json.dump(dict(voices=V, voice_ids=VID, model="eleven_v4", beats=B),
          open("data/chat_tour/script.json", "w"), indent=1, ensure_ascii=False)

voiced = [x for x in B if x.get("v")]
chars = sum(len(x["text"]) for x in voiced)
print("beats", len(B), "voiced", len(voiced), "chars", chars, "est credits", round(chars * 0.64))
