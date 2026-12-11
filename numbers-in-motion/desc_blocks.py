# Builds the description files for the life-expectancy episode: English text + five language blocks
# (ar/es/fr/pt/hi) below it, then checks each one against YouTube's 5,000-character limit.
import json, io, os
NIMLIFE = os.environ.get('NIMLIFE', 'nimlife')

m = json.load(open(os.path.join(NIMLIFE, 'metadata.json')))
LANG = [('ar','العربية'),('es','Español'),('fr','Français'),('pt','Português'),('hi','हिन्दी')]

def block(title, desc):
    return "\n\n" + title + "\n" + desc

# ---------- LONG ----------
en_long = open(os.path.join(NIMLIFE, 'desc.txt')).read().rstrip()
parts = [en_long]
for code, label in LANG:
    t = m['translations'][code]
    parts.append("\n\n— " + label + " —\n" + t['title'].strip() + "\n\n" + t['description'].strip())
long_txt = "".join(parts) + "\n"
open(os.path.join(NIMLIFE, 'final_long.txt'),'w').write(long_txt)

# ---------- SHORTS ----------
S = {}

S['S1'] = {
 'en': "Rule 3 removes every country that lives less than all of its neighbours. Britain goes, Portugal goes, and Spain is the reason.\n\n193 countries, 7 rules, one winner. Data: World Bank, life expectancy at birth, 1960 and 2024.\n\nFull episode: https://youtu.be/438hImH3Nq0\n\n#shorts #lifeexpectancy #data #worldbank",
 'tr': {
  'ar': ("بريطانيا والبرتغال خارج اللعبة. الجولة الثالثة.",
         "القاعدة الثالثة تُخرج كل دولة يعيش أهلها أقل من كل جيرانها. بريطانيا تخرج، والبرتغال تخرج، وإسبانيا هي السبب.\n\n193 دولة، 7 قواعد، وفائز واحد. المصدر: البنك الدولي، متوسط العمر المتوقع عند الولادة، 1960 و2024."),
  'es': ("Reino Unido y Portugal, eliminados. Ronda 3.",
         "La regla 3 elimina a todo país que viva menos que todos sus vecinos. Sale Reino Unido, sale Portugal, y España es la razón.\n\n193 países, 7 reglas, un ganador. Datos: Banco Mundial, esperanza de vida al nacer, 1960 y 2024."),
  'fr': ("Le Royaume-Uni et le Portugal éliminés. Manche 3.",
         "La règle 3 élimine tout pays qui vit moins longtemps que tous ses voisins. Le Royaume-Uni sort, le Portugal sort, et l'Espagne en est la raison.\n\n193 pays, 7 règles, un seul gagnant. Données : Banque mondiale, espérance de vie à la naissance, 1960 et 2024."),
  'pt': ("Reino Unido e Portugal eliminados. Rodada 3.",
         "A regra 3 elimina todo país que vive menos que todos os seus vizinhos. O Reino Unido sai, Portugal sai, e a Espanha é o motivo.\n\n193 países, 7 regras, um vencedor. Dados: Banco Mundial, expectativa de vida ao nascer, 1960 e 2024."),
  'hi': ("ब्रिटेन और पुर्तगाल बाहर. राउंड 3.",
         "नियम 3 हर उस देश को बाहर करता है जिसकी उम्र उसके सभी पड़ोसियों से कम है. ब्रिटेन बाहर, पुर्तगाल बाहर, और वजह है स्पेन.\n\n193 देश, 7 नियम, एक विजेता. डेटा: विश्व बैंक, जन्म के समय जीवन प्रत्याशा, 1960 और 2024."),
 }
}

S['S2'] = {
 'en': "The final rule is not the one you expect: the country that gained the most years since 1960 wins, not the country that lives longest. Kuwait: 59.2 in 1960, 84.6 in 2024.\n\nData: World Bank, life expectancy at birth, 1960 and 2024.\n\nFull episode: https://youtu.be/438hImH3Nq0\n\n#shorts #lifeexpectancy #kuwait #data",
 'tr': {
  'ar': ("الدولة الأطول عمرًا لا تفوز بهذه اللعبة",
         "القاعدة الأخيرة ليست التي تتوقعها: الدولة التي كسبت أكثر سنوات منذ 1960 هي التي تفوز، وليست الدولة التي يعيش أهلها أطول.\n\nالكويت: 59.2 سنة في 1960، و84.6 في 2024.\n\n193 دولة، 7 قواعد، وفائز واحد. المصدر: البنك الدولي."),
  'es': ("El país más longevo NO gana esto",
         "La regla final no es la que esperas: gana el país que más años ganó desde 1960, no el que vive más. Kuwait: 59,2 en 1960 y 84,6 en 2024.\n\n193 países, 7 reglas, un ganador. Datos: Banco Mundial."),
  'fr': ("Le pays qui vit le plus longtemps ne gagne PAS",
         "La règle finale n'est pas celle que vous attendez : c'est le pays qui a gagné le plus d'années depuis 1960 qui gagne, pas celui qui vit le plus longtemps. Koweït : 59,2 en 1960, 84,6 en 2024.\n\n193 pays, 7 règles, un seul gagnant. Données : Banque mondiale."),
  'pt': ("O país mais longevo NÃO ganha isto",
         "A regra final não é a que você espera: vence o país que ganhou mais anos desde 1960, não o que vive mais. Kuwait: 59,2 em 1960, 84,6 em 2024.\n\n193 países, 7 regras, um vencedor. Dados: Banco Mundial."),
  'hi': ("सबसे लंबा जीवन जीने वाला देश यह नहीं जीतता",
         "आखिरी नियम वह नहीं है जो आप सोचते हैं: जीतता है वह देश जिसने 1960 से सबसे ज़्यादा साल जोड़े, वह नहीं जो सबसे लंबा जीता है. कुवैत: 1960 में 59.2, 2024 में 84.6.\n\n193 देश, 7 नियम, एक विजेता. डेटा: विश्व बैंक."),
 }
}

S['S3'] = {
 'en': "Round 6 raises the bar to 80. China is 1.9 years short, the United States is out before Kuwait, and 39 countries are left.\n\n193 countries, 7 rules, one winner. Data: World Bank, life expectancy at birth, 1960 and 2024.\n\nFull episode: https://youtu.be/438hImH3Nq0\n\n#shorts #lifeexpectancy #china #usa #data",
 'tr': {
  'ar': ("الصين وأمريكا خارج اللعبة قبل الكويت",
         "الجولة السادسة ترفع الحد إلى 80. الصين أقل بـ1.9 سنة، والولايات المتحدة تخرج قبل الكويت، ويتبقى 39 دولة.\n\n193 دولة، 7 قواعد، وفائز واحد. المصدر: البنك الدولي."),
  'es': ("China y EE. UU. fuera antes que Kuwait",
         "La ronda 6 sube el listón a 80. A China le faltan 1,9 años, Estados Unidos sale antes que Kuwait y quedan 39 países.\n\n193 países, 7 reglas, un ganador. Datos: Banco Mundial."),
  'fr': ("La Chine et les États-Unis éliminés avant le Koweït",
         "La manche 6 relève la barre à 80. Il manque 1,9 an à la Chine, les États-Unis sortent avant le Koweït, et 39 pays restent.\n\n193 pays, 7 règles, un seul gagnant. Données : Banque mondiale."),
  'pt': ("China e EUA fora antes do Kuwait",
         "A rodada 6 sobe a régua para 80. A China fica 1,9 ano abaixo, os EUA saem antes do Kuwait, e restam 39 países.\n\n193 países, 7 regras, um vencedor. Dados: Banco Mundial."),
  'hi': ("चीन और अमेरिका कुवैत से पहले बाहर",
         "राउंड 6 ने बार 80 पर पहुंचा दिया. चीन 1.9 साल कम है, अमेरिका कुवैत से पहले बाहर, और 39 देश बचे हैं.\n\n193 देश, 7 नियम, एक विजेता. डेटा: विश्व बैंक."),
 }
}

for k, v in S.items():
    parts = [v['en']]
    for code, label in LANG:
        t, d = v['tr'][code]
        parts.append("\n\n— " + label + " —\n" + t + "\n\n" + d)
    txt = "".join(parts) + "\n"
    open(os.path.join(NIMLIFE, 'final_%s.txt') % k, 'w').write(txt)

for f in ['final_long','final_S1','final_S2','final_S3']:
    s = open(os.path.join(NIMLIFE, '%s.txt') % f).read()
    print(f, len(s), 'chars', 'OK' if len(s) <= 5000 else 'TOO LONG')
