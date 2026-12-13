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
      titulo: "After the gym",
      legenda: "Context: Ttrolki and Kirisita have just finished their workout at the gym. Before going their separate ways, they make plans to meet at the supermarket.",
      falas: [
        ["Ttrolki", "Kirisita, você vai pra academia?", "Kirisita, are you going to the gym?"],
        ["Kirisita", "Vou, sim! Mas eu vou passar no mercado primeiro.", "Yes, I will! But I'll stop by the market first."],
        ["Ttrolki", "Que coincidência! Eu vou passar no mercado também. Vamos juntos?", "What a coincidence! I'm going to the market too. Shall we go together?"],
        ["Kirisita", "Claro! E depois podemos ir para a academia juntos.", "Sure! And then we can go to the gym together."],
        ["Ttrolki", "Combinado!", "Deal!"],
      ],
      verbos: [
        ["está", "você", "estar", "to be"],
        ["estou", "eu", "estar", "to be"],
        ["vou passar", "eu", "ir + passar", "I'm going to stop by"],
        ["vamos", "a gente / nós", "ir", "we go / let's"],
        ["se encontra", "a gente", "encontrar-se", "meet each other"],
      ],
      nota: "<b>Vou passar</b> = I'm going to stop by. <b>Primeiro</b> = first. <b>Depois de ir no mercado</b> = after going to the supermarket.",
    },

    {
      tipo: "tabela",
      titulo: "Going to a place: ao, no, pra",
      imagem: "lugares.svg",
      legenda: "Three moments: being at a place, going towards it, and entering it.",
      origem: [["Kirisita, você está livre depois da academia?", "Kirisita, are you free after the gym?"], ["Estou, sim! Mas eu vou passar no mercado primeiro.", "Yes, I am! But I'm going to stop by the supermarket first."], ["Que coincidência! Eu vou passar no mercado também. Vamos nos encontrar lá?", "What a coincidence! I'm going to stop by the supermarket too. Shall we meet there?"], ["A gente se encontra na entrada.", "We'll meet at the entrance."], ["Combinado! Até daqui a pouco.", "It's a plan! See you in a bit."]],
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
      origem: [["Laurie, você vai pra casa da Olga hoje?", "Laurie, are you going to Olga's house today?"], ["Eu estou indo pra lá agora.", "I'm going there now."]],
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
      pergunta: "Complete: “Eu vou ___ padaria.” Select a natural option.",
      opcoes: ["na", "à", "pra", "em"],
      correta: ["na", "à", "pra"],
      dica: "Padaria is feminine. Try em + a, a + a, or para + a.",
      explicacao: "All three are natural in Brazilian Portuguese: {{na padaria}} (em + a), {{à padaria}} (a + a), and {{pra padaria}} (para + a)."
    },

    {
      tipo: "ordenar",
      rotulo: "Practice",
      pergunta: "Say: “I'm going to Olga's house.”",
      palavras: ["Eu", "vou", "pra", "casa", "da", "Olga."],
      alternativas: ["Eu vou na casa da Olga.", "Eu vou à casa da Olga."],
      explicacao: "Eu vou pra casa da Olga."
    },

    {
      tipo: "dialogo",
      titulo: "Are you free this weekend?",
      legenda: "Ttrolki calls Kirisita to ask what she is doing. He invites her to a barbecue with today's group: Alu, Laurie, Olga, DennisDev and pão will be there too.",
      falas: [
        ["Ttrolki", "Oi, Kirisita! O que você está fazendo?", "Hi, Kirisita! What are you doing?"],
        ["Kirisita", "Oi! Nada. Estou livre. E você?", "Hi! Nothing right now. I'm free. And you?"],
        ["Ttrolki", "Também estou livre. Você quer vir a um churrasco comigo?", "I'm free too. Do you want to come to a barbecue with me?"],
        ["Kirisita", "Quero! Quem vai?", "I do! Who's going?"],
        ["Ttrolki", "Alu, Laurie, Olga, DennisDev e pão também vão. Vai ser lá em casa!", "Alu, Laurie, Olga, DennisDev and pão are coming too. It'll be at my place!"],
        ["Kirisita", "Que legal! Que horas?", "Great! What time?"],
        ["Ttrolki", "Às sete. Te espero lá!", "At seven. I'll be waiting for you!"],
      ],
      verbos: [
        ["está fazendo", "você", "fazer", "to do / to make"],
        ["estou", "eu", "estar", "to be"],
        ["quer", "você", "querer", "to want"],
        ["quero", "eu", "querer", "I want to"],
        ["vai", "você / ele", "ir", "to go"],
        ["vão", "eles", "ir", "to go"],
      ],
      nota: "<b>Você quer vir?</b> = Do you want to come? <b>Churrasco</b> = barbecue / cookout.",
    },

    {
      tipo: "tabela",
      titulo: "What is happening now: estar + gerúndio",
      origem: [["Oi, Kirisita! O que você está fazendo?", "Hi, Kirisita! What are you doing?"], ["Oi! Nada agora. Estou livre. E você?", "Hi! Nothing right now. I'm free. And you?"], ["Também estou livre. Você quer vir a um churrasco comigo?", "I'm free too. Do you want to come to a barbecue with me?"]],
      intro: "To say what is happening <b>right now</b>, use <b>estar</b> + a verb ending in <b>-ndo</b>. This verb form is called the <b>gerúndio</b>. Only <b>estar</b> changes; the gerúndio stays the same.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{Eu estou}} estudando.", "I am studying.", "Estoy estudiando."],
        ["O que {{você está}} fazendo?", "What are you doing?", "¿Qué estás haciendo?"],
        ["{{A gente está}} cozinhando.", "We are cooking.", "Estamos cocinando."],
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
        ["{{cozinhar}} → cozinhando", "cooking", "cocinando"],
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
      origem: [["Oi, Kirisita! O que você está fazendo?", "Hi, Kirisita! What are you doing?"], ["Ela está cozinhando. A gente vai comer lasanha!", "She's cooking. We're going to eat lasagna!"]],
      intro: "Both are called “present”, but they say different things. The simple present is for habits, routines and facts. <b>Estar + gerúndio</b> is for what is happening now, or around now.",
      colunas: ["Português", "When", "English", "Español"],
      linhas: [
        ["Você {{cozinha}} todo dia?", "routine / habit", "Do you cook every day?", "¿Cocinas todos los días?"],
        ["Hoje eu {{estou cozinhando}}.", "now / these days", "Today I'm cooking.", "Hoy estoy cocinando."],
        ["Normalmente eu {{como}} na rua.", "what you usually do", "Normally I eat out.", "Normalmente como en la calle."],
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
      legenda: "Kirisita and Laurie plan to meet at Olga's.",
      falas: [
        ["Kirisita", "Laurie, você vai pra casa da Olga hoje?", "Laurie, are you going to Olga's house today?"],
        ["Laurie", "Vou, sim! Eu já estou no ônibus. Eu estou indo pra lá agora.", "Yes, I am! I'm already on the bus. I'm going there now."],
        ["Kirisita", "Eu vou de carro, depois do trabalho. O que a Olga está fazendo?", "I'm going by car, after work. What is Olga doing?"],
        ["Laurie", "Ela está cozinhando. A gente vai comer lasanha!", "She's cooking. We're going to eat lasagna!"],
        ["Kirisita", "Que delícia! Eu já estou saindo do trabalho!", "How delicious! I'm already leaving work!"],
      ],
      verbos: [
        ["vai", "você", "ir", "to go"],
        ["vou", "eu", "ir", "to go"],
        ["estou indo", "eu", "ir", "to go"],
        ["estou saindo", "eu", "sair", "to leave / to go out"],
        ["está fazendo", "ela", "fazer", "to do / to make"],
        ["está cozinhando", "ela", "cozinhar", "to cook"],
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
      origem: [["Eu já estou saindo do trabalho!", "I'm already leaving work!"], ["Eu estou indo pra lá agora.", "I'm going there now."], ["Eu já estou no ônibus.", "I'm already on the bus."]],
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
      legenda: "Kirisita asks Olga about her day off.",
      falas: [
        ["Kirisita", "Oi, Olga! O que você fez ontem?", "Hi, Olga! What did you do yesterday?"],
        ["Olga", "Ontem eu fui à casa dos meus pais. A gente fez um churrasco!", "Yesterday I went to my parents' house. We had a barbecue!"],
        ["Kirisita", "Que legal! Seus irmãos foram também?", "How nice! Did your brothers go too?"],
        ["Olga", "Foram, sim! Meu irmão cozinhou e eu comi demais.", "Yes, they did! My brother cooked and I ate too much."],
        ["Kirisita", "Eu não fui. Fiquei em casa e aprendi português até tarde.", "I didn't go. I stayed home and studied Portuguese until late."],
        ["Olga", "Que pena! Você terminou tudo?", "What a pity! Did you finish everything?"],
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
        ["aprendi português", "eu", "aprender português", "to learn Portuguese"],
        ["terminou", "você", "terminar", "to finish"],
      ],
      nota: "<b>Comer demais</b> = to eat too much. <b>Até tarde</b> = until late. <b>Foram, sim!</b> = “Yes, they did!”: the verb alone is a full answer, as in <b>Vou, sim!</b>",
    },

    {
      tipo: "tabela",
      titulo: "The past: regular verbs",
      origem: [["Ontem eu fui à casa dos meus pais. A gente fez um churrasco!", "Yesterday I went to my parents' house. We had a barbecue!"], ["Eu não fui. Fiquei em casa e aprendi português até tarde.", "I didn't go. I stayed home and studied Portuguese until late."], ["Meu irmão cozinhou e eu comi demais.", "My brother cooked and I ate too much."], ["Você terminou tudo?", "Did you finish everything?"], ["Terminei, sim!", "I did!"]],
      intro: "To talk about something that is <b>finished</b> (yesterday, last week), use the <b>pretérito perfeito</b>. The ending shows who: <b>-ar</b> verbs end in <b>-ei, -ou, -ou, -aram</b>; <b>-er</b> and <b>-ir</b> verbs end in <b>-i, -eu, -eu, -eram / -iram</b>. <b>A gente</b> takes the <b>você</b> form.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{Eu estudei}} até tarde.", "I studied until late.", "Estudié hasta tarde."],
        ["{{Você estudou}} ontem?", "Did you study yesterday?", "¿Estudiaste ayer?"],
        ["{{A gente estudou}} junto.", "We studied together.", "Estudiamos juntos."],
        ["{{Vocês estudaram}} muito.", "You (all) studied a lot.", "Estudiaron mucho."],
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
      origem: [["Oi, Olga! O que você fez ontem?", "Hi, Olga! What did you do yesterday?"], ["Ontem eu fui à casa dos meus pais. A gente fez um churrasco!", "Yesterday I went to my parents' house. We had a barbecue!"], ["Seus irmãos foram também?", "Did your brothers go too?"], ["Eu não fui. Fiquei em casa e aprendi português até tarde.", "I didn't go. I stayed home and studied Portuguese until late."]],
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
        ["Todo dia eu {{estudo}}.", "habit", "Every day I study.", "Todos los días estudio."],
        ["Ontem eu {{estudei}}.", "finished, past", "Yesterday I studied.", "Ayer estudié."],
        ["Agora eu {{estou estudando}}.", "right now", "Right now I'm studying.", "Ahora estoy estudiando."],
        ["Amanhã eu {{vou estudar}}.", "future", "Tomorrow I'm going to study.", "Mañana voy a estudiar."],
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
      pergunta: "Say: “Yesterday I studied until late.”",
      palavras: ["Ontem", "eu", "estudei", "até", "tarde."],
      alternativas: ["Eu estudei até tarde ontem."],
      explicacao: "Ontem eu estudei até tarde."
    },

    {
      tipo: "teoria",
      titulo: "Summary",
      texto: `
        <ul>
          <li>Going: <b>ir</b> + <b>ao / à</b>, <b>no / na</b> or <b>pra / pro</b>. Being: <b>estar</b> + <b>em / no / na</b>.</li>
          <li><b>Aonde</b> goes with <b>ir</b>; <b>onde</b> goes with <b>estar</b> and <b>morar</b>.</li>
          <li>How you go: <b>de</b> carro, <b>de</b> ônibus, <b>a</b> pé. Where you are: <b>no</b> ônibus.</li>
          <li><b>Estar + gerúndio</b> = happening now: <b>estou estudando</b>, <b>está cozinhando</b>. In speech: <b>tô</b>, <b>tá</b>.</li>
          <li>Simple present = habits and facts: <b>Você cozinha todo dia?</b> <b>O que você faz?</b> (job).</li>
          <li>Past (finished): <b>estudei, estudou, estudaram</b>; <b>comi, comeu, comeram</b>. Irregular: <b>fui</b>, <b>fiz</b>, <b>tive</b>. <b>A gente</b> uses the <b>você</b> form.</li>
          <li><b>Já</b> = already, <b>ainda</b> = still, <b>ainda não</b> = not yet.</li>
        </ul>
        <p>Press <b>Finish</b> to complete the lesson.</p>`
    },
  ],
});
