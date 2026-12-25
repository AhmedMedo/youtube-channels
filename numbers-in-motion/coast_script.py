"""Script (beats) for 'No Beach? You're OUT' -- Only 1 Survives, coastline episode (26 Dec 2026).

One bar, the length of your coastline, and it grows every round. Written to DIALOGUE_RULES.md: topic + first knockout in
the first 12 s, no [pause] tags, one number per line, a removed country reacts first after every sweep, no counting lines.
Running gags: (1) So Close, the group for countries that miss the bar by a few km (Kuwait starts it, 1 km short);
(2) Canada is still counting its islands and keeps apologising; (3) Kazakhstan and the Caspian "Sea".
Numbers: data/chat_coast/rounds.json (CIA World Factbook, last edition).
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


def sys(id, r, text, **kw):
    b(id, r, "System", None, "", text, kind="sys", **kw)


def notif(id, r, title, text):
    b(id, r, "Notif", None, "", text, title=title, kind="notif")


def rule(n, voice, km):
    b(f"r{n}a", n - 1, "Admin", "Admin", f"[firm] Rule {voice}", f"Rule {n}: {km} Out.")


# ---------------- Intro + round 1: no beach at all
b("x1", 0, "Admin", "Admin", "[calm] One hundred ninety-three countries. One bar: your coastline. It grows every round. Too short? You're out.",
  "193 countries. One bar: your coastline. It grows every round. Too short? You're OUT.", explain=True)
rule(1, "one. No beach? Out.", "No beach at all?")
b("o1", 0, "Bolivia", "genie", "[outraged] No beach? We have a navy!", "No beach?! But we have a NAVY! ⚓")
b("o2", 0, "Admin", "Admin", "[dry] On a lake.", "On a lake.")
b("o3", 0, "Switzerland", "nerd", "[offended] We won the world's most famous sailing race. Twice!", "We won the world's most famous SAILING race. Twice! ⛵")
b("o4", 0, "Kazakhstan", "host", "[pleading] Wait! The Caspian Sea! It says sea!", "Wait! The Caspian SEA! It literally says SEA! 🌊")
b("o5", 0, "Admin", "Admin", "[flat] Also a lake.", "Also a lake.")
b("o6", 0, "Canada", "dude", "[polite] Sorry, how do I measure mine? There are a lot of islands.", "Sorry, how do I measure mine? There are a LOT of islands 🍁")

# ---------------- Round 2: under 100 km
rule(2, "two. Under one hundred kilometers? Out.", "Under 100 km?")
b("o7", 1, "DR Congo", "grump", "[stunned] Giant country. Thirty-seven kilometers of beach.", "GIANT country. 37 km of beach 😭")
b("o8", 1, "Monaco", "nerd", "[snooty] Four kilometers. But look at the yachts.", "4 km. But LOOK at the yachts 🛥️")
b("o9", 1, "Egypt", "host", "[relaxed] Relax, everyone. I have two seas.", "Relax, everyone. I have TWO seas 😎")

# ---------------- Round 3: under 500 km
rule(3, "three. Under five hundred? Out.", "Under 500 km?")
b("o10", 2, "Kuwait", "dude", "[screaming] Four ninety-nine?! Out by one kilometer?!", "499 km?! Out by ONE kilometer?! 😭")
b("o11", 2, "Admin", "Admin", "[dry] Should've brought a shovel.", "Should've brought a shovel.")
b("o12", 2, "Latvia", "jess", "[sad] I missed by two. Nobody's crying for me.", "I missed by 2. Nobody's crying for ME 🥲")
sys("s1", 2, "Kuwait created the group “So Close 💔”")
b("o13", 2, "Netherlands", "genie", "[offended] We literally build land out of the sea!", "We literally BUILD land out of the sea! 🧱")

# ---------------- Round 4: under 1,000 km
rule(4, "four. Under one thousand? Out.", "Under 1,000 km?")
b("o14", 3, "Algeria", "grump", "[furious] Biggest country in Africa! Out by two kilometers!", "Biggest country in AFRICA! Out by 2 kilometers! 😤")
b("o15", 3, "Kuwait", "dude", "[warm] Come in. We have tissues.", "Come in. We have tissues 🤧")
b("o16", 3, "Maldives", "jess", "[confused] But we're only beach. That's all we are.", "But we're ONLY beach. That's all we ARE 🏝️")
b("o17", 3, "Canada", "dude", "[focused] Sorry, still counting. Island four thousand.", "Sorry, still counting. Island 4,000 🍁")

# ---------------- Round 5: under 2,500 km
rule(5, "five. Under twenty-five hundred? Out.", "Under 2,500 km?")
b("o18", 4, "Egypt", "host", "[heartbroken] Two seas! And I'm fifty kilometers short?!", "TWO seas! And I'm 50 km short?! 💔")
b("o19", 4, "Admin", "Admin", "[dry] Should've brought three.", "Should've brought three.")
b("o20", 4, "North Korea", "grump", "[cold] Five kilometers short. Nobody saw that.", "5 km short. Nobody saw that 😐")
b("o21", 4, "South Korea", "jess", "[teasing] We saw it.", "We saw it 👀")
b("o22", 4, "United Arab Emirates", "genie", "[exasperated] I built an island shaped like a palm tree!", "I BUILT an island shaped like a PALM TREE! 🌴")
notif("n1", 4, "So Close 💔 · 5 members", "Kuwait added Egypt and North Korea")
b("o23", 4, "Kazakhstan", "host", "[hopeful] And if the Caspian counted?", "And if the Caspian counted? 🥺")
b("o24", 4, "Admin", "Admin", "[calm] Eighteen ninety-four kilometers. Still out.", "1,894 km. Still out.")

# ---------------- Round 6: under 5,000 km
rule(6, "six. Under five thousand? Out.", "Under 5,000 km?")
b("o25", 5, "Argentina", "nerd", "[outraged] Eleven kilometers short?! Check the V A R!", "11 km short?! Check the VAR! ⚽")
b("o26", 5, "Spain", "genie", "[shocked] Hold on. Croatia is still in?!", "Hold on. CROATIA is still in?! 😳")
b("o27", 5, "Croatia", "jess", "[breezy] A thousand islands, darling.", "A thousand islands, darling 💅")

# ---------------- Round 7: under 7,000 km
rule(7, "seven. Under seven thousand? Out.", "Under 7,000 km?")
b("o28", 6, "Chile", "dude", "[desperate] I'm basically a coast with a country attached!", "I'm basically a COAST with a country attached! 😩")
b("o29", 6, "India", "genie", "[nervous] Mine is seven thousand. Exactly.", "Mine is 7,000. EXACTLY 7,000 😰")
b("o30", 6, "Admin", "Admin", "[suspicious] Not under. You stay.", "Not under. You stay 🤨")

# ---------------- Round 8: under 10,000 km
rule(8, "eight. Under ten thousand? Out.", "Under 10,000 km?")
b("o31", 7, "India", "genie", "[sighs] That was a very short party.", "That was a very short party 🎈")
b("o32", 7, "Brazil", "host", "[stunned] Copacabana is out?! Copacabana?!", "COPACABANA is out?! COPACABANA?! 🏖️")
b("o33", 7, "Denmark", "jess", "[sweetly] I'm tiny, and I almost matched you.", "I'm TINY, and I almost matched you 😇")
b("o34", 7, "Canada", "dude", "[tired] Island nineteen thousand. Sorry. Keep going.", "Island 19,000. Sorry. Keep going 🍁")

# ---------------- Round 9: under 15,000 km
rule(9, "nine. Under fifteen thousand? Out.", "Under 15,000 km?")
b("o35", 8, "United Kingdom", "jess", "[polite] We used to rule the waves.", "We used to RULE the waves 🌊")
b("o36", 8, "China", "grump", "[dry] Used to.", "Used to 🍵")
b("o37", 8, "New Zealand", "aussie", "[cheering] Still in! Now put us on the map!", "Still in! Now put us ON THE MAP! 🗺️")

# ---------------- Round 10: under 20,000 km
rule(10, "ten. Under twenty thousand? Out.", "Under 20,000 km?")
b("o38", 9, "United States", "host", "[outraged] Seventy-six kilometers short?! Do you know who I am?!", "76 km short?! Do you know who I AM?! 🦅")
b("o39", 9, "Kuwait", "dude", "[warm] Shh. Take a tissue.", "Shh. Take a tissue 🤧")
notif("n2", 9, "So Close 💔 · 7 members", "Kuwait added United States")
b("o40", 9, "New Zealand", "aussie", "[sighs] And we're off the map again.", "And we're off the map again 🫥")

# ---------------- Round 11: under 40,000 km
rule(11, "eleven. Under forty thousand? Out.", "Under 40,000 km?")
b("o41", 10, "Australia", "aussie", "[gobsmacked] Mate! We are the beach!", "Mate! We ARE the beach! 🏄")
b("o42", 10, "Russia", "grump", "[growling] Biggest country on Earth. My beaches are ice.", "Biggest country on Earth. My beaches are ICE 🧊")
b("o43", 10, "Admin", "Admin", "[surprised] Norway? How are you still here?", "Norway?? How are YOU still here? 🤔")
b("o44", 10, "Norway", "nerd", "[smug] Fjords. It's basically a cheat code.", "Fjords. It's basically a cheat code 😏")

# ---------------- Final: Canada, Norway, Indonesia
b("f1", 11, "Admin", "Admin", "[dramatic] Final round. Three left. Longest coastline wins.", "FINAL: Three left. Longest coastline wins.")
b("o45", 11, "Indonesia", "aussie", "[confident] Fifty-four thousand kilometers.", "54,716 km 😎", reveal=True)
b("o46", 11, "Norway", "nerd", "[smug] Cute. Eighty-three thousand.", "Cute. 83,281 km 😏", reveal=True)
b("o47", 11, "Admin", "Admin", "[curious] Canada? Finished counting?", "Canada? Finished counting?")
b("o48", 11, "Canada", "dude", "[quiet] Sorry. Two hundred and two thousand.", "Sorry… 202,080 km 🍁", reveal=True)
b("o49", 11, "Norway", "nerd", "[panicking] Indonesia! Russia! Add yours to mine!", "Indonesia! Russia! Add yours to MINE! 😱", stack=True)
b("o50", 11, "Admin", "Admin", "[stunned] Three countries together, and Canada still wins!", "Three countries together: 175,650 km. And Canada STILL wins 🤯", win=True)
b("o51", 11, "Admin", "Admin", "[calm] By more than a whole Australia.", "By more than a whole AUSTRALIA 👑", crown=True)
b("o52", 11, "Canada", "dude", "[apologetic] Sorry, everyone. I just found one more island.", "Sorry, everyone. I just found one more island 🍁")
b("o53", 11, "Kazakhstan", "host", "[hopeful] So, about the Caspian.", "So… about the Caspian 🥺")
b("o54", 11, "Admin", "Admin", "[flat] No.", "No.")
b("o55", 11, "Admin", "Admin", "[warm] How far are you from a beach? Tell me in the comments.", "How far are YOU from a beach? Tell me in the comments 👇")

json.dump(dict(voices=V, voice_ids=VID, model="eleven_v4", beats=B),
          open("data/chat_coast/script.json", "w"), indent=1, ensure_ascii=False)
voiced = [x for x in B if x.get("v")]
adm = [x for x in voiced if x["who"] == "Admin"]
print(len(B), "beats,", len(voiced), "voiced,", len(adm), "Admin", f"({100 * len(adm) / len(voiced):.0f}%)",
      sum(len(x["text"]) for x in voiced), "chars")
