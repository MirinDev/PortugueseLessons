// ============================================================
// AULA 4: Ir a / no / pra e o que está acontecendo agora (degrau A2/B1)
// Degraus: 1) cumprimentos e ser  2) perguntas e estar/gostar  3) ter, ir, fazer, futuro
// 4) lugares (ao, no, pra) + presente x estar + gerúndio + pretérito perfeito.
// Imagens: imagens/aula4/lugares.svg e agora.svg (troque pelas suas, se quiser).
// ============================================================

registrarAula({
  id: "aula4",
  idioma: "pt",
  tema: "Places, now and the past",
  titulo: "Lesson 4: Going places, now and yesterday",
  descricao: "Ir + ao / no / pra, aonde vs onde, how you go (de ônibus), the difference between the simple present and estar + gerúndio, and the pretérito perfeito (fui, fiz, tive, estudei, comi).",

  partes: [

    {
      tipo: "dialogo",
      titulo: "Where to?",
      legenda: "Ttrolki and Kirisita both go to the gym today. They talk on the phone.",
      falas: [
        ["Ttrolki", "Oi, Kirisita! Você está livre agora?", "Hi, Kirisita! Are you free now?"],
        ["Kirisita", "Estou, sim! Eu vou ao mercado primeiro. Aonde você vai?", "I am! I'm going to the supermarket first. Where are you going?"],
        ["Ttrolki", "Eu vou pra academia, mas antes eu vou passar na padaria.", "I'm going to the gym, but first I'm going to stop by the bakery."],
        ["Kirisita", "Que coincidência! Eu também vou pra academia, depois de ir no mercado.", "What a coincidence! I'm also going to the gym, after going to the supermarket."],
        ["Ttrolki", "Então a gente se encontra lá! Eu ainda estou em casa.", "Then we'll meet there! I'm still at home."],
        "Ten minutes later",
        ["Kirisita", "Alô, Ttrolki! Você está onde?", "Hello, Ttrolki! Where are you?"],
        ["Ttrolki", "Eu estou na padaria. Vem pra cá!", "I'm at the bakery. Come here!"],
        ["Kirisita", "Tá bom! Eu já estou indo.", "Okay! I'm already on my way."],
      ],
      verbos: [
        ["vou", "eu", "ir", "to go"],
        ["vai", "você", "ir", "to go"],
        ["vou passar", "eu", "passar", "to stop by / to pass"],
        ["estou", "eu", "estar", "to be"],
        ["está", "você", "estar", "to be"],
      ],
      nota: "<b>Vou passar</b> = “I'm going to stop by” (ir + infinitive, as in lesson 3). <b>Depois de ir</b> = “after going”: after <b>depois de</b> the verb stays in the infinitive. <b>A gente se encontra lá</b> = “we meet there”. <b>Alô</b> is how you answer a phone call. <b>Tá bom</b> = “okay” (<b>tá</b> is the everyday short form of <b>está</b>).",
    },

    {
      tipo: "tabela",
      titulo: "Going to a place: ao, no, pra",
      imagem: ["lugares1.svg", "lugares2.svg", "lugares3.svg"],
      legenda: "1: being at a place. 2: on the way (ir + a / para). 3: going in (ir + no / na).",
      origem: [["Eu vou ao mercado primeiro.", "I'm going to the supermarket first."], ["Eu vou pra academia, mas antes eu vou passar na padaria.", "I'm going to the gym, but first I'm going to stop by the bakery."], ["Eu também vou pra academia, depois de ir no mercado.", "I'm also going to the gym, after going to the supermarket."], ["Eu estou na padaria.", "I'm at the bakery."], ["Vem pra cá!", "Come here!"]],
      intro: "After <b>ir</b> (to go) you will hear three little words for the same idea, and all of them sound natural. They also merge with the word for “the” (<b>o / a</b>): you have to recognize every version.",
      colunas: ["Português", "Made of", "English", "Español"],
      linhas: [
        ["Eu vou {{ao}} mercado.", "a + o", "I'm going to the market.", "Voy al mercado."],
        ["Eu vou {{à}} feira.", "a + a", "I'm going to the fair.", "Voy a la feria."],
        ["Eu vou {{no}} mercado.", "em + o", "I'm going to the market.", "Voy al mercado."],
        ["Eu vou {{na}} padaria.", "em + a", "I'm going to the bakery.", "Voy a la panadería."],
        ["Eu vou {{pro}} mercado.", "para + o", "I'm going to the market.", "Voy al mercado."],
        ["Eu vou {{pra}} academia.", "para + a", "I'm going to the gym.", "Voy al gimnasio."],
        ["Vem {{pra}} cá!", "no “the” before cá / lá", "Come here!", "¡Ven para acá!"],
        ["Eu estou {{na}} padaria.", "being, not going: em + a", "I'm at the bakery.", "Estoy en la panadería."],
      ],
      nota: "None of them is “the right one”: <b>ao / à</b>, <b>no / na</b> and <b>pra / pro</b> all mean “to” after <b>ir</b>. What matters is the difference between <b>going</b> (<b>ir</b> + ao / no / pra) and <b>being</b> (<b>estar</b> + em / no / na). With <b>casa</b> there is no “the”: <b>pra casa</b>, <b>em casa</b>. In Spanish both are written with the same <i>a</i> or <i>en</i> you already know: <i>voy a</i>, <i>estoy en</i>.",
    },

    {
      tipo: "frases",
      titulo: "Aonde? Onde?",
      origem: [["Aonde você vai?", "Where are you going?"], ["Você está onde?", "Where are you?"]],
      itens: [
        ["Aonde você vai?", "Where are you going?", "{{aonde}} = to where. It goes with {{ir}}: movement."],
        ["Você está onde?", "Where are you?", "{{onde}} = where. It goes with {{estar}}: a place where you are."],
        ["Onde você mora?", "Where do you live?", "Also {{onde}}: you live in a place, you do not go to it."],
      ],
      nota: "Many people say <b>Onde você vai?</b> in everyday speech too, but <b>aonde</b> is the form that matches <b>ir</b>.",
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “Eu vou ___ padaria.”",
      opcoes: ["na", "à", "pra", "para a", "em", "de"],
      correta: ["na", "à", "pra", "para a"],
      dica: "Going to a place: em + a, a + a or para + a all work. Not just “em” or “de”.",
      explicacao: "All natural: {{Eu vou na padaria}} (em + a), {{Eu vou à padaria}} (a + a), {{Eu vou pra padaria}} (para + a)."
    },

    {
      tipo: "ordenar",
      rotulo: "Practice",
      pergunta: "Say: “I'm going to Kirisita's house.”",
      palavras: ["Eu", "vou", "pra", "casa", "da", "Kirisita."],
      alternativas: ["Eu vou na casa da Kirisita.", "Eu vou à casa da Kirisita."],
      explicacao: "Eu vou pra casa da Kirisita."
    },

    {
      tipo: "dialogo",
      titulo: "What are you doing?",
      legenda: "Ttrolki is at home making a barbecue. He calls Kirisita.",
      falas: [
        ["Ttrolki", "Oi, Kirisita! O que você está fazendo?", "Hi, Kirisita! What are you doing?"],
        ["Kirisita", "Oi, Ttrolki! Eu estou livre agora. Eu estou só descansando.", "Hi, Ttrolki! I'm free now. I'm just resting."],
        ["Ttrolki", "Que bom! Eu estou fazendo um churrasco. Vem pra cá!", "Great! I'm making a barbecue. Come over!"],
        ["Kirisita", "Você sempre faz a carne?", "Do you always make the meat?"],
        ["Ttrolki", "Não! Normalmente eu faço a salada, mas hoje eu estou fazendo a carne.", "No! Normally I make the salad, but today I'm making the meat."],
        ["Kirisita", "Que legal! Eu já estou indo!", "How nice! I'm already on my way!"],
      ],
      verbos: [
        ["está fazendo", "você", "fazer", "to do / to make"],
        ["estou fazendo", "eu", "fazer", "to do / to make"],
        ["faz", "você", "fazer", "to do / to make"],
        ["faço", "eu", "fazer", "to do / to make"],
        ["estou descansando", "eu", "descansar", "to rest"],
        ["estou", "eu", "estar", "to be"],
      ],
      nota: "<b>Estou livre</b> = I'm free (available). <b>Só</b> = just / only. <b>Normalmente</b> = normally. <b>Fazer um churrasco</b> = to have a barbecue.",
    },

    {
      tipo: "tabela",
      titulo: "What is happening now: estar + gerúndio",
      origem: [["O que você está fazendo?", "What are you doing?"], ["Eu estou só descansando.", "I'm just resting."], ["Eu estou fazendo um churrasco.", "I'm making a barbecue."], ["Eu já estou indo!", "I'm already on my way!"]],
      intro: "To say what is happening <b>right now</b>, use <b>estar</b> + a verb ending in <b>-ndo</b>. This verb form is called the <b>gerúndio</b>. Only <b>estar</b> changes; the gerúndio stays the same.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{Eu estou}} descansando.", "I am resting.", "Estoy descansando."],
        ["O que {{você está}} fazendo?", "What are you doing?", "¿Qué estás haciendo?"],
        ["{{A gente está}} fazendo um churrasco.", "We are making a barbecue.", "Estamos haciendo un asado."],
        ["{{Vocês estão}} chegando?", "Are you (all) arriving?", "¿Ustedes están llegando?"],
      ],
      nota: "In speech, <b>estou</b> becomes <b>tô</b> and <b>está</b> becomes <b>tá</b>: <b>Eu tô estudando. Você tá fazendo o quê?</b> Both ways are natural.",
    },

    {
      tipo: "tabela",
      titulo: "Making the gerúndio",
      intro: "Take the infinitive, drop the final <b>-r</b> and add <b>-ndo</b>: the vowel stays the same. It is regular for every verb, including <b>ir</b>.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{estudar}} → estudando", "studying", "estudiando"],
        ["{{descansar}} → descansando", "resting", "descansando"],
        ["{{comer}} → comendo", "eating", "comiendo"],
        ["{{fazer}} → fazendo", "doing / making", "haciendo"],
        ["{{abrir}} → abrindo", "opening", "abriendo"],
        ["{{ir}} → indo", "going", "yendo"],
      ],
      nota: "<b>-ar → -ando</b>, <b>-er → -endo</b>, <b>-ir → -indo</b>. Spanish uses <i>-ando</i> and <i>-iendo</i>.",
    },

    {
      tipo: "tabela",
      titulo: "Present or estar + gerúndio?",
      imagem: "agora.svg",
      legenda: "Left: what you do in general. Right: what you are doing now.",
      origem: [["Você sempre faz a carne?", "Do you always make the meat?"], ["Normalmente eu faço a salada, mas hoje eu estou fazendo a carne.", "Normally I make the salad, but today I'm making the meat."], ["O que você está fazendo?", "What are you doing?"]],
      intro: "Both are called “present”, but they say different things. The simple present is for habits, routines and facts. <b>Estar + gerúndio</b> is for what is happening now, or around now.",
      colunas: ["Português", "When", "English", "Español"],
      linhas: [
        ["Você sempre {{faz}} a carne?", "routine / habit", "Do you always make the meat?", "¿Siempre haces la carne?"],
        ["Normalmente eu {{faço}} a salada.", "what you usually do", "Normally I make the salad.", "Normalmente hago la ensalada."],
        ["Hoje eu {{estou fazendo}} a carne.", "now / these days", "Today I'm making the meat.", "Hoy estoy haciendo la carne."],
        ["O que você {{faz}}?", "your job, in general", "What do you do (for a living)?", "¿A qué te dedicas?"],
        ["O que você {{está fazendo}}?", "right now", "What are you doing (right now)?", "¿Qué estás haciendo?"],
      ],
      nota: "Be careful: <b>O que você faz?</b> usually asks about your <b>job</b>. To ask what someone is doing at this moment, use <b>O que você está fazendo?</b> In Spanish the plain present is often used for “right now” too (<i>¿Qué haces?</i>); in Portuguese, for “right now” use <b>estar + gerúndio</b>.",
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Eu}} estou ___ agora.",
      dica: "estudar",
      resposta: "estudando",
      explicacao: "{{estudar}} → {{estudando}}: drop -r, add -ndo."
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “Silêncio! O bebê ___ agora.”",
      opcoes: ["está dormindo", "dorme", "dormir", "vai dormindo"],
      correta: "está dormindo",
      dica: "It is happening right now.",
      explicacao: "Right now: {{está dormindo}}. {{Ele dorme}} would describe a habit."
    },

    {
      tipo: "dialogo",
      titulo: "On the way",
      legenda: "Kirisita and DennisDev are going to Ttrolki's barbecue.",
      falas: [
        ["Kirisita", "DennisDev, você vai pra casa do Ttrolki hoje?", "DennisDev, are you going to Ttrolki's house today?"],
        ["DennisDev", "Vou, sim! Eu já estou no ônibus. Eu estou indo pra lá agora.", "Yes, I am! I'm already on the bus. I'm going there now."],
        ["Kirisita", "Eu vou de carro, depois do trabalho. O que o Ttrolki está fazendo?", "I'm going by car, after work. What is Ttrolki doing?"],
        ["DennisDev", "Ele está fazendo um churrasco. A gente vai comer muita carne!", "He's making a barbecue. We're going to eat a lot of meat!"],
        ["Kirisita", "Que delícia! Eu já estou saindo do trabalho!", "How delicious! I'm already leaving work!"],
      ],
      verbos: [
        ["vai", "você", "ir", "to go"],
        ["vou", "eu", "ir", "to go"],
        ["estou indo", "eu", "ir", "to go"],
        ["estou saindo", "eu", "sair", "to leave / to go out"],
        ["está fazendo", "ele", "fazer", "to do / to make"],
      ],
      nota: "<b>Vou, sim!</b> = “Yes, I am!”: the verb alone is a full answer. <b>Ir pra lá</b> = to go there.",
    },

    {
      tipo: "frases",
      titulo: "How do you go? de ônibus, de carro",
      origem: [["Eu vou de carro, depois do trabalho.", "I'm going by car, after work."], ["Eu já estou no ônibus.", "I'm already on the bus."]],
      itens: [
        ["Eu vou de carro.", "I'm going by car.", "{{de}} + vehicle: {{de carro}}, {{de ônibus}}, {{de metrô}}, {{de bicicleta}}."],
        ["Eu vou a pé.", "I'm going on foot.", "{{a pé}} = on foot (no {{de}})."],
        ["Eu estou no ônibus.", "I'm on the bus.", "But when you are inside: {{no ônibus}}, {{no carro}}, {{no metrô}}."],
      ],
      nota: "<b>Going</b> by car = <b>de carro</b>. <b>Being</b> in the car = <b>no carro</b>. Same difference as <b>ir</b> and <b>estar</b>.",
    },

    {
      tipo: "frases",
      titulo: "Já and ainda",
      origem: [["Eu ainda estou em casa.", "I'm still at home."], ["Eu já estou indo.", "I'm already on my way."], ["Eu já estou no ônibus.", "I'm already on the bus."]],
      itens: [
        ["Eu ainda estou em casa.", "I'm still at home.", "{{ainda}} = still."],
        ["Eu já estou indo.", "I'm already on my way.", "{{já}} = already. Very common when you are about to arrive."],
        ["Eu ainda não estou pronto.", "I'm not ready yet.", "{{ainda não}} = not yet."],
      ],
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “Eu vou ___ ônibus.” (by bus)",
      opcoes: ["de", "no", "em", "pra"],
      correta: "de",
      dica: "How you go: de + vehicle.",
      explicacao: "{{Eu vou de ônibus}}. But where you are: {{Eu estou no ônibus}}."
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Eu}} já estou ___ pra lá.",
      dica: "ir",
      resposta: "indo",
      explicacao: "{{ir}} → {{indo}}: {{Eu já estou indo}}."
    },

    {
      tipo: "ligar",
      rotulo: "Practice",
      pergunta: "Match each question with a natural answer.",
      pares: [
        ["Aonde você vai?",           "Eu vou ao mercado."],
        ["Onde você está?",           "Eu estou em casa."],
        ["O que você faz?",           "Eu sou professor."],
        ["O que você está fazendo?",  "Eu estou estudando."],
      ],
      explicacao: "{{aonde}} + {{ir}}, {{onde}} + {{estar}}. {{Faz}} = in general; {{está fazendo}} = now."
    },

    {
      tipo: "dialogo",
      titulo: "Yesterday",
      legenda: "Kirisita asks Pão about his day off.",
      falas: [
        ["Kirisita", "Oi, Pão! O que você fez ontem?", "Hi, Pão! What did you do yesterday?"],
        ["Pão", "Ontem eu fui à casa dos meus pais. A gente fez um churrasco!", "Yesterday I went to my parents' house. We had a barbecue!"],
        ["Kirisita", "Que legal! Seus irmãos foram também?", "How nice! Did your brothers go too?"],
        ["Pão", "Foram, sim! Meu irmão cozinhou e eu comi demais.", "Yes, they did! My brother cooked and I ate too much."],
        ["Pão", "E você? Foi trabalhar?", "And you? Did you go to work?"],
        ["Kirisita", "Eu não fui. Eu tive muito trabalho e estudei português até tarde.", "I didn't go. I had a lot of work and I studied Portuguese until late."],
        ["Pão", "Que pena! Você terminou tudo?", "What a pity! Did you finish everything?"],
        ["Kirisita", "Terminei, sim! Hoje eu estou livre.", "I did! Today I'm free."],
      ],
      verbos: [
        ["fui", "eu", "ir", "to go"],
        ["fez", "você", "fazer", "to do / to make"],
        ["fez", "a gente", "fazer", "to do / to make"],
        ["foram", "eles", "ir", "to go"],
        ["cozinhou", "ele", "cozinhar", "to cook"],
        ["comi", "eu", "comer", "to eat"],
        ["tive", "eu", "ter", "to have"],
        ["estudei", "eu", "estudar", "to study"],
        ["terminou", "você", "terminar", "to finish"],
      ],
      nota: "<b>Comer demais</b> = to eat too much. <b>Até tarde</b> = until late. <b>Foram, sim!</b> = “Yes, they did!”: the verb alone is a full answer, as in <b>Vou, sim!</b> <b>Foi trabalhar?</b> = “Did you go to work?” (ir + infinitive).",
    },

    {
      tipo: "tabela",
      titulo: "The past: regular verbs",
      origem: [["Eu tive muito trabalho e estudei português até tarde.", "I had a lot of work and I studied Portuguese until late."], ["Meu irmão cozinhou e eu comi demais.", "My brother cooked and I ate too much."], ["Você terminou tudo?", "Did you finish everything?"], ["Terminei, sim!", "I did!"]],
      intro: "To talk about something that is <b>finished</b> (yesterday, last week), use the <b>pretérito perfeito</b>. The ending shows who: <b>-ar</b> verbs end in <b>-ei, -ou, -ou, -aram</b>; <b>-er</b> and <b>-ir</b> verbs end in <b>-i, -eu, -eu, -eram / -iram</b>. <b>A gente</b> takes the <b>você</b> form.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{Eu estudei}} português até tarde.", "I studied Portuguese until late.", "Estudié portugués hasta tarde."],
        ["{{Você estudou}} português ontem?", "Did you study Portuguese yesterday?", "¿Estudiaste portugués ayer?"],
        ["{{A gente estudou}} português junto.", "We studied Portuguese together.", "Estudiamos portugués juntos."],
        ["{{Vocês estudaram}} português.", "You (all) studied Portuguese.", "Estudiaron portugués."],
        ["{{Eu comi}} demais.", "I ate too much.", "Comí demasiado."],
        ["{{Você comeu}} carne?", "Did you eat meat?", "¿Comiste carne?"],
        ["{{A gente comeu}} pizza.", "We ate pizza.", "Comimos pizza."],
        ["{{Vocês comeram}} tudo?", "Did you (all) eat everything?", "¿Comieron todo?"],
      ],
      nota: "The <b>-ir</b> verbs follow <b>-er</b>: <b>abri, abriu, abriram</b>. The stress matters: <b>estudo</b> (present) and <b>estudou</b> (past, “he/you studied”) are different words. In Spanish the endings are similar (<i>estudié, estudió, estudiaron</i>).",
    },

    {
      tipo: "tabela",
      titulo: "The past: ir, fazer, ter",
      origem: [["O que você fez ontem?", "What did you do yesterday?"], ["Ontem eu fui à casa dos meus pais.", "Yesterday I went to my parents' house."], ["A gente fez um churrasco!", "We had a barbecue!"], ["Seus irmãos foram também?", "Did your brothers go too?"], ["Eu tive muito trabalho e estudei português até tarde.", "I had a lot of work and I studied Portuguese until late."]],
      intro: "Three verbs you already use have <b>irregular</b> past forms, and they are everywhere: <b>ir</b> → fui, <b>fazer</b> → fiz, <b>ter</b> → tive. Learn them as they are.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{Eu fui}} ao cinema.", "I went to the movies.", "Fui al cine."],
        ["{{Você foi}} ao cinema?", "Did you go to the movies?", "¿Fuiste al cine?"],
        ["{{A gente foi}} ao cinema.", "We went to the movies.", "Fuimos al cine."],
        ["{{Vocês foram}} ao cinema?", "Did you (all) go to the movies?", "¿Fueron al cine?"],
        ["{{Eu fiz}} o jantar.", "I made dinner.", "Hice la cena."],
        ["O que {{você fez}}?", "What did you do?", "¿Qué hiciste?"],
        ["{{A gente fez}} um bolo.", "We made a cake.", "Hicimos un pastel."],
        ["{{Vocês fizeram}} o jantar?", "Did you (all) make dinner?", "¿Hicieron la cena?"],
        ["{{Eu tive}} aula.", "I had class.", "Tuve clase."],
        ["{{Você teve}} aula?", "Did you have class?", "¿Tuviste clase?"],
        ["{{A gente teve}} aula.", "We had class.", "Tuvimos clase."],
        ["{{Vocês tiveram}} aula?", "Did you (all) have class?", "¿Tuvieron clase?"],
      ],
      nota: "<b>Ir</b> and <b>ser</b> share the same past forms: <b>fui, foi, foram</b>. <b>Ele foi ao cinema</b> = he went to the movies; <b>Ele foi professor</b> = he was a teacher. Context tells you which one.",
    },

    {
      tipo: "tabela",
      titulo: "Habit, past, now, future",
      intro: "The four ways to talk about time that you have now, with the same verb:",
      colunas: ["Português", "When", "English", "Español"],
      linhas: [
        ["Todo dia eu {{estudo}} português.", "habit", "Every day I study Portuguese.", "Todos los días estudio portugués."],
        ["Ontem eu {{estudei}} português.", "finished, past", "Yesterday I studied Portuguese.", "Ayer estudié portugués."],
        ["Agora eu {{estou estudando}} português.", "right now", "Right now I'm studying Portuguese.", "Ahora estoy estudiando portugués."],
        ["Amanhã eu {{vou estudar}} português.", "future", "Tomorrow I'm going to study Portuguese.", "Mañana voy a estudiar portugués."],
      ],
      nota: "Past time words: <b>ontem</b> (yesterday), <b>anteontem</b> (the day before yesterday), <b>ontem à noite</b> (last night), <b>semana passada</b> (last week).",
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "Ontem {{eu}} ___ à casa dos meus pais.",
      dica: "ir",
      resposta: "fui",
      explicacao: "{{Eu fui}}: irregular past of {{ir}}."
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “Ontem a gente ___ um churrasco.”",
      opcoes: ["fez", "faz", "fiz", "fazer"],
      correta: "fez",
      dica: "Past + a gente: the você form.",
      explicacao: "{{A gente fez}}: same form as {{você fez}}."
    },

    {
      tipo: "ordenar",
      rotulo: "Practice",
      pergunta: "Say: “Yesterday I studied Portuguese until late.”",
      palavras: ["Ontem", "eu", "estudei", "português", "até", "tarde."],
      alternativas: ["Eu estudei português até tarde ontem."],
      explicacao: "Ontem eu estudei português até tarde."
    },

    {
      tipo: "teoria",
      titulo: "Summary",
      texto: `
        <ul>
          <li>Going: <b>ir</b> + <b>ao / à</b>, <b>no / na</b> or <b>pra / pro</b>. Being: <b>estar</b> + <b>em / no / na</b>.</li>
          <li><b>Aonde</b> goes with <b>ir</b>; <b>onde</b> goes with <b>estar</b> and <b>morar</b>.</li>
          <li>How you go: <b>de</b> carro, <b>de</b> ônibus, <b>a</b> pé. Where you are: <b>no</b> ônibus.</li>
          <li><b>Estar + gerúndio</b> = happening now: <b>estou descansando</b>, <b>está fazendo</b>. In speech: <b>tô</b>, <b>tá</b>.</li>
          <li>Simple present = habits and facts: <b>Normalmente eu faço a salada.</b> <b>O que você faz?</b> (job).</li>
          <li>Past (finished): <b>estudei, estudou, estudaram</b>; <b>comi, comeu, comeram</b>. Irregular: <b>fui</b>, <b>fiz</b>, <b>tive</b>. <b>A gente</b> uses the <b>você</b> form.</li>
          <li><b>Já</b> = already, <b>ainda</b> = still, <b>ainda não</b> = not yet.</li>
        </ul>
        <p>Press <b>Finish</b> to complete the lesson.</p>`
    },
  ],
});
