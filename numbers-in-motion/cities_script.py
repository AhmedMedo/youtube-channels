"""Script (beats) for 'Smaller Than a City? You're OUT' -- Only 1 Survives, cities episode (22 Dec 2026).

Each round a capital city joins the chat and kicks out every country with fewer people. From round 9 the
biggest capitals team up ("Capitals United"). Written to DIALOGUE_RULES.md: topic + first knockout in the first
12 s, no [pause] tags, one number per line, a removed country reacts first after every sweep, no counting lines.
Running gags: (1) cities are characters that join the chat (one villain voice for all of them);
(2) Egypt trusts Cairo ("she'd never hurt us") until Cairo's team kicks Egypt out in round 9;
(3) Monaco is kicked out by Monaco (the city spills into France), called back at the end.
Numbers: data/chat_cities/rounds.json (UN WUP 2025 capital cities; UN WPP 2024 countries, mid-2025).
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
CITY = "grump"  # every city speaks with the same villain voice


def b(id, r, who, v, text, screen, **kw):
    d = dict(id=id, r=r, who=who, v=v, text=text, screen=screen)
    d.update(kw)
    B.append(d)


def c(id, r, who, text, screen, **kw):          # a city talks
    b(id, r, who, CITY, text, screen, city=True, **kw)


def sys(id, r, text, **kw):
    b(id, r, "System", None, "", text, kind="sys", **kw)


def notif(id, r, title, text):
    b(id, r, "Notif", None, "", text, title=title, kind="notif")


def join(id, r, city, **kw):
    sys(id, r, f"{city} 🏙️ joined the group", **kw)


# ---------------- Intro + round 1: Monaco (57,100)
b("x1", 0, "Admin", "Admin", "[calm] One hundred ninety-three countries. Every round, a capital city joins. Fewer people than the city? You're out.",
  "193 countries. Every round a capital city joins. Fewer people than that city? You're OUT.", explain=True)
join("j1", 0, "Monaco", fast=True)  # keeps the first knockout inside 12 s
b("r1a", 0, "Admin", "Admin", "[firm] Rule one. Smaller than Monaco? Out.", "Rule 1: Smaller than Monaco (57,100)? Out.")
b("o1", 0, "Monaco", "nerd", "[outraged] Kicked out by Monaco?! We ARE Monaco!", "Kicked out… by MONACO?! We ARE Monaco! 😳")
b("o2", 0, "Admin", "Admin", "[dry] Your city spills into France. You don't.", "Your city spills into France. You don't 🇫🇷")
b("o3", 0, "Liechtenstein", "dude", "[sighs] We lost to a casino.", "We lost to a CASINO 🎰")
b("o4", 0, "Dominica", "aussie", "[relieved] Still in! By eight thousand eight hundred people!", "Still in! By 8,800 people 😅")
b("o5", 0, "Egypt", "host", "[relaxed] Relax, everyone. Cairo is our capital. She'd never hurt us.", "Relax. Cairo is OUR capital. She'd never hurt us 😌")

# ---------------- Round 2: Doha (2.19M)
join("j2", 1, "Doha")
b("r2a", 1, "Admin", "Admin", "[firm] Rule two. Smaller than Doha? Out.", "Rule 2: Smaller than Doha (2.19M)? Out.")
b("o6", 1, "Slovenia", "jess", "[shocked] Out by seventy-six thousand?!", "Out by 76,000?! 😩")
c("o7", 1, "Doha", "[smug] Nothing personal. My air conditioning is bigger than your country.", "Nothing personal. My AC is bigger than your country ❄️")
b("o8", 1, "Qatar", "genie", "[nervous] Proud of you, Doha. Now please stop growing.", "Proud of you, Doha. Now please stop growing 😬")

# ---------------- Round 3: Riyadh (6.92M)
join("j3", 2, "Riyadh")
b("r3a", 2, "Admin", "Admin", "[firm] Rule three. Smaller than Riyadh? Out.", "Rule 3: Smaller than Riyadh (6.92M)? Out.")
b("o9", 2, "Bulgaria", "nerd", "[sad] A whole country. Smaller than one city.", "A whole country… smaller than ONE city 😭")
b("o10", 2, "Paraguay", "dude", "[excited] Ninety-six thousand ahead! Paraguay lives!", "Ahead by 96,000! Paraguay lives! 🙌")
notif("n1", 2, "Riyadh 🏙️ · Traffic", "6.9 million people. One road. Good luck 🚗")

# ---------------- Round 4: London (10.42M)
join("j4", 3, "London")
b("r4a", 3, "Admin", "Admin", "[firm] Rule four. Smaller than London? Out.", "Rule 4: Smaller than London (10.42M)? Out.")
b("o11", 3, "Portugal", "jess", "[devastated] Out by forty-five hundred people!", "Out by 4,569 people!! 😭")
b("o12", 3, "Admin", "Admin", "[sympathetic] That's one cruise ship.", "That's ONE cruise ship 🚢")
c("o13", 3, "London", "[polite] Terribly sorry, Portugal. Cup of tea?", "Terribly sorry, Portugal. Cup of tea? ☕")
b("o14", 3, "Greece", "host", "[outraged] We gave you democracy! This is the thanks?", "We gave you DEMOCRACY. This is the thanks? 🏛️")

# ---------------- Round 5: Moscow (14.52M)
join("j5", 4, "Moscow")
b("r5a", 4, "Admin", "Admin", "[firm] Rule five. Smaller than Moscow? Out.", "Rule 5: Smaller than Moscow (14.52M)? Out.")
b("o15", 4, "Burundi", "dude", "[groans] Fourteen point four. So close.", "14.39M. So close 😩")
b("o16", 4, "Rwanda", "aussie", "[cheering] Forty-four thousand ahead! We're alive!", "Ahead by 44,000! We're alive! 🙌")
b("o17", 4, "Admin", "Admin", "[amused] Rwanda survives by one football stadium.", "Rwanda survives by one stadium 🏟️")
b("o18", 4, "Egypt", "host", "[confident] Cairo's next, right? She's on our side.", "Cairo is next, right? She's on OUR side 😎")

# ---------------- Round 6: Cairo (25.57M)
join("j6", 5, "Cairo")
c("o19", 5, "Cairo", "[booming] Hello, habibi. Twenty-five and a half million. Who's first?", "Hello habibi 👋 25.6 million. Who's first?")
b("r6a", 5, "Admin", "Admin", "[firm] Rule six. Smaller than Cairo? Out.", "Rule 6: Smaller than Cairo (25.57M)? Out.")
b("o20", 5, "Mali", "nerd", "[sad] One city beat our whole country.", "One city beat our WHOLE country 😭")
b("o21", 5, "Syria", "jess", "[breathless] Still in! By fifty-four thousand!", "Still in! By 54,000 😮‍💨")
b("o22", 5, "Australia", "aussie", "[proud] A whole continent, and we beat Cairo by one point four million!", "A whole CONTINENT… and we beat Cairo by 1.4M 🦘")
b("o23", 5, "Egypt", "host", "[smug] See? Cairo only hurts other people.", "See? Cairo only hurts OTHER people 😌")
b("o24", 5, "Admin", "Admin", "[ominous] Enjoy it while it lasts.", "Enjoy it while it lasts.")

# ---------------- Round 7: Tokyo (33.41M)
join("j7", 6, "Tokyo")
b("r7a", 6, "Admin", "Admin", "[firm] Rule seven. Smaller than Tokyo? Out.", "Rule 7: Smaller than Tokyo (33.41M)? Out.")
b("o25", 6, "Madagascar", "dude", "[sighs] Out to Tokyo. At least the train was on time.", "Out to Tokyo. At least the train was on time 🚄")
b("o26", 6, "Peru", "jess", "[teasing] Still in! Saudi, you're behind me!", "Still in! Saudi, you're BEHIND me 🦙")
b("o27", 6, "Saudi Arabia", "nerd", "[annoyed] By ten thousand people. Relax.", "By 10,000 people. Relax 🐪")

# ---------------- Round 8: Jakarta (41.91M)
join("j8", 7, "Jakarta")
b("r8a", 7, "Admin", "Admin", "[firm] Rule eight. Smaller than Jakarta? Out.", "Rule 8: Smaller than Jakarta (41.91M)? Out.")
b("o28", 7, "Canada", "dude", "[apologetic] Second biggest country on Earth. Out to one city. Sorry.", "2nd biggest country on Earth. Out to ONE city. Sorry 🍁")
c("o29", 7, "Jakarta", "[proud] Forty-two million. Biggest city on the planet.", "41.9 million. Biggest city on the planet 🌏")
b("o30", 7, "Admin", "Admin", "[calm] New UN count. Tokyo dropped to third.", "New UN count: Jakarta #1, Dhaka #2, Tokyo #3 📉")
b("o31", 7, "Yemen", "nerd", "[annoyed] Out by a hundred forty thousand. Rude.", "Out by 140,000. Rude 😤")
sys("j9", 7, "Jakarta created the group “Capitals United 🏙️”")
notif("n2", 7, "Capitals United 🏙️ · 5 members", "Jakarta added Dhaka, Tokyo, New Delhi and Cairo")
b("o32", 7, "Egypt", "host", "[worried] Cairo, why are you in that group?", "Cairo… why are YOU in that group? 😰")

# ---------------- Round 9: top 5 capitals together (167.7M)
b("r9a", 8, "Admin", "Admin", "[firm] Rule nine. Smaller than the top five capitals together? Out.",
  "Rule 9: Smaller than the top 5 capitals together (167.7M)? Out.")
b("o33", 8, "Egypt", "host", "[betrayed] Cairo! You kicked out your own country!", "CAIRO! You kicked out your OWN country! 💔")
c("o34", 8, "Cairo", "[shrugs] Sorry, habibi. It's just maths.", "Sorry habibi. It's just maths 🤷")
b("o35", 8, "Japan", "nerd", "[quietly] Tokyo did the same to us.", "Tokyo did the same to us 🗾")
b("o36", 8, "Russia", "dude", "[stunned] Biggest country on Earth. Out to five cities.", "Biggest country on Earth… out to 5 cities 🐻")
b("o37", 8, "Bangladesh", "jess", "[gleeful] Dhaka's on their team, and we're still in!", "Dhaka is on THEIR team… and we're still in! 🇧🇩")
b("o38", 8, "Admin", "Admin", "[dry] By eight million. Don't push it.", "By 8 million. Don't push it.")

# ---------------- Round 10: top 10 capitals (267.9M)
notif("n3", 9, "Capitals United 🏙️ · 10 members", "Manila, Seoul, Bangkok, Mexico City and Beijing joined")
b("r10a", 9, "Admin", "Admin", "[firm] Rule ten. Smaller than the top ten capitals? Out.",
  "Rule 10: Smaller than the top 10 capitals together (267.9M)? Out.")
b("o39", 9, "Brazil", "host", "[shocked] Two hundred twelve million, and we're out?!", "212 MILLION and we're out?! 😱")
b("o40", 9, "Pakistan", "nerd", "[sighs] Two fifty-five million. Still not enough.", "255 million. Still not enough 😩")
b("o41", 9, "Indonesia", "aussie", "[smug] Jakarta is their captain, and I'm still in.", "Jakarta is their CAPTAIN… and I'm still in 😏")

# ---------------- Round 11: top 20 capitals (377.3M)
notif("n4", 10, "Capitals United 🏙️ · 20 members", "London, Paris, Moscow and 7 more joined")
b("r11a", 10, "Admin", "Admin", "[firm] Rule eleven. Smaller than the top twenty capitals? Out.",
  "Rule 11: Smaller than the top 20 capitals together (377.3M)? Out.")
b("o42", 10, "United States", "host", "[outraged] Three hundred forty-seven million! We're America!", "347 MILLION! We're AMERICA! 🦅")
b("o43", 10, "Admin", "Admin", "[firm] Short by thirty million. Out.", "Short by 30 million. Out.")
b("o44", 10, "United States", "host", "[panicked] Washington! Help us!", "Washington! HELP us!")
c("o45", 10, "Washington", "[sheepish] I'm three million people. I can't help.", "I'm 3.3 million people. I can't help 😅")
b("o46", 10, "Indonesia", "aussie", "[betrayed] Jakarta. After everything.", "Jakarta… after everything? 💔")

# ---------------- Final: India vs China
b("f1", 11, "Admin", "Admin", "[dramatic] Final round. India against China. No city can touch you. Most people wins.",
  "FINAL: India vs China. Most people wins.")
b("o47", 11, "China", "dude", "[proud] One point four one billion. Number one for centuries.", "1.416 BILLION. Number one for centuries 🐉")
b("o48", 11, "India", "genie", "[cool] One point four six billion. Not anymore.", "1.464 BILLION. Not anymore 😎")
b("o49", 11, "Admin", "Admin", "[stunned] India wins by forty-eight million. More than a whole Jakarta.",
  "India wins by 47.8 million. More than a whole Jakarta 🤯", win=True)
b("o50", 11, "Admin", "Admin", "[calm] The crown goes to India.", "The crown goes to India 👑", crown=True)
c("o51", 11, "Jakarta", "[grumbling] Fine. I'm still growing.", "Fine. I'm still growing 😤")
b("o52", 11, "Monaco", "nerd", "[cheerful] At least I'm not the only one beaten by my own city.", "At least I'm not the only one beaten by my own city 🙃")
b("o53", 11, "Egypt", "host", "[sulking] Don't. Talk. To me.", "Don't. Talk. To me 💔")
b("o54", 11, "Admin", "Admin", "[warm] Which city would beat YOUR country? Tell me in the comments.",
  "Which city would beat YOUR country? Tell me in the comments 👇")

json.dump(dict(voices=V, voice_ids=VID, model="eleven_v4", beats=B),
          open("data/chat_cities/script.json", "w"), indent=1, ensure_ascii=False)
voiced = [x for x in B if x.get("v")]
adm = [x for x in voiced if x["who"] == "Admin"]
print(len(B), "beats,", len(voiced), "voiced,", len(adm), "Admin", f"({100 * len(adm) / len(voiced):.0f}%)",
      sum(len(x["text"]) for x in voiced), "chars")
