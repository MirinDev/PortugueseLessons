// ============================================================
// AULA 3: Mais verbos e planos (degrau A2/B1)
// Degraus: 1) cumprimentos e ser  2) perguntas e estar/gostar  3) ter, ir, fazer,
// verbos em -er/-ir, querer/poder, planos e conectores.
// ============================================================

registrarAula({
  id: "aula3",
  idioma: "pt",
  tema: "Verbs and plans",
  titulo: "Lesson 3: Have, go, do, want and plans",
  descricao: "Plans with the futuro composto (ir + infinitive), going places (pra, ao, no, em), ter, fazer, -er/-ir verbs, querer/poder and connectors.",

  partes: [

    {
      tipo: "dialogo",
      titulo: "Weekend plans",
      legenda: "Two friends talk about their weekend. Look for the future: who is going to do what?",
      falas: [
        ["Olga", "Oi, ALU! O que você vai fazer no fim de semana?", "Hi, ALU! What are you going to do this weekend?"],
        ["ALU", "No sábado eu vou ao cinema com o Ttrolki. E você?", "On Saturday I'm going to the movies with Ttrolki. And you?"],
        ["Olga", "Eu vou pra casa dos meus pais. A gente vai fazer um churrasco! Eu faço a salada.", "I'm going to my parents' house. We're going to have a barbecue! I'll make the salad."],
        ["ALU", "Que legal! E no domingo?", "How nice! And on Sunday?"],
        ["Olga", "No domingo eu vou à praia. E você?", "On Sunday I'm going to the beach. And you?"],
        ["ALU", "Eu vou estudar. Eu tenho prova na segunda.", "I'm going to study. I have a test on Monday."],
      ],
      verbos: [
        ["vai", "você", "ir", "to go"],
        ["vou", "eu", "ir", "to go"],
        ["vai", "a gente", "ir", "to go"],
        ["faço", "eu", "fazer", "to do / to make"],
        ["tenho", "eu", "ter", "to have"],
      ],
      nota: "<b>Fazer um churrasco</b> = to have a barbecue (lit. “to make”). <b>A gente vai fazer</b> = “we are going to make/have”.",
    },

    {
      tipo: "conjugacao",
      titulo: "Ir (to go)",
      origem: [["No sábado eu vou ao cinema com o Ttrolki.", "On Saturday I'm going to the movies with Ttrolki."], ["Eu vou pra casa dos meus pais.", "I'm going to my parents' house."], ["No domingo eu vou à praia.", "On Sunday I'm going to the beach."]],
      verbos: [
        { infinitivo: "ir", significado: "to go", irregular: true,
          formas: { eu: "vou", voce: "vai", voces: "vão" },
          exemplos: [
            ["Eu *vou* ao mercado.", "I go to the market."],
            ["Você *vai* para casa?", "Are you going home?"],
            ["Vocês *vão* ao cinema?", "Are you (all) going to the movies?"],
          ] },
      ],
    },

    {
      tipo: "tabela",
      titulo: "Plans: the futuro composto",
      origem: [["O que você vai fazer no fim de semana?", "What are you going to do this weekend?"], ["A gente vai fazer um churrasco!", "We're going to have a barbecue!"], ["Eu vou estudar.", "I'm going to study."]],
      intro: "To talk about the future in everyday Portuguese, use <b>ir</b> + a verb in the infinitive. This is called the <b>futuro composto</b> (compound future). Portuguese has another future, the <b>futuro simples</b> (with its own endings), which comes in a later lesson.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{Eu vou}} estudar.", "I am going to study.", "Voy a estudiar."],
        ["O que {{você vai}} fazer?", "What are you going to do?", "¿Qué vas a hacer?"],
        ["{{A gente vai}} fazer um churrasco!", "We are going to have a barbecue!", "¡Vamos a hacer un asado!"],
        ["{{Vocês vão}} viajar?", "Are you (all) going to travel?", "¿Ustedes van a viajar?"],
        ["{{Eu não vou}} trabalhar.", "I am not going to work.", "No voy a trabajar."],
      ],
      nota: "Only <b>ir</b> changes (<b>vou, vai, vão</b>); the second verb stays in the infinitive. To say “not”, put <b>não</b> before <b>ir</b>. In Spanish it is the same idea (<i>voy a estudiar</i>), without the “a”.",
    },

    {
      tipo: "frases",
      titulo: "When? Time words for the future",
      origem: [["No sábado eu vou ao cinema com o Ttrolki.", "On Saturday I'm going to the movies with Ttrolki."], ["No domingo eu vou à praia.", "On Sunday I'm going to the beach."], ["Daqui a pouco eu vou pra sua casa.", "In a little while I'm going to your place."]],
      itens: [
        ["No sábado eu vou ao cinema.", "On Saturday I'm going to the movies.", "{{No sábado}} = on Saturday. Also {{no domingo}}, {{na segunda}}."],
        ["No domingo eu vou à praia.", "On Sunday I'm going to the beach."],
        ["Amanhã eu vou estudar.", "Tomorrow I'm going to study.", "{{Hoje}} = today, {{amanhã}} = tomorrow, {{depois}} = later."],
        ["Daqui a pouco eu vou pra sua casa.", "In a little while I'm going to your place.", "{{Daqui a pouco}} = in a little while. Very common!"],
      ],
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Amanhã}} eu ___ estudar.",
      dica: "ir",
      resposta: "vou",
      explicacao: "{{Eu vou}} estudar: {{ir}} + infinitive."
    },

    {
      tipo: "ordenar",
      rotulo: "Practice",
      pergunta: "Say: “In a little while I'm going home.”",
      palavras: ["Daqui", "a", "pouco", "eu", "vou", "pra", "casa."],
      alternativas: ["Eu vou pra casa daqui a pouco."],
      explicacao: "Daqui a pouco eu vou pra casa."
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “O que vocês ___ fazer no sábado?”",
      opcoes: ["vão", "vai", "vou", "ir"],
      correta: "vão",
      dica: "Vocês: the plural form of ir.",
      explicacao: "{{Vocês vão}} fazer."
    },

    {
      tipo: "dialogo",
      titulo: "Where are you?",
      legenda: "Laurie and Olga talk on the phone.",
      falas: [
        ["Laurie", "Alô, Olga! Onde você está?", "Hello, Olga! Where are you?"],
        ["Olga", "Eu estou em casa. E você?", "I'm at home. And you?"],
        ["Laurie", "Eu estou no mercado. Daqui a pouco eu vou pra sua casa.", "I'm at the supermarket. In a little while I'm going to your place."],
        ["Olga", "Que bom! Você pode ir na padaria antes?", "Great! Can you go by the bakery first?"],
        ["Laurie", "Posso, sim! Eu vou agora.", "Sure! I'm going now."],
      ],
      verbos: [
        ["está", "você", "estar", "to be (where you are)"],
        ["estou", "eu", "estar", "to be (where you are)"],
        ["vou", "eu", "ir", "to go"],
        ["pode", "você", "poder", "can"],
      ],
      nota: "<b>Alô</b> is how you answer or start a phone call.",
    },

    {
      tipo: "tabela",
      titulo: "Places: pra, ao, no, em",
      origem: [["Eu vou pra casa dos meus pais.", "I'm going to my parents' house."], ["No sábado eu vou ao cinema com o Ttrolki.", "On Saturday I'm going to the movies with Ttrolki."], ["No domingo eu vou à praia.", "On Sunday I'm going to the beach."], ["Você pode ir na padaria antes?", "Can you go by the bakery first?"], ["Eu estou no mercado.", "I'm at the supermarket."]],
      intro: "Brazilians use several little words with places, and all of them sound natural. You will hear them all, so recognize each one:",
      colunas: ["Português", "What it does", "English", "Español"],
      linhas: [
        ["Eu vou {{pra}} casa dos meus pais.", "going to a place: {{pra}} (written {{para}})", "I'm going to my parents' house.", "Voy a casa de mis padres."],
        ["Eu vou {{ao}} cinema. / Eu vou {{à}} praia.", "going to a place: {{a}} + o / a = {{ao}} / {{à}}", "I'm going to the movies. / I'm going to the beach.", "Voy al cine. / Voy a la playa."],
        ["Você pode ir {{na}} padaria?", "going to a place, very common in speech: {{em}} + a = {{na}} (or {{no}})", "Can you go to the bakery?", "¿Puedes ir a la panadería?"],
        ["Eu estou {{em}} casa. / Eu estou {{no}} mercado.", "where you are: {{em}} (+ o / a = {{no}} / {{na}})", "I'm at home. / I'm at the supermarket.", "Estoy en casa. / Estoy en el mercado."],
      ],
      nota: "Rule of thumb: <b>em / no / na</b> = where you <b>are</b>. After <b>ir</b>, people say <b>pra</b>, <b>ao / à</b> or <b>no / na</b>, depending on the person and the moment. In Spanish: <i>ir a</i> and <i>estar en</i>.",
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “Eu vou ___ casa agora.”",
      opcoes: ["pra", "em", "de"],
      correta: "pra",
      dica: "Going to a place.",
      explicacao: "{{Eu vou pra casa}}. For where you are: {{Eu estou em casa}}."
    },

    {
      tipo: "conjugacao",
      titulo: "Fazer (to do / to make)",
      origem: [["Eu faço a salada.", "I'll make the salad."], ["O que você vai fazer no fim de semana?", "What are you going to do this weekend?"]],
      verbos: [
        { infinitivo: "fazer", significado: "to do / to make", irregular: true,
          formas: { eu: "faço", voce: "faz", voces: "fazem" },
          exemplos: [
            ["Eu *faço* o jantar.", "I make dinner."],
            ["Você *faz* exercício todo dia?", "Do you exercise every day?"],
            ["Vocês *fazem* muito barulho.", "You (all) make a lot of noise."],
          ] },
      ],
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Eu}} ___ a salada.",
      dica: "fazer",
      resposta: "faço",
      explicacao: "{{Eu faço}}: irregular form."
    },

    {
      tipo: "dialogo",
      titulo: "Do you have brothers or sisters?",
      legenda: "Two friends talk about their families.",
      falas: [
        ["Olga", "Você tem irmãos?", "Do you have brothers or sisters?"],
        ["Ttrolki", "Tenho, sim. Eu tenho dois irmãos. E você?", "Yes, I do. I have two brothers. And you?"],
        ["Olga", "Eu só tenho uma irmã.", "I only have one sister."],
        ["Ttrolki", "E na sua casa? Vocês têm cachorro?", "And at your place? Do you (all) have a dog?"],
        ["Olga", "Não, mas a gente tem um gato.", "No, but we have a cat."],
      ],
      verbos: [
        ["tem", "você", "ter", "to have"],
        ["tenho", "eu", "ter", "to have"],
        ["têm", "vocês", "ter", "to have"],
        ["tem", "a gente", "ter", "to have"],
      ],
      nota: "<b>Só</b> = only. <b>Tenho, sim</b> = “Yes, I do”: the verb alone is a full answer. <b>Não, mas…</b> = “No, but…”. <b>False friend:</b> Spanish <i>cachorro</i> means “puppy”, but in Portuguese <b>cachorro</b> is a dog of any age (Spanish <i>perro</i>).",
    },

    {
      tipo: "conjugacao",
      titulo: "Ter (to have)",
      origem: [["Tenho, sim. Eu tenho dois irmãos.", "Yes, I do. I have two brothers."], ["Vocês têm cachorro?", "Do you (all) have a dog?"], ["Não, mas a gente tem um gato.", "No, but we have a cat."]],
      verbos: [
        { infinitivo: "ter", significado: "to have", irregular: true,
          formas: { eu: "tenho", voce: "tem", voces: "têm" },
          exemplos: [
            ["Eu *tenho* um irmão.", "I have a brother."],
            ["Você *tem* tempo?", "Do you have time?"],
            ["Vocês *têm* carro?", "Do you (all) have a car?"],
          ] },
      ],
      nota: "In Brazil, <b>tem</b> also means “there is/are”: <b>Tem café?</b> = Is there coffee?"
    },

    {
      tipo: "dialogo",
      titulo: "Lunch at work",
      legenda: "Two coworkers at lunch, and later back at their desks.",
      falas: [
        ["ALU", "Você come carne todo dia?", "Do you eat meat every day?"],
        ["Kirisita", "Não, só às vezes. Eu sempre como arroz com feijão, mas eu nunca como peixe.", "No, only sometimes. I always eat rice and beans, but I never eat fish."],
        ["ALU", "Eu como carne todo dia!", "I eat meat every day!"],
        ["Kirisita", "Nossa! Deixa que eu abro a porta.", "Wow! Let me open the door."],
        ["ALU", "Obrigado!", "Thank you!"],
        "Later, back at their desks",
        ["Kirisita", "Hoje eu tenho muito trabalho. Eu escrevo vários e-mails todo dia.", "Today I have a lot of work. I write several emails every day."],
        ["ALU", "Eu também escrevo vários e-mails.", "I also write several emails."],
      ],
      verbos: [
        ["come", "você", "comer", "to eat"],
        ["como", "eu", "comer", "to eat"],
        ["abro", "eu", "abrir", "to open"],
        ["escrevo", "eu", "escrever", "to write"],
        ["tenho", "eu", "ter", "to have"],
      ],
      nota: "<b>Com</b> = with (<b>arroz com feijão</b>). <b>Vários</b> = several. <b>Deixa que eu abro</b> = “let me open it”: a friendly way to offer help.",
    },

    {
      tipo: "conjugacao",
      titulo: "Comer, escrever, abrir",
      origem: [["Você come carne todo dia?", "Do you eat meat every day?"], ["Deixa que eu abro a porta.", "Let me open the door."], ["Eu escrevo vários e-mails todo dia.", "I write several emails every day."]],
      intro: "Until now you used <b>-ar</b> verbs (falar, morar). Verbs in <b>-er</b> and <b>-ir</b> use <b>-o</b> for eu, <b>-e</b> for você and <b>-em</b> for vocês. Regular -ar: falo, fala, falam. Regular -er/-ir: como, come, comem.",
      verbos: [
        { infinitivo: "comer", significado: "to eat",
          formas: { eu: "como", voce: "come", voces: "comem" },
          exemplos: [
            ["Eu *como* arroz.", "I eat rice."],
            ["Você *come* carne?", "Do you eat meat?"],
          ] },
        { infinitivo: "escrever", significado: "to write",
          formas: { eu: "escrevo", voce: "escreve", voces: "escrevem" },
          exemplos: [
            ["Eu *escrevo* um e-mail.", "I write an email."],
            ["Vocês *escrevem* bem.", "You (all) write well."],
          ] },
        { infinitivo: "abrir", significado: "to open",
          formas: { eu: "abro", voce: "abre", voces: "abrem" },
          exemplos: [
            ["Eu *abro* a porta.", "I open the door."],
            ["Ele *abre* a janela.", "He opens the window."],
          ] },
      ],
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “Vocês ___ muito bem.” (escrever)",
      opcoes: ["escrevo", "escreve", "escrevem", "escrever"],
      correta: "escrevem",
      dica: "Vocês uses -em.",
      explicacao: "Vocês escrevem."
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{A gente}} ___ {{em}} São Paulo.",
      dica: "morar",
      resposta: "mora",
      explicacao: "{{A gente}} takes the {{você}} form: a gente {{mora}}."
    },

    {
      tipo: "frases",
      titulo: "How often?",
      origem: [["Eu sempre como arroz com feijão, mas eu nunca como peixe.", "I always eat rice and beans, but I never eat fish."], ["Não, só às vezes.", "No, only sometimes."], ["Eu como carne todo dia!", "I eat meat every day!"]],
      itens: [
        ["Eu sempre como arroz com feijão.", "I always eat rice and beans.", "{{sempre}} = always."],
        ["Só às vezes.", "Only sometimes.", "{{às vezes}} = sometimes."],
        ["Eu nunca como peixe.", "I never eat fish.", "{{nunca}} = never. With {{nunca}} you do not need {{não}}."],
        ["Eu como carne todo dia!", "I eat meat every day!", "{{todo dia}} = every day."],
      ],
      nota: "These words go close to the verb: <b>Eu sempre como…</b>, <b>Eu nunca como…</b>",
    },

    {
      tipo: "dialogo",
      titulo: "An invitation",
      legenda: "Two friends try to make plans.",
      falas: [
        ["Laurie", "Você quer comer pizza hoje?", "Do you want to eat pizza today?"],
        ["Olga", "Eu quero, mas hoje eu não posso, porque eu tenho aula.", "I want to, but today I can't, because I have class."],
        ["Laurie", "Que pena! Então que tal amanhã?", "What a pity! Then how about tomorrow?"],
        ["Olga", "Amanhã eu posso!", "Tomorrow I can!"],
        "The next day",
        ["Laurie", "Oi, Olga! Você pode agora?", "Hi, Olga! Can you now?"],
        ["Olga", "Posso, sim! Eu quero pizza! 🍕", "I can, yes! I want pizza!"],
      ],
      verbos: [
        ["quer", "você", "querer", "to want"],
        ["quero", "eu", "querer", "to want"],
        ["posso", "eu", "poder", "can"],
        ["pode", "você", "poder", "can"],
        ["tenho", "eu", "ter", "to have"],
      ],
      nota: "<b>Que tal amanhã?</b> = How about tomorrow? A very handy way to suggest something.",
    },

    {
      tipo: "conjugacao",
      titulo: "Querer and poder",
      origem: [["Você quer comer pizza hoje?", "Do you want to eat pizza today?"], ["Posso, sim! Eu quero pizza! 🍕", "I can, yes! I want pizza!"]],
      verbos: [
        { infinitivo: "querer", significado: "to want", irregular: true,
          formas: { eu: "quero", voce: "quer", voces: "querem" },
          exemplos: [
            ["Eu *quero* um café.", "I want a coffee."],
            ["Você *quer* sair?", "Do you want to go out?"],
          ] },
        { infinitivo: "poder", significado: "can / to be able to", irregular: true,
          formas: { eu: "posso", voce: "pode", voces: "podem" },
          exemplos: [
            ["Eu *posso* ajudar.", "I can help."],
            ["Vocês *podem* entrar.", "You (all) can come in."],
          ] },
      ],
      nota: "Both are followed by an infinitive: <b>Eu quero comer</b>, <b>Eu posso falar</b>."
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "Eu ___ falar português.",
      dica: "querer",
      resposta: "quero",
      explicacao: "Eu quero falar português."
    },

    {
      tipo: "frases",
      titulo: "Connectors",
      origem: [["Eu quero, mas hoje eu não posso, porque eu tenho aula.", "I want to, but today I can't, because I have class."], ["Então que tal amanhã?", "Then how about tomorrow?"]],
      itens: [
        ["Eu quero, mas hoje eu não posso.", "I want to, but today I can't.", "{{mas}} = but."],
        ["Eu não posso, porque eu tenho aula.", "I can't, because I have class.", "{{porque}} = because."],
        ["Então que tal amanhã?", "Then how about tomorrow?", "{{então}} = then / so. {{Que tal…?}} = how about…?"],
        ["Eu sempre como arroz com feijão, mas eu nunca como peixe.", "I always eat rice and beans, but I never eat fish.", "{{mas}} again: it joins two contrasting ideas."],
      ],
    },

    {
      tipo: "escolha",
      rotulo: "Practice",
      pergunta: "Complete: “Eu gosto de café, ___ não gosto de chá.”",
      opcoes: ["mas", "porque", "então", "ou"],
      correta: "mas",
      dica: "Contrast: but.",
      explicacao: "Mas = but."
    },

    {
      tipo: "teoria",
      titulo: "Summary",
      texto: `
        <ul>
          <li><b>Futuro composto</b>: <b>ir</b> + infinitive. Eu vou estudar. A gente vai fazer um churrasco!</li>
          <li><b>ir</b>: vou, vai, vão. <b>ter</b>: tenho, tem, têm. <b>fazer</b>: faço, faz, fazem. All irregular.</li>
          <li>Places: <b>pra / ao / à / no / na</b> after ir, <b>em / no / na</b> for where you are.</li>
          <li><b>-er/-ir</b> verbs: como, come, comem. <b>querer</b> / <b>poder</b> + infinitive.</li>
          <li>Natural little words: <b>só</b>, <b>sim</b>, <b>Não, mas…</b>, <b>Que tal…?</b>, <b>Deixa que eu…</b>.</li>
          <li>Connectors: mas, porque, então.</li>
        </ul>
        <p>Press <b>Finish</b> to complete the lesson.</p>`
    },
  ],
});
