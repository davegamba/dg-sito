# Coda articoli alimenti (2 a settimana, martedì e venerdì, dal 22/12/2026)

Decisa il 06/12/2026, automazione approvata da Dave lo stesso giorno. Ordine dall'alto in basso.

**Chi fa cosa:**
- **Mac di Dave** (routine locale `domande-google-giornaliere`, punto 7d, ogni mattina): per le prime voci senza domande raccoglie le domande Google (`hl=it&gl=it`) e genera la copertina con `bash strumenti/copertina_alimento.sh <slug> "<prompt copertina>"`. Max 2 voci per giro.
- **Cloud** (routine "Blog IT: alimento del martedì", skill `.claude/skills/articolo-alimento/`): ogni martedì 9:00 scrive e pubblica la prima voce `da fare` che ha domande e copertina, aggiorna la pagina hub e questa coda nello stesso commit, manda la mail.

**Dal 22/12/2026 (deciso da Dave):** gli articoli si scrivono in anticipo come bozze nascoste e si pubblicano il martedì e il venerdì secondo `docs/calendario-blog.md`. La voce passa a `bozza pronta` quando la bozza è salvata. Le voci 17-28 sono temi nuovi: quelle segnate `Pagina hub: no` (integratori, allenamento, dieta) non vanno nella pagina hub degli alimenti.

Stati: `da fare` · `bozza pronta` · `fatto AAAA-MM-GG` · `saltato AAAA-MM-GG: motivo`. Copertina: `da fare` · `pronta` (file in `public/images/blog/<slug>-davegamba.jpeg`).

Come è nata la classifica: varianti di dubbio nell'autocompletamento Google (fa male, fa ingrassare, controindicazioni, tutti i giorni, la sera, a dieta) + Search Console (skyr già visibile con la pagina dello yogurt) + stagione (a gennaio si cerca "a dieta"). Volumi esatti non verificati: Trends e Ahrefs erano bloccati il 06/12.

Riserve (da aggiungere in fondo quando la coda sta finendo): semi di chia, gelato, salmone, castagne (autunno), gallette di riso, fette biscottate, bresaola.

---

## 1. Pasta
- **Stato:** fatto 2026-12-08 · https://www.davegamba.com/blog/pasta-fa-ingrassare
- **Slug:** `pasta-fa-ingrassare`
- **Ricerche:** la pasta fa ingrassare; pasta la sera fa ingrassare; pasta a dieta quanti grammi; pasta tutti i giorni fa male
- **Domande Google** (06/12/2026, hl=it):
  - **la pasta fa ingrassare**: Che succede se si mangia pasta tutti i giorni?; Quanta pasta si può mangiare al giorno per non ingrassare?; La pasta fa gonfiare la pancia?; Chi è a dieta può mangiare la pasta?
  - **pasta la sera fa ingrassare**: Cosa succede se si mangia la pasta la sera?; È meglio mangiare la pasta a pranzo o a cena?; Qual è meglio mangiare la sera, pane o pasta?; Cosa mangiare insieme alla pasta per non ingrassare?
  - **pasta a dieta quanti grammi**: È consigliabile mangiare 100 grammi di pasta al giorno?; 200 grammi di pasta sono troppi?; È possibile mangiare 500 grammi di pasta al giorno?; 120 grammi di pasta sono troppi?
  - **pasta tutti i giorni fa male**: Quante volte posso mangiare la pasta a settimana?; Qual è più salutare, il pane o la pasta?; Cosa succede al corpo se elimino la pasta?; È possibile mangiare 500 grammi di pasta al giorno?
- **Copertina:** pronta
- **Prompt copertina:** A woman in her 30s at a rustic kitchen table twirling a modest portion of spaghetti with tomato sauce and basil, a kitchen scale with dry pasta beside the plate. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 2. Pane
- **Stato:** fatto 2026-12-15 · https://www.davegamba.com/blog/pane-fa-ingrassare
- **Slug:** `pane-fa-ingrassare`
- **Ricerche:** il pane fa ingrassare; pane a dieta quale scegliere; pane bianco o integrale; pane la sera fa ingrassare
- **Domande Google** (06/12/2026, hl=it):
  - **il pane fa ingrassare**: Quanto pane al giorno per non ingrassare?; Qual è meglio per dimagrire, il pane o la pasta?; Cosa succede se mangio pane ogni giorno?; Cosa succede se elimino il pane dalla dieta?
  - **pane a dieta quale scegliere**: Qual è il pane migliore per dimagrire?; Qual è il pane con meno calorie in assoluto?; Qual è il pane che non fa gonfiare la pancia?; Qual è il pane più salutare in assoluto?
  - **pane bianco o integrale**: Qual è il pane più salutare?; Cosa si intende con pane bianco?; Cosa succede mangiare pane integrale tutti i giorni?; Il pane integrale è meno calorico del pane bianco?
  - **pane la sera fa ingrassare**: Quanto pane mangiare la sera per non ingrassare?; Qual è meglio mangiare la sera, pane o pasta?; Cosa è meglio mangiare la sera per dimagrire?; Qual è il pane che fa dimagrire di più?
- **Copertina:** pronta
- **Prompt copertina:** Still life on a wooden board: a sliced loaf of wholemeal bread next to a white sourdough loaf, a few slices, a linen cloth, crumbs. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 3. Skyr
- **Stato:** fatto 2026-12-22 · https://www.davegamba.com/blog/skyr-cos-e
- **Slug:** `skyr-cos-e`
- **Ricerche:** skyr cos'è; skyr o yogurt greco; skyr fa ingrassare; skyr controindicazioni
- **Domande Google** (07/12/2026, hl=it):
  - **skyr cos'è**: Che differenza c'è tra lo yogurt e lo skyr?; Chi non deve mangiare lo skyr?; A cosa fa bene lo skyr?; Come si chiama lo skyr in Italia?
  - **skyr o yogurt greco**: Perché fa bene lo skyr?; Chi non deve mangiare lo skyr?; Quale alimento contiene più proteine, lo skyr o lo yogurt greco?; Quando è meglio mangiare lo skyr?
  - **skyr fa ingrassare**: Posso mangiare lo skyr tutti i giorni?; Lo skyr fa gonfiare la pancia?; Quali sono le controindicazioni dello skyr?; Quando è meglio mangiare lo skyr?
  - **skyr controindicazioni**: Chi non deve mangiare lo skyr?; Posso mangiare lo skyr tutti i giorni?; Chi ha il colesterolo alto può mangiare lo skyr?; Qual è meglio, lo skyr o lo yogurt greco?
- **Copertina:** pronta
- **Prompt copertina:** Overhead shot of two plain white bowls side by side, one with thick Icelandic skyr and one with Greek yogurt, a spoon, blueberries, on a light stone counter. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 4. Patate
- **Stato:** fatto 2026-12-25 · https://www.davegamba.com/blog/patate-fanno-ingrassare
- **Slug:** `patate-fanno-ingrassare`
- **Ricerche:** le patate fanno ingrassare; patate a dieta quante; patate dolci o patate; patate la sera
- **Domande Google** (07/12/2026, hl=it):
  - **le patate fanno ingrassare**: Quando sei a dieta si possono mangiare le patate?; Cosa fa ingrassare di più, il pane o le patate?; Quante patate si possono mangiare in un giorno a dieta?; Come mangiare le patate per non ingrassare?
  - **patate a dieta quante**: Qual è più calorico, il pane o le patate?; Quando sei a dieta puoi mangiare le patate?; Quante calorie hanno 4 patate lesse?; Quante patate sono 100 g di patate?
  - **patate dolci o patate**: Cosa cambia tra patata e patata dolce?; Le patate dolci sono meglio delle patate normali?; Perché sono meglio le patate dolci?; La patata dolce è un carboidrato o una verdura?
  - **patate la sera**: È consigliabile mangiare patate prima di dormire?; Quante patate mangiare la sera?; Cosa mangiare tardi la sera?; Quante patate lesse si possono mangiare a cena?
- **Copertina:** pronta
- **Prompt copertina:** Rustic still life: boiled potatoes with skin and roasted sweet potato wedges on a ceramic plate, rosemary, olive oil in a small dish. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 5. Frutta
- **Stato:** fatto 2027-01-01 · https://www.davegamba.com/blog/frutta-fa-ingrassare
- **Slug:** `frutta-fa-ingrassare`
- **Ricerche:** la frutta fa ingrassare; frutta la sera fa ingrassare; quale frutta a dieta; frutta dopo i pasti
- **Domande Google** (10/12/2026, hl=it):
  - **la frutta fa ingrassare**: Quali sono i frutti che fanno più ingrassare?; Che frutta fa bene per dimagrire?; Quanta frutta bisogna mangiare al giorno per non ingrassare?; 3 frutti al giorno sono troppi?
  - **frutta la sera fa ingrassare**: Quale frutto evitare la sera?; Quale frutta mangiare la sera per dimagrire?; Cosa succede se si mangia solo frutta la sera?; Qual è il frutto migliore da mangiare alla sera?
  - **quale frutta a dieta**: Qual è la frutta migliore per perdere peso?; Quale frutta è consigliata per dimagrire?; Qual è il frutto che fa più dimagrire?; Qual è il frutto più dietetico in assoluto?
  - **frutta dopo i pasti**: Quale frutta si può mangiare dopo i pasti?; È meglio mangiare la frutta prima o dopo i pasti?; Qual è l'ora migliore per mangiare la frutta?; Quanto tempo deve passare per mangiare la frutta dopo i pasti?
- **Copertina:** pronta
- **Prompt copertina:** A man in his 50s with grey beard in a bright kitchen picking an apple from a bowl of mixed seasonal fruit (oranges, apples, kiwi, grapes). Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 6. Riso
- **Stato:** bozza pronta
- **Slug:** `riso-fa-ingrassare`
- **Ricerche:** il riso fa ingrassare; riso basmati fa ingrassare; riso a dieta quanti grammi; riso bianco o integrale
- **Domande Google** (10/12/2026, hl=it):
  - **il riso fa ingrassare**: Quanto riso si può mangiare se si è a dieta?; Come mangiare il riso per non ingrassare?; Cosa succede se mangi riso tutti i giorni?; Perché il riso sgonfia la pancia?
  - **riso basmati fa ingrassare**: Quanto riso basmati posso mangiare se sono a dieta?; Qual è il riso che fa dimagrire di più?; Perché il riso basmati fa dimagrire?; Cosa mangiare insieme al riso per dimagrire?
  - **riso a dieta quanti grammi**: Come posso perdere 4 kg con la dieta del riso in 7 giorni?; Cosa è più dietetico, il riso o la pasta?; Come mangiare il riso se si è a dieta?; Quante kcal hanno 50 g di riso?
  - **riso bianco o integrale**: Qual è il riso più salutare?; Quali sono le controindicazioni del riso integrale?; Qual è il riso che fa dimagrire di più?; Perché è meglio il riso integrale?
- **Copertina:** pronta
- **Prompt copertina:** Three small bowls of cooked rice (white, basmati, brown) on a wooden table with chopsticks and a measuring cup of raw rice. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 7. Banana
- **Stato:** bozza pronta
- **Slug:** `banana-fa-ingrassare`
- **Ricerche:** la banana fa ingrassare; banana a dieta si o no; banana prima dell'allenamento; banana controindicazioni
- **Domande Google** (11/12/2026, hl=it):
  - **la banana fa ingrassare**: Quando si è a dieta si può mangiare la banana?; Quante banane si possono mangiare al giorno per dimagrire?; Cosa succede a mangiare una banana tutti i giorni?; La banana fa gonfiare la pancia?
  - **banana a dieta si o no**: Quante banane si possono mangiare al giorno a dieta?; Chi sta a dieta può mangiare la banana?; Come mangiare la banana per dimagrire?; Cosa abbinare alla banana per non ingrassare?
  - **banana prima dell'allenamento**: Quanto tempo prima dell'allenamento mangiare la banana?; Che frutto mangiare prima di allenarsi?; Cosa mangiare 30 minuti prima di palestra?; Perché i palestrati mangiano le banane?
  - **banana controindicazioni**: Quando è sconsigliato mangiare la banana?; Che effetti ha la banana sull'intestino?; Quante volte a settimana si possono mangiare le banane?; A quale organo fa bene la banana?
- **Copertina:** pronta
- **Prompt copertina:** A young woman in gym clothes peeling a banana in a sunny kitchen, sports bottle on the counter. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 8. Avena
- **Stato:** bozza pronta
- **Slug:** `avena-fa-ingrassare`
- **Ricerche:** l'avena fa ingrassare; fiocchi d'avena a colazione; avena controindicazioni; quanta avena al giorno
- **Domande Google** (12/12/2026, hl=it):
  - **l'avena fa ingrassare**: Cosa succede se si mangia l'avena tutti i giorni?; Come usare l'avena per perdere peso?; Quanta avena mangiare al giorno per non ingrassare?; L'avena fa gonfiare la pancia?
  - **fiocchi d'avena a colazione**: Come si mangiano i fiocchi di avena a colazione?; Come si prepara l'avena per colazione?; Quanti cucchiai di fiocchi d'avena al mattino?; A cosa fanno bene i fiocchi d'avena a colazione?
  - **avena controindicazioni**: Per chi non va bene l'avena?; Quante volte a settimana posso mangiare l'avena?; L'avena alza la glicemia?; Chi soffre di colon irritabile può mangiare l'avena?
  - **quanta avena al giorno**: Si può mangiare l'avena tutti i giorni?; Quanti cucchiai sono 30 g di avena?; Quanti grammi di avena mangiare al mattino?; L'avena è meglio cruda o cotta?
- **Copertina:** pronta
- **Prompt copertina:** Overhead shot of a bowl of oatmeal porridge with sliced strawberries and a sprinkle of seeds, a jar of rolled oats beside it, morning light. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 9. Cioccolato fondente
- **Stato:** bozza pronta
- **Slug:** `cioccolato-fondente-fa-ingrassare`
- **Ricerche:** il cioccolato fondente fa ingrassare; cioccolato fondente a dieta quanto; cioccolato fondente 85 benefici; cioccolato fondente la sera
- **Domande Google** (13/12/2026, hl=it):
  - **il cioccolato fondente fa ingrassare**: Quanto cioccolato fondente si può mangiare quando si è a dieta?; Cosa succede se mangio cioccolato fondente tutti i giorni?; Perché mangiare cioccolato fondente la sera?; Perché mangiare cioccolato fondente?
  - **cioccolato fondente a dieta quanto**: Posso mangiare cioccolato fondente se sono a dieta?; Quanti sono 20 g di cioccolato fondente?; Il cioccolato fondente può aiutare a dimagrire?; Il cioccolato fondente la sera fa dimagrire?
  - **cioccolato fondente 85 benefici**: Quanto cioccolato fondente al 85% si può mangiare al giorno?; Quanto cioccolato fondente si può mangiare al giorno?; Qual è il cioccolato fondente più sano?; Qual è l'orario migliore per mangiare cioccolato fondente?
  - **cioccolato fondente la sera**: Perché mangiare il cioccolato fondente?; Quando non mangiare cioccolato fondente?; Qual è l'orario migliore per mangiare cioccolato fondente?; Si può mangiare cioccolato fondente dopo cena?
- **Copertina:** pronta
- **Prompt copertina:** Close-up of broken squares of dark chocolate on a slate board with cocoa beans and a cup of espresso. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 10. Olio extravergine
- **Stato:** bozza pronta
- **Slug:** `olio-extravergine-fa-ingrassare`
- **Ricerche:** l'olio fa ingrassare; quanto olio a dieta; olio crudo o cotto fa ingrassare; olio extravergine tutti i giorni
- **Domande Google** (14/12/2026, hl=it):
  - **l'olio fa ingrassare**: Perché l'olio fa ingrassare?; Quanti cucchiai di olio al giorno per non ingrassare?; L'olio d'oliva fa gonfiare la pancia?; Cosa succede se mangio troppo olio?
  - **quanto olio a dieta**: Quanto olio in una dieta ipocalorica?; A cosa corrispondono 30 g di olio?; Quante calorie sono 20 g di olio?; Quanti cucchiai d'olio al giorno per dimagrire?
  - **olio crudo o cotto fa ingrassare**: Qual è l'olio migliore per la dieta?; Perché è meglio l'olio a crudo?; Un cucchiaio di olio extravergine di oliva al giorno fa ingrassare?; L'olio cotto aumenta le calorie?
  - **olio extravergine tutti i giorni**: È consigliabile bere olio d'oliva tutti i giorni?; Quali sono i sintomi di un eccesso di olio extravergine?; Quali sono gli effetti collaterali dell'olio extravergine di oliva?; Quanto olio extravergine si può mangiare al giorno?
- **Copertina:** pronta
- **Prompt copertina:** A hand pouring a measured tablespoon of golden extra virgin olive oil over a fresh salad, olive branch and glass cruet on the table. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 11. Pizza
- **Stato:** bozza pronta
- **Slug:** `pizza-a-dieta`
- **Ricerche:** pizza a dieta una volta a settimana; la pizza fa ingrassare; quale pizza a dieta; pizza la sera fa ingrassare
- **Domande Google** (15/12/2026, hl=it):
  - **pizza a dieta una volta a settimana**: Fa male mangiare la pizza una volta a settimana?; Quanta pizza posso mangiare se sono a dieta?; Come mangiare la pizza se si è a dieta?; È possibile mangiare solo pizza per una settimana?
  - **la pizza fa ingrassare**: Quando si è a dieta si può mangiare la pizza?; Cosa ingrassa di più, la pizza o la pasta?; Perché peso due kg in più dopo aver mangiato la pizza?; Quanta pizza si può mangiare in dieta?
  - **quale pizza a dieta**: Qual è il tipo di pizza con meno calorie?; Come mangiare la pizza se sei a dieta?; Quali sono le pizze con meno calorie?; Quali pizze dietetiche posso mangiare in pizzeria?
  - **pizza la sera fa ingrassare**: Qual è meglio mangiare la sera, pasta o pizza?; Quando si è a dieta si può mangiare la pizza?; È consigliabile mangiare la pizza la sera?; Quante volte mangiare la pizza per non ingrassare?
- **Copertina:** pronta
- **Prompt copertina:** A couple in their 40s sharing a Neapolitan margherita pizza at a trattoria table, wood oven glow in the background. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 12. Legumi
- **Stato:** bozza pronta
- **Slug:** `legumi-fanno-ingrassare`
- **Ricerche:** i legumi fanno ingrassare; legumi a cena; legumi quante volte a settimana; legumi gonfiore
- **Domande Google** (16/12/2026, hl=it):
  - **i legumi fanno ingrassare**: Quali sono i legumi che fanno dimagrire?; Cosa succede se mangio tutti i giorni i legumi?; Qual è il legume più dietetico?; Quali sono i legumi che fanno gonfiare la pancia?
  - **legumi a cena**: Quali legumi mangiare la sera?; Si possono mangiare i legumi a cena?; Se a pranzo mangio legumi, cosa posso mangiare a cena?; Cosa non associare ai legumi?
  - **legumi quante volte a settimana**: Cosa comporta mangiare legumi tutti i giorni?; A cosa non abbinare i legumi?; Qual è il legume che fa più bene?; Quante volte alla settimana si possono mangiare i ceci?
  - **legumi gonfiore**: Quali legumi fanno gonfiare la pancia?; Come evitare il gonfiore dopo i legumi?; Quali legumi fanno più aria?; Quanto dura il gonfiore dai legumi?
- **Copertina:** pronta
- **Prompt copertina:** Still life of bowls with chickpeas, lentils and borlotti beans, cooked and dry, on a rustic wooden table with a spoon. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 13. Mandorle e frutta secca
- **Stato:** bozza pronta
- **Slug:** `mandorle-frutta-secca-quante-al-giorno`
- **Note:** includi i pistacchi ("pistacchi fanno ingrassare": salati, tostati, quanti al giorno), deciso il 22/12/2026.
- **Ricerche:** quante mandorle al giorno; la frutta secca fa ingrassare; mandorle controindicazioni; frutta secca a dieta
- **Domande Google** (18/12/2026, hl=it):
  - **quante mandorle al giorno**: Cosa fanno 10 mandorle al giorno?; Qual è il momento migliore per mangiare le mandorle?; Cosa è meglio mangiare, mandorle o noci?; Cosa comporta mangiare mandorle tutti i giorni?
  - **la frutta secca fa ingrassare**: Quale frutta secca aiuta a dimagrire?; Cosa succede se mangio frutta secca tutti i giorni?; Quale frutta secca fa gonfiare la pancia?; Quanta frutta secca mangiare per non ingrassare?
  - **mandorle controindicazioni**: Quando non si devono mangiare le mandorle?; A quale organo fanno bene le mandorle?; Quante mandorle puoi mangiare in un giorno?; Chi è che non può mangiare le mandorle?
  - **frutta secca a dieta**: Quale frutta secca mangiare per la dieta?; Quanta frutta secca si può mangiare in una dieta?; Qual è la frutta secca meno calorica in assoluto?; Qual è la frutta secca più magra?
- **Copertina:** pronta
- **Prompt copertina:** A small handful of almonds, walnuts and pistachios in an open palm above a bowl of mixed nuts, kitchen background softly blurred. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 14. Avocado
- **Stato:** bozza pronta
- **Slug:** `avocado-fa-ingrassare`
- **Ricerche:** l'avocado fa ingrassare; avocado a dieta; avocado controindicazioni; mezzo avocado al giorno
- **Domande Google** (18/12/2026, hl=it):
  - **l'avocado fa ingrassare**: Come si mangia l'avocado per dimagrire?; Cosa succede se si mangia un avocado tutti i giorni?; Quanto avocado si può mangiare al giorno a dieta?; L'avocado fa gonfiare la pancia?
  - **avocado a dieta**: Come si mangia l'avocado per dimagrire?; Quanto avocado si può mangiare a dieta?; L'avocado fa gonfiare la pancia?; L'avocado aiuta a perdere peso?
  - **avocado controindicazioni**: Quando non mangiare un avocado?; A quale organo fa bene l'avocado?; Quali sono i lati negativi dell'avocado?; Chi ha il colesterolo alto può mangiare l'avocado?
  - **mezzo avocado al giorno**: Quanto avocado si può mangiare al giorno?; Qual è l'orario migliore per mangiare l'avocado?; A quale organo fa bene l'avocado?; Quando non bisogna mangiare l'avocado?
- **Copertina:** pronta
- **Prompt copertina:** A halved avocado with the pit and a slice of wholegrain toast topped with avocado and a poached egg on a light plate. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 15. Miele
- **Stato:** bozza pronta
- **Slug:** `miele-fa-ingrassare`
- **Ricerche:** il miele fa ingrassare; miele o zucchero; miele a dieta; miele controindicazioni
- **Domande Google** (19/12/2026, hl=it):
  - **il miele fa ingrassare**: Quanto miele al giorno per non ingrassare?; Cosa succede se si mangia miele tutti i giorni?; Cosa fa ingrassare di più, lo zucchero o il miele?; Come usare il miele per dimagrire?
  - **miele o zucchero**: Perché il miele è meglio dello zucchero?; Cosa fa meno male, il miele o lo zucchero?; Cosa succede se uso il miele al posto dello zucchero?; Chi ha più calorie, il miele o lo zucchero?
  - **miele a dieta**: Quanto miele si può mangiare a dieta?; Come usare il miele per dimagrire?; Quante calorie hanno 2 cucchiaini di miele?; Che miele prendere per la dieta?
  - **miele controindicazioni**: Cosa fa un cucchiaino di miele al giorno?; Quando non mangiare il miele?; Cosa fa il miele allo stomaco?; Fino a quale età è vietato il miele?
- **Copertina:** pronta
- **Prompt copertina:** A wooden honey dipper dripping honey into a cup of tea next to a glass jar of honey and a few sugar cubes. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 16. Mozzarella
- **Stato:** bozza pronta
- **Slug:** `mozzarella-fa-ingrassare`
- **Ricerche:** la mozzarella fa ingrassare; mozzarella a cena; mozzarella di bufala calorie; mozzarella a dieta
- **Domande Google** (19/12/2026, hl=it):
  - **la mozzarella fa ingrassare**: Chi è a dieta può mangiare la mozzarella?; La mozzarella fa gonfiare la pancia?; Cosa abbinare alla mozzarella per cena?; Quanta mozzarella si può mangiare al giorno?
  - **mozzarella a cena**: Quanta mozzarella si può mangiare a cena?; Si può mangiare la mozzarella la sera?; Posso mangiare la mozzarella a cena se sono a dieta?; Come abbinare la mozzarella a cena?
  - **mozzarella di bufala calorie**: Quanta mozzarella di bufala si può mangiare a dieta?; Qual è più grassa, la mozzarella di bufala o quella normale?; Quante calorie ha una mozzarella di bufala da 250 g?; Quali sono i benefici della mozzarella di bufala?
  - **mozzarella a dieta**: Quando si è a dieta si può mangiare la mozzarella?; Quante mozzarelle si possono mangiare a dieta?; Con cosa si può mangiare la mozzarella quando si è a dieta?; Quale mozzarella non fa ingrassare?
- **Copertina:** pronta
- **Prompt copertina:** A fresh mozzarella ball torn open on a plate with cherry tomatoes and basil, caprese style, on a linen tablecloth. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.

---

## 17. Dieta dopo le feste
- **Stato:** fatto 2026-12-22 · https://www.davegamba.com/blog/dieta-dopo-le-feste
- **Slug:** `dieta-dopo-le-feste`
- **Pagina hub:** no · **Categoria:** Dimagrimento
- **Ricerche:** dieta dopo le feste; dieta dopo le feste menù settimanale; come smaltire le abbuffate delle feste; quanti chili si prendono a natale
- **Domande Google** (22/12/2026, hl=it):
  - **dieta dopo le feste**: Come smaltire i chili dopo le feste?; Cosa si mangia dopo le feste?; È normale aumentare di 2 kg dopo le feste?; Cosa mangiare per sgonfiarsi in 3 giorni?
  - **dieta dopo le feste menù settimanale**: Qual è la dieta consigliata dopo le festività per perdere peso?; Qual è un menu settimanale per perdere 5 kg?; Quali sono alcune idee per un menu leggero dopo le feste?; Cosa mangiare per sgonfiarsi in 3 giorni?
  - **come smaltire le abbuffate delle feste**: Come smaltire velocemente un'abbuffata?; Come smaltire i kg delle feste?; Come smaltire le abbuffate?; Come disintossicarsi dopo le abbuffate?
  - **quanti chili si prendono a natale**: È normale aumentare di 2 kg dopo le feste?; È possibile ingrassare 3 kg in un mese?; È normale pesare 2 kg in più il giorno dopo?; Cosa mangiare a Natale per non ingrassare?
- **Copertina:** pronta
- **Prompt copertina:** A simple balanced lunch on a light wooden table: grilled chicken, a big mixed salad and a slice of wholegrain bread, with a glass of water, in a bright kitchen with leftover festive decorations softly blurred in the background. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Pagina di gennaio: si aggancia a Restart (iscrizioni dall'1/1 nel Club). Link a sgarro-abbuffata, dieta-detox, come-non-ingrassare-a-natale, deficit-calorico. Niente detox, niente digiuni punitivi. Esce SUBITO appena scritta (non aspetta martedì o venerdì).

---

## 18. Camminare per dimagrire
- **Stato:** fatto 2026-12-29 · https://www.davegamba.com/blog/camminare-per-dimagrire
- **Slug:** `camminare-per-dimagrire`
- **Pagina hub:** no · **Categoria:** Dimagrimento
- **Ricerche:** camminare per dimagrire; camminare per dimagrire quanto; camminare per dimagrire la pancia; camminare per dimagrire programma
- **Domande Google** (22/12/2026, hl=it):
  - **camminare per dimagrire**: Quanto tempo si deve camminare per dimagrire?; Quando si iniziano a vedere i risultati della camminata?; Quanto devo camminare per perdere 1 kg a settimana?; Quanti kg si perdono camminando tutti i giorni?
  - **camminare per dimagrire quanto**: Quanto camminare per perdere 1 kg a settimana?; È possibile perdere 2 kg in un mese camminando?; Quanti minuti di camminata fare al giorno per dimagrire?; Quanti kg si perdono camminando 30 minuti al giorno?
  - **camminare per dimagrire la pancia**: Camminare fa sgonfiare la pancia?; Quanti minuti bisogna camminare al giorno per avere la pancia piatta?; Camminare 3 volte a settimana aiuta a dimagrire?; Quanti minuti al giorno si deve camminare per dimagrire?
  - **camminare per dimagrire programma**: Quanti minuti di camminata fare al giorno per dimagrire?; Quanto tempo ci vuole per perdere peso con la camminata?; Quanto devo camminare per perdere 1 kg al mese?; Quanto bisogna camminare al giorno per perdere 5 kg?
- **Copertina:** pronta
- **Prompt copertina:** A woman and a man in their forties walking briskly on a tree-lined city path in the morning, sportswear, seen from the side, mid stride. Realistic editorial lifestyle photography, 16:9, natural light, warm tones with a subtle turquoise accent. No text, no logos, no labels, no brand marks, no readable writing.
- **Note:** Diverso da quanti-passi-al-giorno (numero di passi) e camminata-giapponese (un metodo): qui quanto camminare, a che ritmo e un programma. Link a entrambi, a deficit-calorico e al Club.

---

## 19. Vino
- **Stato:** bozza pronta
- **Slug:** `vino-fa-ingrassare`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** vino fa ingrassare; il vino fa ingrassare la pancia; vino rosso o bianco calorie; bere vino a dieta
- **Domande Google** (22/12/2026, hl=it):
  - **vino fa ingrassare**: Quanto vino si può bere al giorno per non ingrassare?; Quanto si dimagrisce smettendo di bere vino?; Quando si fa una dieta si può bere il vino?; Il vino fa gonfiare la pancia?
  - **il vino fa ingrassare la pancia**: Smettere di bere vino fa dimagrire?; Perché il vino fa gonfiare la pancia?; Quanti bicchieri di vino al giorno per non ingrassare?; Bevo un litro di vino al giorno. Sono considerato alcolizzato?
  - **vino rosso o bianco calorie**: Quale vino è meglio per chi è a dieta, bianco o rosso?; Chi è a dieta può bere il vino?; Quante calorie ci sono in 2 bicchieri di vino?; Quale vino fa ingrassare meno?
  - **bere vino a dieta**: Quanto incide il vino sul peso?; Posso bere un bicchiere di vino se sono a dieta?; Quanto vino bere al giorno a dieta?; Bere vino aiuta a dimagrire?
- **Copertina:** pronta
- **Prompt copertina:** Two glasses of red and white wine on a dinner table next to a plate of grilled fish and vegetables, evening light. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Su alcol e salute: nessuna dose 'che fa bene' (posizione OMS). Mai incoraggiare a bere.

---

## 20. Magnesio
- **Stato:** bozza pronta
- **Slug:** `magnesio-a-cosa-serve`
- **Pagina hub:** no · **Categoria:** Nutrizione
- **Ricerche:** magnesio a cosa serve; magnesio quando prenderlo; integratori magnesio e potassio; carenza di magnesio sintomi
- **Domande Google** (22/12/2026, hl=it):
  - **magnesio a cosa serve**: Chi non deve assumere il magnesio?; Come si fa a capire se ti manca il magnesio?; Qual è l'alimento più ricco di magnesio?; Quando è consigliato prendere il magnesio?
  - **magnesio quando prenderlo**: Quando non si deve assumere magnesio?; Cosa non assumere insieme al magnesio?; Come capire se hai bisogno di magnesio?; Quando prendere il magnesio, mattina o la sera?
  - **integratori magnesio e potassio**: Quando è consigliato prendere magnesio e potassio?; A cosa servono gli integratori di magnesio e potassio?; Chi non deve assumere magnesio e potassio?; Quali sono i sintomi di una carenza di magnesio e potassio?
  - **carenza di magnesio sintomi**: Qual è il cibo più ricco di magnesio?; Cosa fa calare il magnesio?; Come far salire il magnesio?; Cosa può provocare la mancanza di magnesio e potassio?
- **Copertina:** pronta
- **Prompt copertina:** Foods rich in magnesium on a kitchen counter: a bowl of pumpkin seeds, almonds, spinach leaves, a banana and dark chocolate squares, with a glass of water. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Integratore: link a quali-integratori-prendere, come-dormire-meglio, fibre o alimenti vicini. Dosi: limiti EFSA, niente prescrizioni al lettore, rimando al medico per farmaci e reni.

---

## 21. Birra
- **Stato:** bozza pronta
- **Slug:** `birra-fa-ingrassare`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** birra fa ingrassare; la birra fa ingrassare la pancia; birra analcolica fa ingrassare; birra a dieta
- **Domande Google** (22/12/2026, hl=it):
  - **birra fa ingrassare**: Chi è a dieta può bere la birra?; Quanto fa ingrassare una birra al giorno?; Perché la birra fa gonfiare la pancia?; Che succede se bevi birra tutti i giorni?
  - **la birra fa ingrassare la pancia**: Smettere di bere birra fa dimagrire?; Quanto fa ingrassare una birra al giorno?; Cosa gonfia di più la pancia, il vino o la birra?; Cosa succede se si beve una birra tutti i giorni?
  - **birra analcolica fa ingrassare**: La birra analcolica fa gonfiare la pancia?; Quali sono le controindicazioni della birra analcolica?; Qual è la birra analcolica meno calorica?; La birra analcolica fa male al fegato?
  - **birra a dieta**: Chi è a dieta può bere la birra?; Quante calorie ha 33 cl di birra?; La birra fa ingrassare o fa solo gonfiare?; Qual è la birra che fa ingrassare meno?
- **Copertina:** pronta
- **Prompt copertina:** A glass of beer with foam on a wooden pub table next to a small bowl of olives, warm evening light. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** La 'pancia da birra': cosa dicono gli studi davvero. Birra analcolica a confronto. Mai incoraggiare a bere.

---

## 22. Proteine in polvere
- **Stato:** bozza pronta
- **Slug:** `proteine-in-polvere-fanno-male`
- **Pagina hub:** no · **Categoria:** Nutrizione
- **Ricerche:** proteine in polvere fanno male; proteine in polvere fanno male ai reni; proteine in polvere a cosa servono; proteine in polvere per dimagrire
- **Domande Google** (22/12/2026, hl=it):
  - **proteine in polvere fanno male**: Cosa succede se assumo proteine in polvere tutti i giorni?; Che problemi possono dare le proteine in polvere?; Quante volte a settimana prendere le proteine in polvere?; Come cambia il fisico con le proteine?
  - **proteine in polvere fanno male ai reni**: Quante proteine per non affaticare i reni?; Cosa succede se assumo proteine in polvere tutti i giorni?; Quali sono le proteine che fanno meno male ai reni?; Le proteine sono dannose per i reni?
  - **proteine in polvere a cosa servono**: Quando è consigliato prendere le proteine in polvere?; Come cambia il corpo con le proteine?; Cosa cambia tra creatina e proteine?; Si possono assumere proteine in polvere tutti i giorni?
  - **proteine in polvere per dimagrire**: Come usare le proteine in polvere per dimagrire?; Quali proteine in polvere per dimagrire?; Cosa succede al corpo quando si assumono proteine in polvere?; Quale proteina fa dimagrire?
- **Copertina:** pronta
- **Prompt copertina:** A plain unbranded shaker with a protein shake next to a scoop of powder, a banana and a bowl of oats on a kitchen counter. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Non ripetere proteine-fanno-male-ai-reni: lì il tema reni è già trattato, qui un paragrafo e il link. Link a quante-proteine-al-giorno, creatina-a-cosa-serve, quali-integratori-prendere. Nessun marchio.

---

## 23. Caffè
- **Stato:** bozza pronta
- **Slug:** `caffe-fa-male`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** caffè fa male; quanti caffè al giorno; caffè fa male al fegato; caffè a stomaco vuoto
- **Domande Google** (22/12/2026, hl=it):
  - **caffè fa male**: Perché è meglio non bere caffè?; Quali sono i danni del caffè?; Cosa succede se bevo caffè tutti i giorni?; Il caffè infiamma il corpo?
  - **quanti caffè al giorno**: Quanti caffè al giorno sono troppi?; Cosa succede se prendo 3 caffè al giorno?; Quanti caffè al giorno fanno bene al cuore?; Cosa succede se prendo 4 caffè al giorno?
  - **caffè fa male al fegato**: A quale organo fa male il caffè?; Le patate lesse sono dannose per il fegato?; Chi ha problemi di fegato può bere il caffè?; Cosa bere al mattino per il fegato?
  - **caffè a stomaco vuoto**: Perché non bere il caffè appena svegli?; È meglio bere il caffè prima o dopo colazione?; Il caffè a digiuno alza la glicemia?; Quali sono i benefici di bere caffè a digiuno?
- **Copertina:** pronta
- **Prompt copertina:** An Italian espresso cup on a saucer with a moka pot on a marble kitchen counter, morning light. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Limiti di caffeina EFSA (adulti, gravidanza). Rimando al medico per pressione, aritmie, gravidanza.

---

## 24. Dolcificanti
- **Stato:** bozza pronta
- **Slug:** `dolcificanti-fanno-male`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** dolcificanti fanno male; aspartame fa male; dolcificanti fanno ingrassare; stevia o zucchero
- **Domande Google** (22/12/2026, hl=it):
  - **dolcificanti fanno male**: Qual è il dolcificante che fa meno male?; Quali sono i dolcificanti cancerogeni?; Cosa fa più male, lo zucchero o il dolcificante?; Cosa succede al corpo se elimino i dolci?
  - **aspartame fa male**: Qual è peggio, lo zucchero o l'aspartame?; Quanto aspartame c'è in una coca zero?; Qual è il dolcificante più sicuro?; Cosa fa l'aspartame al corpo?
  - **dolcificanti fanno ingrassare**: I dolcificanti fanno gonfiare la pancia?; Qual è il dolcificante meno dannoso?; Quanti chili si perdono non mangiando dolci?; Cosa fa più male, il dolcificante o lo zucchero?
  - **stevia o zucchero**: Qual è il dolcificante più sano?; Quali sono le controindicazioni della stevia?; La stevia è meno dannosa dello zucchero?; 1 grammo di stevia corrisponde a quanto zucchero?
- **Copertina:** pronta
- **Prompt copertina:** A cup of coffee with small bowls of white sugar, stevia leaves and plain sweetener tablets beside it on a light table. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Aspartame: classificazione IARC 2023 e dose giornaliera accettabile JECFA/EFSA, spiegate senza allarmismi. Eritritolo: studi recenti con i loro limiti.

---

## 25. Prosciutto crudo
- **Stato:** bozza pronta
- **Slug:** `prosciutto-crudo-fa-ingrassare`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** prosciutto crudo fa ingrassare; prosciutto crudo a dieta; prosciutto crudo o cotto; prosciutto crudo sale pressione
- **Domande Google** (22/12/2026, hl=it):
  - **prosciutto crudo fa ingrassare**: Quanto prosciutto crudo si può mangiare a dieta?; Qual è l'affettato che fa ingrassare di meno?; Cosa succede se mangio prosciutto crudo tutti i giorni?; Quante calorie hanno 2 etti di prosciutto crudo?
  - **prosciutto crudo a dieta**: Quanto prosciutto crudo si può mangiare in dieta?; Quale prosciutto va bene per la dieta?; Quale affettato mangiare a dieta?; Quante calorie hanno 2 etti di prosciutto crudo?
  - **prosciutto crudo o cotto**: Quale prosciutto fa meno male, il crudo o il cotto?; Qual è il prosciutto più sano?; Qual è l'affettato più sano da mangiare?; Quale prosciutto è più digeribile, crudo o cotto?
  - **prosciutto crudo sale pressione**: Si può mangiare il prosciutto crudo se si ha la pressione alta?; Qual è il prosciutto con meno sale?; Che affettato mangiare con la pressione alta?; Quali sono i 10 alimenti che alzano la pressione?
- **Copertina:** pronta
- **Prompt copertina:** Thin slices of prosciutto crudo on a wooden board with melon slices and a few breadsticks. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Carni lavorate: classificazione IARC gruppo 1, spiegata in proporzione. Sale e pressione.

---

## 26. Zucchero
- **Stato:** bozza pronta
- **Slug:** `zucchero-fa-male`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** zucchero fa male; quanto zucchero al giorno; zucchero fa male al fegato; smettere di mangiare zucchero
- **Domande Google** (22/12/2026, hl=it):
  - **zucchero fa male**: Quali sono i danni dello zucchero?; Quanto zucchero al giorno non fa male?; Cosa succede al corpo se elimino lo zucchero?; Quali sono i segnali che stai assumendo troppi zuccheri?
  - **quanto zucchero al giorno**: Quanto zucchero al giorno non fa male?; Quanto zucchero c'è in 100 grammi di pasta?; Quali sono i segnali che stai assumendo troppi zuccheri?; Quanti cucchiaini di zucchero si possono mangiare in un giorno?
  - **zucchero fa male al fegato**: Qual è la cosa che fa più male al fegato?; Le patate lesse sono dannose per il fegato?; Quali dolci non fanno male al fegato?; Cosa mangiare per risanare il fegato?
  - **smettere di mangiare zucchero**: Cosa succede al corpo se si smette di mangiare zucchero?; Quanti kg si perdono togliendo lo zucchero?; Cosa succede dopo 30 giorni senza zucchero?; Quanto tempo ci mette il corpo a smaltire lo zucchero?
- **Copertina:** pronta
- **Prompt copertina:** A spoon of white sugar over a cup of coffee next to a bowl of sugar cubes and a few strawberries. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Zuccheri liberi: soglia OMS 10% e 5%. Differenza tra zucchero aggiunto e zucchero della frutta (link a frutta-fa-ingrassare se già uscito).

---

## 27. Bresaola
- **Stato:** bozza pronta
- **Slug:** `bresaola-fa-ingrassare`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** bresaola fa ingrassare; bresaola a dieta; bresaola sale; bresaola proteine
- **Domande Google** (22/12/2026, hl=it):
  - **bresaola fa ingrassare**: Quanta bresaola mangiare se si è a dieta?; Qual è l'affettato più dietetico?; Qual è più salutare, il prosciutto crudo o la bresaola?; Come mangiare la bresaola a dieta?
  - **bresaola a dieta**: Quanta bresaola mangiare se si è a dieta?; Quante calorie hanno 2 etti di bresaola?; Qual è l'affettato più dietetico?; Come mangiare la bresaola a dieta?
  - **bresaola sale**: Quanto sale ha la bresaola?; Qual è più salato, il prosciutto crudo o la bresaola?; Qual è il salume che contiene meno sale?; La bresaola è molto salata?
  - **bresaola proteine**: Qual è il salume più ricco di proteine?; A cosa fa bene mangiare la bresaola?; Quando non mangiare la bresaola?; 100 grammi di bresaola sono tanti?
- **Copertina:** pronta
- **Prompt copertina:** Thin slices of bresaola on a plate with rocket, shaved parmesan and a lemon wedge, carpaccio style. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Molte proteine e poco grasso, ma sale e carne lavorata: tutte e due le facce.

---

## 28. Gelato
- **Stato:** bozza pronta
- **Slug:** `gelato-fa-ingrassare`
- **Pagina hub:** sì · **Categoria:** Nutrizione
- **Ricerche:** gelato fa ingrassare; gelato la sera; gelato a dieta; gelato calorie
- **Domande Google** (22/12/2026, hl=it):
  - **gelato fa ingrassare**: Chi è a dieta può mangiare il gelato?; Quanto gelato si può mangiare in un giorno?; Qual è il gelato che fa ingrassare meno?; Se mangio gelato tutti i giorni, ingrasso?
  - **gelato la sera**: È consigliabile mangiare un gelato prima di dormire?; A che ora è meglio mangiare il gelato?; Cosa è sconsigliato mangiare la sera?; Il gelato dopo cena fa male?
  - **gelato a dieta**: Quali sono i gelati per la dieta?; Il gelato fa aumentare di peso?; Quante kcal hanno 2 palline di gelato?; Qual è il gelato meno calorico in assoluto?
  - **gelato calorie**: Quante kcal hanno 2 palline di gelato?; Chi è a dieta può mangiare il gelato?; Quante calorie ha un cono gelato a 2 gusti?; Quante calorie hanno 100 g di gelato artigianale?
- **Copertina:** pronta
- **Prompt copertina:** Two scoops of artisanal gelato, pistachio and lemon, in a small cup on a café table. Realistic editorial food photography, 16:9, natural window light, warm tones with a subtle turquoise accent in the props or background. No text, no logos, no labels, no brand marks, no packaging writing.
- **Note:** Gelato artigianale vs industriale, frutta vs creme. Nessun marchio.
