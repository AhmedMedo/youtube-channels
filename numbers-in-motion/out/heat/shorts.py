import json,sys
LONG=sys.argv[1] if len(sys.argv)>1 else 'LONG_ID'
S={
'S1':{'title':"Egypt Wasn't Hot Enough 🔥 The Desert Round #shorts",
 'en':"Rule 4: below 24°C, you're out. Egypt goes out at 23.12°C while Bangladesh stays in at 25.70°C.\n\n193 countries, one temperature bar that keeps rising, one winner. Data: World Bank CCKP, average annual temperature 1991–2020. The voices are AI-generated.\n\nFull episode: https://youtu.be/%s\n\n#shorts #egypt #temperature #data"%LONG,
 'tr':{'ar':("مصر مش سخنة كفاية 🔥 جولة الصحراء","القاعدة الرابعة: تحت 24 درجة تخرج. مصر تخرج عند 23.12 درجة بينما بنغلاديش تبقى عند 25.70.\n\n193 دولة، وحد حرارة يرتفع كل جولة، وفائز واحد. المصدر: البنك الدولي. الأصوات مولدة بالذكاء الاصطناعي."),
  'es':("Egipto no era lo bastante caliente 🔥","Regla 4: por debajo de 24 °C, fuera. Egipto sale con 23,12 °C mientras Bangladés sigue con 25,70 °C.\n\n193 países, una barra que no deja de subir, un ganador. Datos: Banco Mundial. Voces generadas con IA."),
  'fr':("L'Égypte pas assez chaude 🔥","Règle 4 : sous 24 °C, dehors. L'Égypte sort à 23,12 °C alors que le Bangladesh reste à 25,70 °C.\n\n193 pays, une barre qui monte sans cesse, un seul gagnant. Données : Banque mondiale. Voix générées par IA."),
  'pt':("O Egito não era quente o bastante 🔥","Regra 4: abaixo de 24 °C, fora. O Egito sai com 23,12 °C enquanto Bangladesh fica com 25,70 °C.\n\n193 países, uma barra que só sobe, um vencedor. Dados: Banco Mundial. Vozes geradas por IA."),
  'hi':("मिस्र काफ़ी गर्म नहीं था 🔥","नियम 4: 24°C से नीचे, बाहर। मिस्र 23.12°C पर बाहर, जबकि बांग्लादेश 25.70°C पर अंदर।\n\n193 देश, लगातार ऊपर जाती बार, एक विजेता। डेटा: विश्व बैंक। आवाज़ें AI से बनी हैं।")}},
'S2':{'title':"Qatar Got Kicked Out by 0.03°C 😭 #shorts",
 'en':"Rule 6: only the 10 hottest countries stay. Benin is 10th at 28.07°C. Qatar is 11th at 28.04°C. Out by 0.03°C.\n\n193 countries, one temperature bar that keeps rising, one winner. Data: World Bank CCKP, average annual temperature 1991–2020. The voices are AI-generated.\n\nFull episode: https://youtu.be/%s\n\n#shorts #qatar #temperature #data"%LONG,
 'tr':{'ar':("قطر خرجت بفارق 0.03 درجة 😭","القاعدة السادسة: أسخن 10 دول فقط تبقى. بنين العاشرة بـ28.07 درجة، وقطر الحادية عشرة بـ28.04. خارج بفارق 0.03.\n\n193 دولة وفائز واحد. المصدر: البنك الدولي. الأصوات مولدة بالذكاء الاصطناعي."),
  'es':("Catar eliminado por 0,03 °C 😭","Regla 6: solo siguen los 10 países más calientes. Benín es 10.º con 28,07 °C. Catar es 11.º con 28,04 °C. Fuera por 0,03 °C.\n\n193 países, un ganador. Datos: Banco Mundial. Voces generadas con IA."),
  'fr':("Le Qatar éliminé pour 0,03 °C 😭","Règle 6 : seuls les 10 pays les plus chauds restent. Le Bénin est 10e à 28,07 °C. Le Qatar est 11e à 28,04 °C. Éliminé pour 0,03 °C.\n\n193 pays, un seul gagnant. Données : Banque mondiale. Voix générées par IA."),
  'pt':("Catar eliminado por 0,03 °C 😭","Regra 6: só os 10 países mais quentes ficam. Benin é o 10.º com 28,07 °C. O Catar é o 11.º com 28,04 °C. Fora por 0,03 °C.\n\n193 países, um vencedor. Dados: Banco Mundial. Vozes geradas por IA."),
  'hi':("क़तर 0.03°C से बाहर 😭","नियम 6: सिर्फ़ 10 सबसे गर्म देश बचेंगे। बेनिन 28.07°C पर 10वें, क़तर 28.04°C पर 11वें। 0.03°C से बाहर।\n\n193 देश, एक विजेता। डेटा: विश्व बैंक। आवाज़ें AI से बनी हैं।")}},
'S3':{'title':"Canada Is Colder Than RUSSIA? 🥶 #shorts",
 'en':"Rule 1: below 5°C, you're out. Canada averages −4.08°C, Russia −3.81°C. Nine countries go out in the first round.\n\n193 countries, one temperature bar that keeps rising, one winner. Data: World Bank CCKP, average annual temperature 1991–2020. The voices are AI-generated.\n\nFull episode: https://youtu.be/%s\n\n#shorts #canada #russia #temperature"%LONG,
 'tr':{'ar':("كندا أبرد من روسيا؟ 🥶","القاعدة الأولى: تحت 5 درجات تخرج. متوسط كندا −4.08 درجة وروسيا −3.81. تسع دول تخرج في الجولة الأولى.\n\n193 دولة وفائز واحد. المصدر: البنك الدولي. الأصوات مولدة بالذكاء الاصطناعي."),
  'es':("¿Canadá es más fría que Rusia? 🥶","Regla 1: por debajo de 5 °C, fuera. Canadá tiene −4,08 °C de media y Rusia −3,81 °C. Nueve países salen en la primera ronda.\n\n193 países, un ganador. Datos: Banco Mundial. Voces generadas con IA."),
  'fr':("Le Canada plus froid que la Russie ? 🥶","Règle 1 : sous 5 °C, dehors. Le Canada a une moyenne de −4,08 °C, la Russie −3,81 °C. Neuf pays sortent dès la première manche.\n\n193 pays, un seul gagnant. Données : Banque mondiale. Voix générées par IA."),
  'pt':("O Canadá é mais frio que a Rússia? 🥶","Regra 1: abaixo de 5 °C, fora. O Canadá tem média de −4,08 °C e a Rússia −3,81 °C. Nove países saem na primeira rodada.\n\n193 países, um vencedor. Dados: Banco Mundial. Vozes geradas por IA."),
  'hi':("कनाडा रूस से भी ठंडा? 🥶","नियम 1: 5°C से नीचे, बाहर। कनाडा का औसत −4.08°C, रूस का −3.81°C। पहले ही राउंड में नौ देश बाहर।\n\n193 देश, एक विजेता। डेटा: विश्व बैंक। आवाज़ें AI से बनी हैं।")}},
}
LANG=[('ar','العربية'),('es','Español'),('fr','Français'),('pt','Português'),('hi','हिन्दी')]
for k,v in S.items():
    txt=v['en']+"".join("\n\n— "+l+" —\n"+v['tr'][c][0]+"\n\n"+v['tr'][c][1] for c,l in LANG)+"\n"
    open('final_%s.txt'%k,'w').write(txt); print(k,len(v['title']),len(txt))
json.dump(S,open('shorts.json','w'),ensure_ascii=False,indent=1)
