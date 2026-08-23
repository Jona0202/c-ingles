/**
 * Cambridge English Learning Path Dataset
 * Covers CEFR A1+ to B1 + Listening Lab + Software Dev English
 */
const DATA = {
  f1: {
    title: "Fase 1 · Cimientos (A1+)",
    levels: [
      {
        tag: "NIVEL 1 · LA BASE",
        desc: "Una regla por ejercicio. Si fallas aquí, vuelve a la cápsula correspondiente antes de seguir.",
        mc: [
          { q: "She ___ in a bank.", opts: ["work", "works", "working"], a: 1, exp: "Con she / he / it el verbo lleva -s: she works." },
          { q: "___ you like coffee?", opts: ["Do", "Does", "Are"], a: 0, exp: "Preguntas en presente simple con I / you / we / they usan Do." },
          { q: "There ___ some milk in the fridge.", opts: ["is", "are", "be"], a: 0, exp: "Milk es incontable, así que va en singular: there is." },
          { q: "He ___ speak three languages.", opts: ["can", "cans", "can to"], a: 0, exp: "Can nunca cambia (nada de -s) y nunca lleva to." },
          { q: "My parents ___ in Huancayo.", opts: ["lives", "live", "living"], a: 1, exp: "Parents es plural (they) → verbo sin -s: live." },
          { q: "I saw ___ at the market this morning.", opts: ["she", "her", "hers"], a: 1, exp: "Después del verbo va el pronombre objeto: her." }
        ],
        fill: [
          { q: "___ she go to the gym on Mondays?", hint: "auxiliar", ans: ["does"], show: "Does", exp: "Pregunta en 3.ª persona: Does she go…? El verbo vuelve a su forma base." },
          { q: "How ___ apples do you need?", hint: "much / many", ans: ["many"], show: "many", exp: "Apples se puede contar → many. Much es para incontables (much time, much money)." },
          { q: "We ___ at home last night.", hint: "be", ans: ["were"], show: "were", exp: "Pasado de be: was (I / he / she / it) y were (you / we / they)." },
          { q: "___ do you get to work? By bus.", hint: "question word", ans: ["how"], show: "How", exp: "Preguntar el modo → How." }
        ],
        order: [],
        fix: []
      },
      {
        tag: "NIVEL 2 · EN CONTEXTO",
        desc: "Frases más largas, distractores más finos, y los formatos de ordenar y corregir.",
        mc: [
          { q: "Yesterday I ___ to the market.", opts: ["go", "went", "gone"], a: 1, exp: "Yesterday pide pasado simple: go → went (irregular). Gone solo va con have." },
          { q: "Look! It ___ right now.", opts: ["rains", "is raining", "raining"], a: 1, exp: "Right now = en este momento → presente continuo: is + -ing." },
          { q: "___ is that woman? She's my aunt.", opts: ["What", "Who", "Where"], a: 1, exp: "Preguntamos por una persona → Who." },
          { q: "The meeting is ___ Monday ___ 9 a.m.", opts: ["on / at", "in / on", "at / in"], a: 0, exp: "On + días, at + horas: on Monday at 9." },
          { q: "This is ___ phone. Mine is at home.", opts: ["Ana", "Ana's", "of Ana"], a: 1, exp: "Posesión de personas con 's: Ana's phone = el teléfono de Ana." },
          { q: "___ there any bananas?", opts: ["Is", "Are", "Do"], a: 1, exp: "Bananas es plural → Are there any…?" }
        ],
        fill: [
          { q: "My sister ___ vegetables.", hint: "not / like", ans: ["doesnt like", "does not like"], show: "doesn't like", exp: "Negación en 3.ª persona: doesn't + verbo en forma base (sin -s)." },
          { q: "I ___ that movie last week.", hint: "see", ans: ["saw"], show: "saw", exp: "Last week pide pasado simple; see es irregular: see → saw." },
          { q: "Give the money to ___ . He is waiting.", hint: "pronombre: he", ans: ["him"], show: "him", exp: "Objeto → him (a él)." },
          { q: "My birthday is ___ July.", hint: "in / on / at", ans: ["in"], show: "in", exp: "In + meses y años: in July." },
          { q: "That isn't your bag, it's ___ .", hint: "posesivo: I", ans: ["mine"], show: "mine", exp: "Pronombre posesivo: mine = mío." },
          { q: "She ___ on Sundays.", hint: "not / work", ans: ["doesnt work", "does not work"], show: "doesn't work", exp: "Negación en 3.ª persona: doesn't + verbo base." }
        ],
        order: [
          { words: ["work", "where", "she", "does"], ans: "where does she work", show: "Where does she work?", exp: "Fórmula QUASM: Question word + Auxiliary + Subject + Main verb." },
          { words: ["early", "I", "get up", "usually"], ans: "i usually get up early", show: "I usually get up early.", exp: "Los adverbios de frecuencia (usually, always, never) van antes del verbo." },
          { words: ["is", "this", "how much", "shirt"], ans: "how much is this shirt", show: "How much is this shirt?", exp: "Preguntar precio: How much + is + sujeto." },
          { words: ["her", "I", "yesterday", "called"], ans: "i called her yesterday", show: "I called her yesterday.", exp: "Pronombre objeto después del verbo: called her." }
        ],
        fix: [
          { q: "She <u>don't</u> like coffee.", ans: ["doesnt", "does not"], show: "doesn't", exp: "Con she / he / it la negación es doesn't." },
          { q: "I <u>goed</u> to the park yesterday.", ans: ["went"], show: "went", exp: "Go es irregular: el pasado es went, no goed." },
          { q: "He can <u>to swim</u> very well.", ans: ["swim"], show: "swim", exp: "Después de can va el verbo base, sin to." },
          { q: "There <u>is</u> two chairs in the room.", ans: ["are"], show: "are", exp: "Chairs es plural → there are." },
          { q: "<u>Does</u> you work on Saturdays?", ans: ["do"], show: "Do", exp: "Con you el auxiliar es do, no does." }
        ]
      },
      {
        tag: "NIVEL 3 · RETO",
        desc: "Estructuras combinadas y trampas de examen. Si superas esto, la fase es tuya.",
        mc: [
          { q: "My brother ___ work on Sundays, but I do.", opts: ["doesn't", "don't", "isn't"], a: 0, exp: "3.ª persona negativa → doesn't + verbo base; el contraste but I do confirma el auxiliar do." },
          { q: "___ any sugar in the kitchen? — No, there isn't.", opts: ["Is there", "Are there", "There is"], a: 0, exp: "Sugar es incontable → Is there…? Y en pregunta, el verbo va primero." },
          { q: "What ___ right now? — I'm making dinner.", opts: ["do you do", "are you doing", "you are doing"], a: 1, exp: "Right now → presente continuo, y con orden de pregunta: are you doing." }
        ],
        fill: [
          { q: "Last night we ___ out because it was raining.", hint: "not / go", ans: ["didnt go", "did not go"], show: "didn't go", exp: "Pasado negativo: didn't + verbo base (¡no went!)." },
          { q: "___ does your father do? — He's a driver.", hint: "question word", ans: ["what"], show: "What", exp: "Para preguntar la profesión: What does he do?, no Who." },
          { q: "We're ___ my grandmother next weekend.", hint: "visit (plan)", ans: ["going to visit"], show: "going to visit", exp: "Plan ya decidido → going to + verbo." }
        ],
        order: [
          { words: ["are there", "how many", "in your class", "students"], ans: "how many students are there in your class", show: "How many students are there in your class?", exp: "How many + sustantivo + are there + lugar." }
        ],
        fix: [
          { q: "She didn't <u>went</u> to the party.", ans: ["go"], show: "go", exp: "Después de didn't el verbo vuelve a base: didn't go." },
          { q: "My parents <u>doesn't</u> live with me.", ans: ["dont", "do not"], show: "don't", exp: "Parents es plural → don't." }
        ]
      }
    ]
  },

  f2: {
    title: "Fase 2 · Comunicación (A2)",
    levels: [
      {
        tag: "NIVEL 1 · LA BASE",
        desc: "Una regla por ejercicio. Si fallas aquí, vuelve a la cápsula correspondiente antes de seguir.",
        mc: [
          { q: "This exercise is ___ than the last one.", opts: ["more easy", "easier", "easiest"], a: 1, exp: "Easy es un adjetivo corto: comparativo con -er → easier than." },
          { q: "You ___ wear a helmet. It's the law.", opts: ["must", "can", "would"], a: 0, exp: "Obligación fuerte (es la ley) → must." },
          { q: "Would you like ___ water?", opts: ["any", "some", "many"], a: 1, exp: "En ofrecimientos y peticiones amables se usa some, aunque sea pregunta." },
          { q: "Take an umbrella. It ___ rain later.", opts: ["might", "must", "should to"], a: 0, exp: "Posibilidad: might + verbo = puede que llueva." },
          { q: "I've worked in sales ___ three years.", opts: ["since", "for", "from"], a: 1, exp: "Three years es un período → for." }
        ],
        fill: [
          { q: "Have you ever ___ to Cusco?", hint: "be", ans: ["been"], show: "been", exp: "Present perfect: have + participio. Be → been." },
          { q: "He's the ___ player on the team.", hint: "tall", ans: ["tallest"], show: "tallest", exp: "Superlativo de adjetivo corto: the + -est → the tallest." },
          { q: "We don't have ___ time. Hurry up!", hint: "much / many", ans: ["much"], show: "much", exp: "Time es incontable → much. Many es para contables." },
          { q: "This coffee is ___ hot. I can't drink it.", hint: "demasiado", ans: ["too"], show: "too", exp: "Too + adjetivo = demasiado caliente." },
          { q: "Is there ___ milk left?", hint: "some / any", ans: ["any"], show: "any", exp: "En preguntas y negativas → any." }
        ],
        order: [],
        fix: []
      },
      {
        tag: "NIVEL 2 · EN CONTEXTO",
        desc: "Frases más largas, distractores más finos, y los formatos de ordenar y corregir.",
        mc: [
          { q: "I ___ sushi before. It's delicious!", opts: ["never tried", "have never tried", "never have try"], a: 1, exp: "Experiencia sin fecha → present perfect: have + participio." },
          { q: "Don't worry, I ___ carry those boxes for you.", opts: ["will", "going to", "would"], a: 0, exp: "Decisión tomada en el momento (ofrecerse a ayudar) → will." },
          { q: "She's very good ___ selling online.", opts: ["in", "on", "at"], a: 2, exp: "Good at + -ing. Las preposiciones se aprenden en bloque: good at, interested in." },
          { q: "She finished ___ the report an hour ago.", opts: ["write", "to write", "writing"], a: 2, exp: "Finish + -ing: finished writing." },
          { q: "This bag is ___ expensive. I won't buy it.", opts: ["too", "enough", "very much"], a: 0, exp: "Too + adjetivo = demasiado: too expensive." },
          { q: "He drives very ___ .", opts: ["careful", "carefully", "carefull"], a: 1, exp: "Modo → adverbio con -ly: carefully." },
          { q: "Is this jacket big ___ for you?", opts: ["too", "enough", "many"], a: 1, exp: "Adjetivo + enough: big enough = lo bastante grande." }
        ],
        fill: [
          { q: "I've lived in Huancayo ___ 2020.", hint: "for / since", ans: ["since"], show: "since", exp: "Since + punto de inicio (2020, Monday). For + período (for six years)." },
          { q: "I want ___ English this year.", hint: "learn", ans: ["to learn"], show: "to learn", exp: "Want siempre va con to + verbo: want to learn." },
          { q: "I'm not sure. She ___ be at home.", hint: "posibilidad", ans: ["might", "could"], show: "might", exp: "Posibilidad: might / could + verbo base." },
          { q: "I enjoy ___ with my customers.", hint: "talk", ans: ["talking"], show: "talking", exp: "Enjoy + -ing: enjoy talking." },
          { q: "She sings very ___ .", hint: "beautiful", ans: ["beautifully"], show: "beautifully", exp: "Adverbio de modo: beautiful → beautifully." }
        ],
        order: [
          { words: ["visited", "have", "London", "you", "ever"], ans: "have you ever visited london", show: "Have you ever visited London?", exp: "Pregunta en present perfect: Have + sujeto + ever + participio." },
          { words: ["than", "is", "taller", "my brother", "me"], ans: "my brother is taller than me", show: "My brother is taller than me.", exp: "Comparativo: adjetivo con -er + than." },
          { words: ["enough", "isn't", "big", "this box"], ans: "this box isnt big enough", show: "This box isn't big enough.", exp: "Adjetivo + enough: big enough." },
          { words: ["might", "late", "be", "she", "tonight"], ans: "she might be late tonight", show: "She might be late tonight.", exp: "Might + verbo base: posibilidad." }
        ],
        fix: [
          { q: "I have <u>saw</u> that movie three times.", ans: ["seen"], show: "seen", exp: "Present perfect usa el participio: have seen." },
          { q: "This phone is <u>more cheap</u> than that one.", ans: ["cheaper"], show: "cheaper", exp: "Cheap es corto: comparativo con -er → cheaper." },
          { q: "She has worked here <u>since</u> five years.", ans: ["for"], show: "for", exp: "Five years es un período → for." },
          { q: "I want <u>learning</u> English.", ans: ["to learn"], show: "to learn", exp: "Want + to + verbo: want to learn." },
          { q: "How <u>much</u> customers came today?", ans: ["many"], show: "many", exp: "Customers se puede contar → how many." }
        ]
      },
      {
        tag: "NIVEL 3 · RETO",
        desc: "Estructuras combinadas y trampas de examen. Si superas esto, la fase es tuya.",
        mc: [
          { q: "I ___ my keys! I can't find them anywhere.", opts: ["lost", "have lost", "was losing"], a: 1, exp: "El resultado importa ahora (no las encuentro) → present perfect: have lost." },
          { q: "This is ___ restaurant in the city — and also the most expensive.", opts: ["better", "the best", "the most good"], a: 1, exp: "Superlativo irregular: good → the best." },
          { q: "You ___ pay in cash; we accept cards too.", opts: ["mustn't", "don't have to", "must"], a: 1, exp: "No es necesario (hay alternativa) → don't have to. Mustn't sería prohibido." }
        ],
        fill: [
          { q: "I've known her ___ we were children.", hint: "for / since", ans: ["since"], show: "since", exp: "Since + punto de inicio, incluso si es una frase entera." },
          { q: "He isn't old ___ to drive yet.", hint: "suficiente", ans: ["enough"], show: "enough", exp: "Adjetivo + enough + to: old enough to drive." },
          { q: "I think our team ___ tonight.", hint: "win", ans: ["will win", "ll win"], show: "will win", exp: "Predicción con opinión (I think) → will." }
        ],
        order: [
          { words: ["it's", "the best", "pizza", "I've", "ever", "eaten"], ans: "its the best pizza ive ever eaten", show: "It's the best pizza I've ever eaten.", exp: "Superlativo + present perfect con ever: combinación clásica de examen." }
        ],
        fix: [
          { q: "This is the <u>most cheapest</u> option we have.", ans: ["cheapest"], show: "cheapest", exp: "Nunca dobles el superlativo: the cheapest, sin most." },
          { q: "She has lived here <u>during</u> ten years.", ans: ["for"], show: "for", exp: "Período de tiempo con present perfect → for, no during." }
        ]
      }
    ]
  },

  f3: {
    title: "Fase 3 · Autonomía (B1)",
    levels: [
      {
        tag: "NIVEL 1 · LA BASE",
        desc: "Una regla por ejercicio. Si fallas aquí, vuelve a la cápsula correspondiente antes de seguir.",
        mc: [
          { q: "If I ___ more time, I would travel.", opts: ["have", "had", "would have"], a: 1, exp: "Segundo condicional (hipótesis): If + pasado, would + verbo." },
          { q: "She's the customer ___ always pays on time.", opts: ["who", "which", "whose"], a: 0, exp: "Para personas se usa who (o that). Which es para cosas." },
          { q: "I ___ play soccer every day when I was a kid.", opts: ["used to", "use to", "am used to"], a: 0, exp: "Hábito del pasado que ya no haces: used to + verbo." },
          { q: "I've been ___ English for three months.", opts: ["study", "studying", "studied"], a: 1, exp: "Present perfect continuous: have been + -ing → duración hasta ahora." },
          { q: "Please turn ___ the lights before you leave.", opts: ["off", "away", "up"], a: 0, exp: "Phrasal verb: turn off = apagar." }
        ],
        fill: [
          { q: "If it rains, we ___ home.", hint: "stay", ans: ["will stay", "ll stay"], show: "will stay", exp: "Primer condicional: If + presente, will + verbo." },
          { q: "I ___ to eat meat, but now I'm vegetarian.", hint: "hábito pasado", ans: ["used"], show: "used", exp: "Used to + verbo = hábito del pasado: I used to eat meat." },
          { q: "She has been working here ___ five years.", hint: "for / since", ans: ["for"], show: "for", exp: "For + período de tiempo (five years). Since + punto de inicio." },
          { q: "I've ___ eaten, thanks. I'm full.", hint: "ya (afirmativo)", ans: ["already"], show: "already", exp: "Already = ya, en afirmativas, antes del participio." },
          { q: "Can you turn ___ the radio? I love this song.", hint: "encender", ans: ["on"], show: "on", exp: "Turn on = encender." }
        ],
        order: [],
        fix: []
      },
      {
        tag: "NIVEL 2 · EN CONTEXTO",
        desc: "Frases más largas, distractores más finos, y los formatos de ordenar y corregir.",
        mc: [
          { q: "The house ___ in 1990.", opts: ["built", "was built", "is build"], a: 1, exp: "Voz pasiva en pasado: was / were + participio → was built." },
          { q: "He said he ___ tired.", opts: ["is", "was", "be"], a: 1, exp: "Reported speech: el tiempo retrocede un paso. I am tired → he said he was tired." },
          { q: "Wait, I've ___ arrived. Give me a minute.", opts: ["yet", "just", "already"], a: 1, exp: "Acabo de llegar → have just + participio." },
          { q: "Have you sent the order ___ ?", opts: ["already", "just", "yet"], a: 2, exp: "En preguntas, yet va al final: …yet? = ¿ya…?" },
          { q: "I stayed home ___ I was tired.", opts: ["so", "because", "although"], a: 1, exp: "Causa → because: porque estaba cansado." },
          { q: "It was raining, ___ we took a taxi.", opts: ["because", "although", "so"], a: 2, exp: "Consecuencia → so: así que tomamos un taxi." },
          { q: "She told me she ___ help me the next day.", opts: ["will", "would", "wants"], a: 1, exp: "Reported speech: will → would." }
        ],
        fill: [
          { q: "This song ___ by The Beatles.", hint: "write", ans: ["was written"], show: "was written", exp: "Pasiva en pasado: was + participio. Write → written." },
          { q: "If I ___ you, I would apologize.", hint: "be", ans: ["were", "was"], show: "were", exp: "Segundo condicional: If I were you… (were es la forma clásica para todas las personas)." },
          { q: "___ it was expensive, I bought it.", hint: "aunque", ans: ["although"], show: "Although", exp: "Although = aunque: contraste entre dos ideas." },
          { q: "The packages ___ every morning.", hint: "deliver (pasiva)", ans: ["are delivered"], show: "are delivered", exp: "Pasiva en presente: are + participio → are delivered." },
          { q: "He said he ___ from Huancayo.", hint: "be", ans: ["was"], show: "was", exp: "Reported speech: is → was." }
        ],
        order: [
          { words: ["rich", "if", "I", "would", "were", "I", "travel"], ans: "if i were rich i would travel", show: "If I were rich, I would travel.", exp: "Segundo condicional: If + pasado, would + verbo." },
          { words: ["been", "how long", "you", "waiting", "have"], ans: "how long have you been waiting", show: "How long have you been waiting?", exp: "Duración hasta ahora: How long + have you been + -ing." },
          { words: ["yet", "finished", "haven't", "I"], ans: "i havent finished yet", show: "I haven't finished yet.", exp: "Yet al final de la frase negativa: todavía no." },
          { words: ["was", "the store", "in 2024", "opened"], ans: "the store was opened in 2024", show: "The store was opened in 2024.", exp: "Pasiva en pasado: was + participio." }
        ],
        fix: [
          { q: "If I <u>will have</u> time, I will call you.", ans: ["have"], show: "have", exp: "Primer condicional: después de if va presente, no will." },
          { q: "The email was <u>send</u> this morning.", ans: ["sent"], show: "sent", exp: "Pasiva: be + participio → was sent." },
          { q: "She's the doctor <u>which</u> helped my mom.", ans: ["who"], show: "who", exp: "Para personas: who (o that), no which." },
          { q: "I <u>use to</u> live in Huancayo.", ans: ["used to"], show: "used to", exp: "En afirmativo es used to (con -d): I used to live… " },
          { q: "He said he <u>is</u> coming the next day.", ans: ["was"], show: "was", exp: "Reported speech: is → was." }
        ]
      },
      {
        tag: "NIVEL 3 · RETO",
        desc: "Estructuras combinadas y trampas de examen. Si superas esto, la fase es tuya.",
        mc: [
          { q: "I wouldn't do that if I ___ you.", opts: ["were", "am", "will be"], a: 0, exp: "Segundo condicional con la condición al final: if I were you." },
          { q: "The results ___ tomorrow morning.", opts: ["will announce", "will be announced", "are announcing"], a: 1, exp: "Pasiva con futuro: will be + participio." },
          { q: "She asked me where ___ .", opts: ["did I live", "I lived", "do I live"], a: 1, exp: "Pregunta reportada: orden de afirmación y el tiempo retrocede: I lived." }
        ],
        fill: [
          { q: "I've been learning English ___ I decided to grow my business.", hint: "for / since", ans: ["since"], show: "since", exp: "Since + el momento en que algo empezó (aunque sea una frase entera)." },
          { q: "If we ___ , we'll miss the bus.", hint: "not / hurry", ans: ["dont hurry", "do not hurry"], show: "don't hurry", exp: "Primer condicional: if + presente (negativo con don't)." },
          { q: "The bridge ___ by local engineers in the 1980s.", hint: "build (pasiva)", ans: ["was built"], show: "was built", exp: "Pasiva en pasado + agente con by: was built by…" }
        ],
        order: [
          { words: ["she", "would", "travel", "if", "she", "had", "more time"], ans: "if she had more time she would travel", show: "If she had more time, she would travel.", exp: "Segundo condicional completo: If + pasado, would + verbo." }
        ],
        fix: [
          { q: "I look forward to <u>hear</u> from you.", ans: ["hearing"], show: "hearing", exp: "Look forward to + -ing: aquí to es preposición, no infinitivo." },
          { q: "He told <u>to me</u> he was leaving.", ans: ["me"], show: "me", exp: "Tell + persona directa: told me. (Say sí usa to: said to me.)" }
        ]
      }
    ]
  },

  tec: {
    title: "Bonus · Inglés Técnico para Software",
    levels: [
      {
        tag: "NIVEL 1 · LEER",
        desc: "El inglés que encuentras en errores, documentación y la interfaz.",
        mc: [
          { q: "The app ___ when I open the camera.", opts: ["crashes", "crash", "crashing"], a: 0, exp: "The app = 3.ª persona → crashes (se cierra sola)." },
          { q: "Please ___ the server before the update.", opts: ["restart", "restarting", "restarted"], a: 0, exp: "Instrucción → imperativo: verbo en forma base." },
          { q: "I can't ___ in with my password.", opts: ["log", "login", "to log"], a: 0, exp: "Como verbo va separado: log in. Login (junto) es el sustantivo." },
          { q: "We store the data ___ a database.", opts: ["in", "on", "at"], a: 0, exp: "In a database, in the cloud. On para plataformas: on GitHub." }
        ],
        fill: [
          { q: "Did you ___ the changes before closing?", hint: "save", ans: ["save"], show: "save", exp: "Después de did, el verbo vuelve a base: Did you save…?" },
          { q: "How ___ users do we have this month?", hint: "much / many", ans: ["many"], show: "many", exp: "Users se cuenta → many." },
          { q: "There isn't ___ documentation for this library.", hint: "much / many", ans: ["much"], show: "much", exp: "Documentation es incontable → much." },
          { q: "I'm ___ on the login page today.", hint: "work", ans: ["working"], show: "working", exp: "Lo que haces hoy / ahora → presente continuo: I'm working on…" }
        ],
        order: [],
        fix: []
      },
      {
        tag: "NIVEL 2 · ESCRIBIR",
        desc: "Commits, issues y mensajes al equipo.",
        mc: [
          { q: "The bug ___ in yesterday's release.", opts: ["fixed", "was fixed", "has fixed"], a: 1, exp: "Pasiva + tiempo específico (yesterday) → was fixed." },
          { q: "I've ___ finished the review — merging now.", opts: ["yet", "just", "still"], a: 1, exp: "Acabo de terminar → have just + participio." },
          { q: "If the request ___ , the app shows an error.", opts: ["fails", "will fail", "failed"], a: 0, exp: "La lógica if/else usa primer condicional: if + presente." },
          { q: "We had to roll ___ the deploy.", opts: ["back", "down", "off"], a: 0, exp: "Roll back = revertir. De ahí viene el sustantivo rollback." }
        ],
        fill: [
          { q: "This function is ___ slow. We need to optimize it.", hint: "demasiado", ans: ["too"], show: "too", exp: "Too + adjetivo: too slow = demasiado lenta." },
          { q: "The reports ___ automatically every night.", hint: "generate (pasiva)", ans: ["are generated"], show: "are generated", exp: "Pasiva en presente: are + participio." },
          { q: "Have you ___ the cause of the bug yet?", hint: "find", ans: ["found"], show: "found", exp: "Participio irregular: find → found." },
          { q: "I look forward to ___ with your team.", hint: "work", ans: ["working"], show: "working", exp: "Look forward to + -ing: frase clave para correos." }
        ],
        order: [
          { words: ["was", "the new version", "last night", "deployed"], ans: "the new version was deployed last night", show: "The new version was deployed last night.", exp: "Pasiva en pasado: sujeto + was + participio + tiempo." }
        ],
        fix: [
          { q: "We need to buy new <u>softwares</u>.", ans: ["software"], show: "software", exp: "Software es incontable: nunca lleva plural." },
          { q: "Can you send me the <u>informations</u>?", ans: ["information"], show: "information", exp: "Information es incontable: sin plural y sin a." }
        ]
      },
      {
        tag: "NIVEL 3 · SONAR PRO",
        desc: "Reuniones, reported speech y los errores que delatan al hispanohablante.",
        mc: [
          { q: "She said the API ___ ready by Friday.", opts: ["will be", "would be", "is"], a: 1, exp: "Reported speech: will → would." },
          { q: "___ deploying on Fridays — it's risky.", opts: ["Avoid", "Avoid to", "To avoiding"], a: 0, exp: "Consejo en imperativo + avoid + -ing: Avoid deploying." },
          { q: "This is the endpoint ___ handles authentication.", opts: ["who", "that", "what"], a: 1, exp: "Para cosas → that (o which). Who es solo para personas." }
        ],
        fill: [
          { q: "If I ___ you, I would refactor this module.", hint: "be", ans: ["were", "was"], show: "were", exp: "Segundo condicional para dar opinión: If I were you…" },
          { q: "We've been debugging this issue ___ Monday.", hint: "for / since", ans: ["since"], show: "since", exp: "Since + punto de inicio: desde el lunes." },
          { q: "Let me know if anything ___ after the update.", hint: "break", ans: ["breaks"], show: "breaks", exp: "If + presente; anything es 3.ª persona → breaks." }
        ],
        order: [
          { words: ["been", "the pull request", "has", "reviewed"], ans: "has the pull request been reviewed", show: "Has the pull request been reviewed?", exp: "Pregunta en pasiva con present perfect: Has + sujeto + been + participio." }
        ],
        fix: [
          { q: "I <u>am agree</u> with your solution.", ans: ["agree"], show: "agree", exp: "Agree es verbo, no adjetivo: I agree (nunca I am agree)." },
          { q: "We <u>discussed about</u> the architecture yesterday.", ans: ["discussed"], show: "discussed", exp: "Discuss no lleva about: discuss the architecture." }
        ]
      }
    ]
  }
};

/* ---------- Laboratorio de dictado (Listening Lab) ---------- */
const DICT = [
  { lv: 1, text: "What do you do?", es: "¿A qué te dedicas?", trap: "Weak forms: la frase suena como un solo bloque, whaddaya-du." },
  { lv: 1, text: "I get up at seven every day.", es: "Me levanto a las siete todos los días.", trap: "Linking: get up at suena ge-tu-pat." },
  { lv: 1, text: "Can I have a cup of coffee?", es: "¿Me das una taza de café?", trap: "Reducción: cup of suena cuppa; can suena débil, c'n." },
  { lv: 1, text: "There are a lot of people here.", es: "Hay mucha gente aquí.", trap: "Reducción: lot of suena lotta; there are casi desaparece." },
  { lv: 1, text: "Where are you from?", es: "¿De dónde eres?", trap: "Linking: where are se encadena, wherer-yu-from." },
  { lv: 1, text: "What time is it?", es: "¿Qué hora es?", trap: "What time se une: wha-time; is it suena isit." },
  { lv: 1, text: "I don't like it at all.", es: "No me gusta nada.", trap: "Linking: at all suena a-tol; don't se reduce." },
  { lv: 1, text: "He works a lot on weekends.", es: "Trabaja mucho los fines de semana.", trap: "Linking en cadena: works-a-lot-on suena como una sola palabra." },
  { lv: 2, text: "I've been waiting for an hour.", es: "Llevo una hora esperando.", trap: "Contracción I've + linking: for an hour suena fo-ra-nauer." },
  { lv: 2, text: "She should have told me earlier.", es: "Debió decírmelo antes.", trap: "Should have se contrae: should've (suena shoulda)." },
  { lv: 2, text: "What are you going to do tonight?", es: "¿Qué vas a hacer esta noche?", trap: "Doble reducción: what are you → whaddaya; going to → gonna." },
  { lv: 2, text: "I don't know what you mean.", es: "No sé a qué te refieres.", trap: "I don't know suena dunno; what you suena wha-chu." },
  { lv: 2, text: "I can't do it tonight.", es: "No puedo hacerlo esta noche.", trap: "Can débil suena kn; can't suena fuerte y seco: aquí es can't." },
  { lv: 2, text: "Could you give me a hand?", es: "¿Me echas una mano?", trap: "Could you suena cud-ya; give me suena gimme." },
  { lv: 2, text: "We're out of coffee again.", es: "Otra vez nos quedamos sin café.", trap: "Out of suena outta; we're casi desaparece." },
  { lv: 2, text: "Let me know when you get there.", es: "Avísame cuando llegues.", trap: "Let me suena lemme; get there se une: ge-there." },
  { lv: 3, text: "If I'd known, I would have called you.", es: "Si lo hubiera sabido, te habría llamado.", trap: "Contracciones dobles: I'd (I had) y would have → would've." },
  { lv: 3, text: "You must have left your keys at home.", es: "Debes de haber dejado tus llaves en casa.", trap: "Must have suena must've (musta)." },
  { lv: 3, text: "It turned out to be better than I expected.", es: "Resultó ser mejor de lo que esperaba.", trap: "Phrasal verb turned out + linking: turn-dout." },
  { lv: 3, text: "I was about to give up when it finally worked.", es: "Estaba a punto de rendirme cuando por fin funcionó.", trap: "About to suena abouta; give up se une: gi-vup." },
  { lv: 3, text: "I should've asked for help earlier.", es: "Debí pedir ayuda antes.", trap: "Should've suena shoulda; asked for se une: ask-tfor." },
  { lv: 3, text: "There's nothing we can do about it.", es: "No hay nada que podamos hacer al respecto.", trap: "About it suena abou-dit (la t se suaviza en acento americano)." },
  { lv: 3, text: "I'd rather stay home if you don't mind.", es: "Prefiero quedarme en casa, si no te importa.", trap: "La d de I'd casi no se oye: suena I-rather." },
  { lv: 3, text: "It's not as easy as it looks.", es: "No es tan fácil como parece.", trap: "As easy as se encadena: a-sea-sy-as." }
];

/* ---------- Discriminación auditiva (Ear Training) ---------- */
const DISC = [
  { say: "I can't come tomorrow.", opts: ["I can come tomorrow.", "I can't come tomorrow.", "I can come to borrow."], a: 1, exp: "Can débil suena kn; can't suena fuerte y seco: aquí hubo golpe de voz." },
  { say: "They walked to the station.", opts: ["They walk to the station.", "They walked to the station.", "They work at the station."], a: 1, exp: "El pasado -ed tras k suena t: walkt. Sin esa t, sería presente." },
  { say: "I've seen that movie.", opts: ["I seen that movie.", "I've seen that movie.", "I see that movie."], a: 1, exp: "La contracción I've es un soplo brevísimo antes de seen." },
  { say: "She's going to buy it.", opts: ["She's going to buy it.", "She's gone to buy it.", "She wants to buy it."], a: 0, exp: "Going to suena gonna; gone sonaría más corto y cerrado." },
  { say: "What do you want to do?", opts: ["What do you want to do?", "Where do you want to go?", "What did you want to do?"], a: 0, exp: "Whaddaya + wanna: dos reducciones seguidas en una sola frase." },
  { say: "He can swim very well.", opts: ["He can't swim very well.", "He can swim very well.", "He comes with me as well."], a: 1, exp: "Aquí can es débil (kn): la frase fluye sin el golpe seco de can't." },
  { say: "We should have called first.", opts: ["We should call first.", "We should have called first.", "We shouldn't have called first."], a: 1, exp: "Should have suena shoulda; la negativa añadiría un n't seco." },
  { say: "I heard it on the radio.", opts: ["I heard it on the radio.", "I hurt it on the radio.", "I heard him on the radio."], a: 0, exp: "Heard termina en d (vibra); hurt termina en t (seca). Y era it, no him." }
];
