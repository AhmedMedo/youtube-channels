#!/usr/bin/env python3
"""Script beats for the World Cup group chat. text = spoken, screen = on screen."""
import json
ADM = "Deadpan, dry, slightly bored game-show admin. Flat delivery, a tiny pause before any punchline, no hype."
CTRY = "Very enthusiastic and energetic, big smile, bouncy pace. "
B = []
def A(i, k, text, screen, pre=None, extra=""):
    B.append(dict(id=f"r{i}_a{k}", round=i, kind="admin", who="Admin", voice="Charon", instructions=ADM + extra, text=text, screen=screen))
def C(i, k, who, voice, emo, text, screen):
    B.append(dict(id=f"r{i}_c{k}", round=i, kind="country", who=who, voice=voice, instructions=CTRY + emo, text=text, screen=screen))
def S(i, k, who, emoji):
    B.append(dict(id=f"r{i}_s{k}", round=i, kind="sticker", who=who, voice=None, instructions=None, text=None, screen=None, sticker=emoji))
def CUT(i, k=9):
    B.append(dict(id=f"r{i}_a{k}", round=i, kind="admin", who="Admin", voice="Charon", instructions=ADM, text="Checking the record books. Please hold.", screen="Checking the record books...", cut=True))

# ---- round 1: never played at a World Cup (114 out, 79 left)
A(1, 1, "Is YOUR country still in the chat? Let us find out.", "Is YOUR country still in the chat?")
A(1, 2, "Rule one. Never played at a World Cup? You are out.", "Rule 1: Never played at a World Cup? Out.")
C(1, 1, "India", "Fenrir", "Shocked and offended.", "A BILLION people! And not one World Cup?! I love football!", "A billion people, no World Cup?!")
S(1, 1, "Finland", "🏒😭")
C(1, 2, "Venezuela", "Puck", "Outraged, dramatic.", "But I have an amazing baseball team! Does that count?", "I have a great baseball team. Does that count?")
C(1, 3, "Vietnam", "Kore", "Cheerful, resigned.", "Fine! I will watch it on TV like everyone else. Bye!", "I'll watch on TV. Bye!")
A(1, 3, "One hundred fourteen countries gone. Seventy-nine left. Only seventy-nine of you have ever played at a World Cup. Last country in the chat wins.", "Only 79 of you have ever played at a World Cup.")
# ---- round 2: one World Cup only (15 out, 64 left)
A(2, 1, "Rule two. Only one World Cup, ever? Out.", "Rule 2: Only one World Cup, ever? Out.")
C(2, 1, "Ukraine", "Achird", "Proud, then shocked.", "My only World Cup was two thousand six, and I reached the quarter-finals! That is not fair!", "My one World Cup: quarter-finals!")
C(2, 2, "Qatar", "Puck", "Relieved, breathless.", "I have played two World Cups. Two! Phew! Barely!", "Two World Cups. Phew. Barely.")
CUT(2)
C(2, 3, "Iceland", "Kore", "Cheerful, cool.", "We came. We clapped. We left. Nineteen eighteen. Worth it!", "We came. We clapped. We left.")
S(2, 1, "China", "🐼😢")
C(2, 4, "Cuba", "Fenrir", "Dramatic, proud.", "My World Cup was in nineteen thirty-eight! And I got to the quarter-finals! Respect the history!", "1938, quarter-finals. Respect the history.")
# ---- round 3: never past the group stage (11 out, 53 left)
A(3, 1, "Rule three. Never got past the group stage? Out.", "Rule 3: Never got past the group stage? Out.")
C(3, 1, "Iran", "Leda", "Shocked, hurt.", "Seven World Cups! Seven! And I never left the group?!", "7 World Cups. Never left the group?!")
C(3, 2, "Egypt", "Puck", "Smug, relieved.", "I reached the round of sixteen in twenty twenty-six! I am safe! For now!", "Last 16 in 2026. I'm safe. For now.")
CUT(3)
C(3, 3, "New Zealand", "Achird", "Cheerful, sheepish.", "Nobody likes a group stage. Not me, anyway.", "Nobody likes a group stage.")
S(3, 1, "Bolivia", "🥺⚽")
C(3, 4, "Tunisia", "Kore", "Dramatic, outraged.", "Seven World Cups and I am still in the first round! My patience is gone!", "7 World Cups. Still the first round.")
# ---- round 4: best result last 16 / last 32 (13 out, 40 left)
A(4, 1, "Rule four. Your best result is the last sixteen or the last thirty-two? Out.", "Rule 4: Best result is the last 16 or last 32? Out.")
C(4, 1, "Japan", "Puck", "Shocked, polite.", "Four times in the round of sixteen! Four! Never further!", "Round of 16 four times. Never further.")
C(4, 2, "Switzerland", "Achird", "Smug, calm.", "Quarter-finals. Four times. Please check the record books.", "Quarter-finals. Four times.")
CUT(4)
C(4, 3, "Egypt", "Puck", "Outraged, dramatic.", "Wait! I made the last sixteen! That is a good result! I want a recount!", "I made the last 16! Recount!")
S(4, 1, "Egypt", "")
C(4, 4, "Canada", "Fenrir", "Sad, polite.", "I did it at home, in twenty twenty-six! And I still get kicked out. Sorry!", "Last 16 at home, in 2026. Sorry!")
# ---- round 5: never reached a semi-final (14 out, 26 left)
A(5, 1, "Rule five. Never reached a semi-final? Out.", "Rule 5: Never reached a semi-final? Out.")
C(5, 1, "Mexico", "Fenrir", "Outraged, dramatic.", "Quarter-finals in nineteen seventy and nineteen eighty-six! Both times at HOME! And that is not enough?!", "Quarter-finals twice. Both at home!")
C(5, 2, "Türkiye", "Achird", "Smug, joyful.", "Third place, two thousand two. I am in the semi-finals club. Hello!", "Third place in 2002. Hello!")
CUT(5)
C(5, 3, "Denmark", "Fenrir", "Cheerful, sheepish.", "Quarter-finals in ninety-eight. A great summer. Bye!", "Quarter-finals in '98. Great summer.")
S(5, 1, "Ghana", "😭⚽")
C(5, 4, "Colombia", "Leda", "Sad, dramatic.", "Quarter-finals in twenty fourteen. So close. So very close!", "Quarter-finals in 2014. So close.")
# ---- round 6: never reached a final (12 out, 14 left)
A(6, 1, "Rule six. Reached the semi-finals, but never a final? Out.", "Rule 6: Semi-finals, but never a final? Out.")
C(6, 1, "United States", "Puck", "Shocked, proud.", "Third place! In nineteen thirty! The very first World Cup! That counts for something!", "Third place. In 1930. The first World Cup!")
C(6, 2, "Croatia", "Fenrir", "Smug, joyful.", "I was in the final in twenty eighteen! I am safe!", "I played the 2018 final. I'm safe.")
CUT(6)
C(6, 3, "Morocco", "Achird", "Sad, dignified.", "Fourth place, twenty twenty-two. So proud. Still out!", "4th place in 2022. So proud. Still out.")
S(6, 1, "Belgium", "🍫😭")
C(6, 4, "South Korea", "Kore", "Shocked, polite.", "Fourth place, in two thousand two! At home! I was so close to the final!", "4th place in 2002, at home!")
# ---- round 7: lost every final (6 out, 8 left)
A(7, 1, "Rule seven. Played a final but never won? Out.", "Rule 7: Played a final, never won? Out.")
C(7, 1, "Netherlands", "Puck", "Furious, dramatic.", "Three finals! Nineteen seventy-four, seventy-eight and twenty ten! And no trophy!", "3 finals. 0 trophies.")
C(7, 2, "Czechia", "Leda", "Dramatic, lively.", "We played two finals! Nineteen thirty-four and sixty-two! We were one country then. We lost both together!", "Two finals, as Czechoslovakia. Lost both.")
CUT(7)
C(7, 3, "Croatia", "Fenrir", "Heartbroken, dramatic.", "I was safe one round ago! This is cruel!", "I was safe one round ago!")
S(7, 1, "Hungary", "😤")
C(7, 4, "Sweden", "Kore", "Sad, polite.", "I played the final on home turf in nineteen fifty-eight. It did not help.", "1958 final at home. It did not help.")
# ---- round 8: missed 2026 (Italy)
A(8, 1, "Rule eight. Eight countries have won a World Cup. One of them missed the last one. Missed the twenty twenty-six World Cup? Out.", "Rule 8: Missed the 2026 World Cup? Out.")
C(8, 1, "Italy", "Fenrir", "Outraged, theatrical.", "Four TITLES! Four! And I stayed at home?! Mamma mia!", "4 titles. Stayed home in 2026.")
CUT(8)
C(8, 2, "Argentina", "Puck", "Smug.", "Sorry, Italy! Nothing personal! Oh wait, it is!", "Sorry, Italy. Nothing personal.")
S(8, 1, "Italy", "")
# ---- round 9: only one title (UK)
A(9, 1, "Rule nine. Only one title? Out.", "Rule 9: Only one title? Out.")
C(9, 1, "United Kingdom", "Achird", "Polite, dramatic.", "England won in nineteen sixty-six! The only one! Football is coming home! Just not to this chat.", "1966. Football's coming home. Not here.")
CUT(9)
C(9, 2, "Uruguay", "Fenrir", "Smug, relieved.", "I have two titles. I am safe. For now!", "Two titles. I'm safe. For now.")
S(9, 1, "United Kingdom", "")
# ---- round 10: Uruguay
A(10, 1, "Rule ten. No title since nineteen fifty? Out.", "Rule 10: No title since 1950? Out.")
C(10, 1, "Uruguay", "Fenrir", "Outraged, proud.", "I won the VERY FIRST World Cup! Nineteen thirty! And again in fifty! I am a legend!", "I won the very first World Cup!")
CUT(10)
C(10, 2, "Brazil", "Puck", "Smug, relaxed.", "Respect, Uruguay. Now go home, legend.", "Respect. Now go home, legend.")
S(10, 1, "Uruguay", "")
# ---- round 11: Brazil
A(11, 1, "Rule eleven. No title in the last twenty years? Out.", "Rule 11: No title in the last 20 years? Out.")
C(11, 1, "Brazil", "Puck", "Shocked, then dramatic.", "FIVE titles! The most of anybody! And the only team at every single World Cup! Admin, please!", "5 titles. Every World Cup. Admin, please!")
CUT(11)
C(11, 2, "Germany", "Puck", "Smug, relieved.", "My last title was twenty fourteen. I am safe. Thank you, admin!", "Last title: 2014. I'm safe.")
S(11, 1, "Brazil", "")
# ---- round 12: Germany
A(12, 1, "Rule twelve. No title in the last ten years? Out.", "Rule 12: No title in the last 10 years? Out.")
C(12, 1, "Germany", "Puck", "Stunned, formal.", "Four titles. Twenty-one World Cups. I would like to file a formal complaint.", "4 titles. 21 World Cups. Formal complaint.")
CUT(12)
C(12, 2, "France", "Leda", "Smug, lively.", "Twenty eighteen is within ten years. Ha! Bonjour, admin!", "2018 is within ten years. Bonjour!")
S(12, 1, "Germany", "")
# ---- round 13: France
A(13, 1, "Rule thirteen. Three left. Last title before twenty twenty? Out.", "Rule 13: Last title before 2020? Out.")
C(13, 1, "France", "Leda", "Heartbroken, dramatic.", "Nineteen ninety-eight and twenty eighteen! Two titles! I am beautiful!", "1998 and 2018. Two titles!")
CUT(13)
C(13, 2, "Spain", "Achird", "Smug, joyful.", "I won it this year! Twenty twenty-six! Au revoir, France!", "I won it in 2026! Au revoir!")
S(13, 1, "France", "")
# ---- round 14: final
A(14, 1, "Final round. Two countries left. Who won the latest World Cup? That one stays.", "FINAL. Who won the latest World Cup? That one stays.")
C(14, 1, "Argentina", "Puck", "Proud, nervous.", "Three titles! Seventy-eight, eighty-six and twenty twenty-two! Please be kind!", "3 titles: 1978, 1986, 2022.")
C(14, 2, "Spain", "Achird", "Smug, joyful.", "Twenty ten and twenty twenty-six. Two titles. The latest one is mine!", "2010 and 2026. The latest one is mine!")
CUT(14)
C(14, 3, "Argentina", "Puck", "Brave, dramatic.", "Three titles and I am out. That is football, my friend!", "3 titles and I'm out. That's football.")
S(14, 1, "Argentina", "🥈")
A(14, 3, "Spain is the last country in the World Group Chat. Spain won the latest World Cup, in twenty twenty-six. There is no prize. Check the older games, and subscribe.", "Spain is the last country in the World Group Chat.")
C(14, 4, "Spain", "Achird", "Overjoyed, laughing.", "I WON?! I am so happy!", "I WON?!")
A(14, 4, "Which rule would have knocked out YOUR country? Tell us in the comments. And watch the older games on the channel.", "Which rule got YOUR country?")
for b in B:
    if b["kind"] == "sticker" and b["who"] in ("Egypt","Italy","United Kingdom","Uruguay","Brazil","Germany","France"):
        b["sticker"] = {"Egypt": "🙄🔄", "Italy": "🍕😭", "United Kingdom": "🏴😢", "Uruguay": "🧉😢", "Brazil": "🇧🇷😭", "Germany": "🇩🇪📄", "France": "🥖😭"}[b["who"]]
json.dump(B, open("data/chat_wc/script.json", "w"), indent=1, ensure_ascii=False)
W = [
 dict(id="mid_a0", round=7, kind="admin", chat="Wife", who="Admin", voice="Charon", instructions=ADM + " Now a little guilty, talking to his wife.", text="Hold on. Family chat. Even admins have a boss.", screen="Pausing the game. Family chat."),
 dict(id="mid_w1", round=7, kind="wife", chat="Wife", who="Wife", voice="Leda", instructions="Warm, lively, playfully impatient wife texting her husband. Cheerful but checking up.", text="Honey, where are you? The match starts in ten minutes!", screen="Honey, where are you? The match starts in ten minutes!"),
 dict(id="mid_a1", round=7, kind="admin", chat="Wife", who="Admin", voice="Charon", instructions=ADM + " Now a little guilty, talking to his wife.", text="Almost done. Just removing a few countries.", screen="Almost done. Just removing a few countries."),
 dict(id="mid_w2", round=7, kind="wife", chat="Wife", who="Wife", voice="Leda", instructions="Warm, lively, playfully impatient wife texting her husband. Teasing, laughing.", text="A FEW countries? This morning you said one hour!", screen="A FEW countries? This morning you said one hour!"),
 dict(id="mid_a2", round=7, kind="admin", chat="Wife", who="Admin", voice="Charon", instructions=ADM + " Now a little guilty, talking to his wife.", text="It is a very big group chat.", screen="It's a very big group chat."),
 dict(id="mid_w3", round=7, kind="wife", chat="Wife", who="Wife", voice="Leda", instructions="Warm, lively, playfully impatient wife texting her husband. Warm and firm, with a smile.", text="Fine! Then come watch the match. The countries can wait!", screen="Fine! Then come watch the match. The countries can wait!"),
 dict(id="mid_s1", round=7, kind="sticker", chat="Wife", who="Wife", voice=None, instructions=None, text=None, screen=None, sticker="⚽👀"),
 dict(id="mid_a3", round=7, kind="admin", chat="Wife", who="Admin", voice="Charon", instructions=ADM + " Now a little guilty, talking to his wife.", text="Yes, dear. Coming. Right after round eight.", screen="Yes, dear. Right after round 8."),
 dict(id="mid_a4", round=7, kind="admin", chat="Wife", who="Admin", voice="Charon", instructions=ADM + " Now a little guilty, talking to his wife.", text="Back. Sorry about that. Where were we? Round eight.", screen="Back. Sorry. Where were we? Round 8."),
]
json.dump(W, open("data/chat_wc/wife.json", "w"), indent=1, ensure_ascii=False)
print(len(B), "beats,", sum(len((b["text"] or "").split()) for b in B + W), "words")
