"""Script (beats) for 'Too Short? You're OUT' -- the height group chat (19 Dec 2026).

Same cast and voice ids as heat / tourism. Two new things this episode:
  1. Running mystery: the chat keeps asking how tall the Admin is. He dodges every round,
     gets more defensive, and in the end admits 1.63 m (he'd have been out in round 4),
     leaves the group and joins the losers' group. The Netherlands becomes admin.
  2. "Short Kings 👑": the eliminated countries start their own group in round 2. It shows up
     as phone notifications that grow every round, until it is bigger than the main chat.
Tone: the Admin is no longer flat deadpan; he's touchy about height and it shows.

Numbers: data/chat_height/rounds.json (NCD-RisC, eLife 2016: mean height at 18 of people born
in 1996; score = average of men and women).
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


def sys(id, r, text):
    b(id, r, "System", None, "", text, kind="sys")


def notif(id, r, title, text):
    b(id, r, "Notif", None, "", text, title=title, kind="notif")


NL, LV = "Netherlands", "Latvia"

# ---------------- Intro: explain the game (intro card stays up), then round 1: no data (4 out)
b("x1", 0, "Admin", "Admin", "[calm] One hundred ninety-three countries. One bar: average height. [pause] It goes up every round. Below it? You're out.",
  "193 countries. One bar: average height. It rises every round. Below it? Out.", explain=True)
b("o1", 0, NL, "genie", "[laughs] Finally. A game I was born for.", "Finally. A game I was born for 😏")
b("o2", 0, LV, "jess", "[sweetly] Born for it? [pause] We'll see.", "Born for it? We'll see 🙂")
b("r1a", 0, "Admin", "Admin", "[firm] Rule one. No height on record? [pause] Out.", "Rule 1: No height on record? Out.")
b("o3", 0, "South Sudan", "host", "[outraged] No record?! [pause] We're famous for being tall!", "No record?! We're FAMOUS for being tall!")
b("o4", 0, "Admin", "Admin", "[firm] Famous isn't a number. [pause] Out.", "Famous isn't a number. Out.")
b("o5", 0, "Monaco", "nerd", "[smug] We were never measured. [pause] We were appraised.", "We were never measured. We were appraised 💎")
b("o6", 0, "Admin", "Admin", "[calm] Four out. One hundred eighty-nine left.", "4 out. 189 left.")
b("o7", 0, NL, "genie", "[curious] Quick question, Admin. [pause] How tall are YOU?", "Quick question, Admin. How tall are YOU? 👀")
b("o8", 0, "Admin", "Admin", "[short pause] [firm] Irrelevant. Next rule.", "Irrelevant. Next rule.")

# ---------------- Round 2: under 158 cm (9 out)
b("r2a", 1, "Admin", "Admin", "[firm] Rule two. Under one hundred fifty-eight centimetres? [pause] Out.", "Rule 2: Under 158 cm? Out.")
b("o9", 1, "Timor-Leste", "dude", "[cheerful] One fifty-five and a half. [pause] Small country, small people. It's on brand.",
  "155.5 cm. Small country, small people. On brand 😌")
b("o10", 1, "Bangladesh", "nerd", "[sighs] One fifty-seven point three. [pause] Out by seven millimetres.", "157.3 cm. Out by 7 millimetres 😩")
b("o11", 1, "Admin", "Admin", "[sympathetic] Seven millimetres. [pause] You lost to a pea.", "7 mm. You lost to a pea 🫛")
b("o12", 1, "Admin", "Admin", "[calm] Nine out. One hundred eighty left.", "9 out. 180 left.")
sys("o13", 1, "Bangladesh created the group “Short Kings 👑”")

# ---------------- Round 3: under 162 cm (41 out)
b("r3a", 2, "Admin", "Admin", "[firm] Rule three. Under one sixty-two? [pause] Out.", "Rule 3: Under 162 cm? Out.")
b("o14", 2, "India", "host", "[cheerful] One fifty-eight point eight. [pause] One point four billion people, and nobody reaches the top shelf.",
  "158.8 cm. 1.4 billion people. Nobody reaches the top shelf")
b("o15", 2, "Saudi Arabia", "grump", "[confident] One sixty-one point eight. [pause] I'll stand on an oil barrel.", "161.8 cm. I'll stand on an oil barrel 🛢️")
b("o16", 2, "Admin", "Admin", "[firm] No barrels. [pause] Out.", "No barrels. Out.")
b("o17", 2, "Egypt", "host", "[nervous] One sixty-two point zero zero five. [pause] Am I... still here?", "162.005 cm. Am I... still here? 😰")
b("o18", 2, "Admin", "Admin", "[surprised] Egypt survives. [pause] By five hundredths of a millimetre.", "Egypt survives. By 0.05 millimetres 🤏")
b("o19", 2, "Admin", "Admin", "[calm] Forty-one out. One thirty-nine left.", "41 out. 139 left.")
notif("o20", 2, "Short Kings 👑 · 50 members", "Philippines: snacks are on the low shelf 🍪")
b("o21", 2, NL, "genie", "[teasing] Admin. [pause] Seriously. How tall are you?", "Admin. Seriously. How tall are you? 📏")
b("o22", 2, "Admin", "Admin", "[defensive] Tall enough to run this chat.", "Tall enough to run this chat.")

# ---------------- Round 4: under 165 cm (52 out)
b("r4a", 3, "Admin", "Admin", "[firm] Rule four. Under one sixty-five? [pause] Out.", "Rule 4: Under 165 cm? Out.")
b("o23", 3, "Egypt", "host", "[pleading] It was half a hair, Admin! [pause] Let me keep it!", "It was half a hair! Let me keep it! 🙏")
b("o24", 3, "Admin", "Admin", "[firm] One sixty-two is under one sixty-five. [pause] Out.", "162 is under 165. Out.")
b("o25", 3, "Japan", "nerd", "[calm] One sixty-four point six. [pause] We're not short. We're compact.", "164.6 cm. We're not short. We're compact 🍱")
b("o26", 3, "Qatar", "host", "[shocked] One sixty-four point nine three. [pause] Same as Jordan!", "164.93 cm. Same as Jordan!")
b("o27", 3, "Jordan", "aussie", "[cheerful] Twins! [pause] Out together!", "Twins! Out together! 👯")
b("o28", 3, "China", "grump", "[surprised] One sixty-five point eight. [pause] We survive?", "165.8 cm. We survive? 😮")
b("o29", 3, "Admin", "Admin", "[firm] By eight millimetres. [pause] Don't celebrate.", "By 8 mm. Don't celebrate.")
b("o30", 3, "Admin", "Admin", "[calm] Fifty-two out. Eighty-seven left.", "52 out. 87 left.")
sys("o31", 3, "Egypt joined “Short Kings 👑”")

# ---------------- Round 5: under 168 cm (34 out)
b("r5a", 4, "Admin", "Admin", "[firm] Rule five. Under one sixty-eight? [pause] Out.", "Rule 5: Under 168 cm? Out.")
b("o32", 4, "Brazil", "host", "[confident] One sixty-seven point two. [pause] Samba makes us look taller.", "167.2 cm. Samba makes us look taller 💃")
b("o33", 4, "Admin", "Admin", "[firm] Not to a ruler. [pause] Out.", "Not to a ruler. Out.")
b("o34", 4, "Portugal", "jess", "[shocked] One sixty-seven point nine nine?!", "167.99 cm?!")
b("o35", 4, "Admin", "Admin", "[wincing] Out by one tenth of a millimetre. [pause] That's an actual hair.", "Out by 0.1 mm. That's an actual hair 🧑‍🦲")
b("o36", 4, "Admin", "Admin", "[calm] Thirty-four out. Fifty-three left.", "34 out. 53 left.")
b("o37", 4, NL, "genie", "[playful] Admin, stand next to the door frame. [pause] For science.", "Admin, stand next to the door frame. For science 🚪")
b("o38", 4, "Admin", "Admin", "[annoyed] I'm sitting. [pause] Admins sit.", "I'm sitting. Admins sit.")

# ---------------- Round 6: under 171 cm (22 out)
b("r6a", 5, "Admin", "Admin", "[firm] Rule six. Under one seventy-one? [pause] Out.", "Rule 6: Under 171 cm? Out.")
b("o39", 5, "United States", "host", "[confident] One seventy point three. [pause] Or five foot seven. Sounds taller.", "170.3 cm. Or 5'7\". Sounds taller 🦅")
b("o40", 5, "Admin", "Admin", "[firm] It doesn't. [pause] Out.", "It doesn't. Out.")
b("o41", 5, "Poland", "grump", "[smug] One seventy point nine six. [pause] I beat Britain by a tenth of a millimetre.", "170.96 cm. I beat Britain by 0.1 mm 😏")
b("o42", 5, "United Kingdom", "jess", "[dry] Lovely. [pause] We're both out.", "Lovely. We're both out ☕")
b("o43", 5, "Canada", "dude", "[nervous] One seventy-one point zero zero one. [pause] Sorry. Am I in?", "171.001 cm. Sorry. Am I in? 🥺")
b("o44", 5, "Admin", "Admin", "[disbelief] Canada survives by one hundredth of a millimetre.", "Canada survives by 0.01 mm 😳")
b("o45", 5, "Admin", "Admin", "[calm] Twenty-two out. Thirty-one left.", "22 out. 31 left.")
notif("o46", 5, "Short Kings 👑 · 162 members", "USA: we're bigger than the tall chat now 😎")

# ---------------- Round 7: under 174 cm (25 out)
b("r7a", 6, "Admin", "Admin", "[firm] Rule seven. Under one seventy-four? [pause] Out.", "Rule 7: Under 174 cm? Out.")
b("o47", 6, "Canada", "dude", "[apologetic] I know, I know. Sorry.", "I know, I know. Sorry 🍁")
b("o48", 6, "Admin", "Admin", "[sympathetic] Great run, Canada. [pause] One hundredth of a millimetre long.", "Great run. 0.01 mm long.")
b("o49", 6, "Germany", "grump", "[frustrated] One seventy-two point nine. [pause] Engineering cannot fix this.", "172.9 cm. Engineering can't fix this 🔧")
b("o50", 6, "Australia", "aussie", "[cheerful] One seventy-two and a half. [pause] Upside down, we're taller!", "172.5 cm. Upside down we're taller! 🦘")
b("o51", 6, "Admin", "Admin", "[firm] Upside down, you're out.", "Upside down, you're out.")
b("o52", 6, "Belgium", "nerd", "[outraged] Our men are the second tallest on Earth!", "Our men are the 2nd tallest on Earth!")
b("o53", 6, "Admin", "Admin", "[firm] Your average isn't. [pause] Twenty-five out. Six left.", "Your average isn't. 25 out. 6 left.")

# ---------------- Round 8: under 175.5 cm (4 out)
b("r8a", 7, "Admin", "Admin", "[firm] Rule eight. Under one seventy-five and a half? [pause] Out.", "Rule 8: Under 175.5 cm? Out.")
b("o54", 7, "Denmark", "jess", "[dry] One seventy-four point three. [pause] Tall and happy. Apparently you get one.", "174.3 cm. Tall AND happy? Pick one, apparently 🇩🇰")
b("o55", 7, "Estonia", "aussie", "[shocked] One seventy-five point one! [pause] So close!", "175.1 cm! So close!")
b("o56", 7, "Admin", "Admin", "[calm] Four millimetres close. [pause] Four out. Two left.", "4 mm close. 4 out. 2 left.")

# ---------------- Final
b("f1", 8, "Admin", "Admin", "[dramatic] Final round. Netherlands against Latvia. [pause] Tallest wins.", "FINAL: Netherlands vs Latvia. Tallest wins.")
b("o57", 8, NL, "genie", "[proudly] Our men: one eighty-two and a half. [pause] Tallest on the planet.", "Our men: 182.5 cm. Tallest on the planet 🇳🇱")
b("o58", 8, LV, "jess", "[sweetly] Our women: one seventy. [pause] Also tallest on the planet.", "Our women: 170 cm. Also tallest on the planet 🇱🇻")
b("o59", 8, "Admin", "Admin", "[calm] Then men and women together. [pause] Latvia?", "Then men and women together. Latvia?")
b("o60", 8, LV, "jess", "[confident] One seventy-five point six one.", "175.61 cm")
b("o61", 8, NL, "genie", "[nervous] One seventy-five point six three.", "175.63 cm 😬")
b("o62", 8, "Admin", "Admin", "[stunned] Netherlands wins. [pause] By less than two tenths of a millimetre. [pause] Honestly, that's a tie. But this is a group chat.",
  "Netherlands wins by 0.17 mm. Honestly a tie. But this is a group chat.", win=True)
b("o63", 8, "Admin", "Admin", "[calm] The crown goes to the Netherlands.", "The crown goes to the Netherlands 👑", crown=True)

# ---------------- The reveal
b("o64", 8, NL, "genie", "[teasing] Thank you. [pause] Now, Admin. Your height. The whole chat is waiting.", "Thank you. Now, Admin. Your height. Everyone's waiting 👀")
b("o65", 8, LV, "jess", "[playful] Say it.", "Say it.")
b("o66", 8, "Admin", "Admin", "[long pause] [embarrassed] One sixty-three.", "...163 cm.")
b("o67", 8, NL, "genie", "[laughs] One sixty-three?! [pause] You'd have been out in round four!", "163?! You'd have been out in ROUND FOUR 😂")
b("o68", 8, "Admin", "Admin", "[sighs] I know.", "I know.")
sys("o69", 8, "Admin left the group")
sys("o70", 8, "Admin joined “Short Kings 👑”")
sys("o71", 8, "Netherlands is now the admin")
b("o72", 8, NL, "genie", "[triumphant] New rule one. [pause] Tell me in the comments where YOUR country went out.",
  "New rule 1: tell me where YOUR country went out 👇")

json.dump(dict(voices=V, voice_ids=VID, model="eleven_v4", beats=B),
          open("data/chat_height/script.json", "w"), indent=1, ensure_ascii=False)
voiced = [x for x in B if x.get("v")]
chars = sum(len(x["text"]) for x in voiced)
print("beats", len(B), "voiced", len(voiced), "chars", chars)
