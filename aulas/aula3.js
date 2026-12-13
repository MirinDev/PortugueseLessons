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
  descricao: "Plans with the futuro perifrástico (ir + infinitive, including negatives), going places (pra, ao, no, em), ter, fazer, -er/-ir verbs, querer/poder and connectors.",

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
        ["ALU", "Eu vou estudar. Eu não vou sair, porque eu tenho prova na segunda.", "I'm going to study. I'm not going out, because I have a test on Monday."],
      ],
      verbos: [
        ["vou", "eu", "ir", "to go"],
        ["vai", "você", "ir", "to go"],
        ["vai", "a gente", "ir", "to go"],
        ["faço", "eu", "fazer", "to do / to make"],
        ["tenho", "eu", "ter", "to have"],
      ],
      nota: "<b>Fazer um churrasco</b> = to have a barbecue (lit. “to make”). <b>A gente vai fazer</b> = “we are going to make/have”. <b>Eu não vou sair</b> = “I'm not going out”: <b>não</b> goes before <b>ir</b>.",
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
      titulo: "Plans: the futuro perifrástico",
      origem: [["O que você vai fazer no fim de semana?", "What are you going to do this weekend?"], ["A gente vai fazer um churrasco!", "We're going to have a barbecue!"], ["Eu vou estudar.", "I'm going to study."], ["Eu não vou sair, porque eu tenho prova na segunda.", "I'm not going out, because I have a test on Monday."], ["Eu não vou sair hoje.", "I'm not going out today."]],
      intro: "To talk about the future in everyday Portuguese, use <b>ir</b> + a verb in the infinitive. This is called the <b>futuro perifrástico</b> (periphrastic future: a verb phrase instead of a single verb). Portuguese also has the <b>futuro simples</b> (one word with its own endings, like <i>falarei</i>), which comes in a later lesson. To say “not”, put <b>não</b> before <b>ir</b>.",
      colunas: ["Português", "English", "Español"],
      linhas: [
        ["{{Eu vou}} estudar.", "I am going to study.", "Voy a estudiar."],
        ["O que {{você vai}} fazer?", "What are you going to do?", "¿Qué vas a hacer?"],
        ["{{A gente vai}} fazer um churrasco!", "We are going to have a barbecue!", "¡Vamos a hacer un asado!"],
        ["{{Vocês vão}} viajar?", "Are you (all) going to travel?", "¿Ustedes van a viajar?"],
        ["{{Eu não vou}} sair.", "I am not going to go out.", "No voy a salir."],
        ["{{Você não vai}} trabalhar?", "Aren't you going to work?", "¿No vas a trabajar?"],
        ["{{A gente não vai}} viajar.", "We are not going to travel.", "No vamos a viajar."],
        ["{{Vocês não vão}} estudar?", "Aren't you (all) going to study?", "¿No van a estudiar?"],
      ],
      nota: "Only <b>ir</b> changes (<b>vou, vai, vão</b>); the second verb stays in the infinitive. Negative: <b>não + ir + verb</b>. In Spanish it is the same idea (<i>voy a estudiar</i>, <i>no voy a salir</i>), with an extra “a”.",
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
      tipo: "ordenar",
      rotulo: "Practice",
      pergunta: "Say: “Tomorrow I'm not going to work.”",
      palavras: ["Amanhã", "eu", "não", "vou", "trabalhar."],
      alternativas: ["Eu não vou trabalhar amanhã."],
      explicacao: "{{não}} + {{vou}} + infinitive: Amanhã eu não vou trabalhar."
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
        ["Olga", "Que bom! Eu não vou sair hoje. Você pode ir na padaria antes?", "Great! I'm not going out today. Can you go by the bakery first?"],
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
      opcoes: ["pra", "para", "em", "de"],
      correta: ["pra", "para"],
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
      legenda: "Two friends talk about their families and their homes.",
      falas: [
        ["Olga", "Você tem irmãos?", "Do you have brothers or sisters?"],
        ["Ttrolki", "Tenho, sim. Eu tenho dois irmãos. E você?", "Yes, I do. I have two brothers. And you?"],
        ["Olga", "Eu só tenho uma irmã.", "I only have one sister."],
        ["Ttrolki", "E na sua casa? Vocês têm cachorro?", "And at your place? Do you (all) have a dog?"],
        ["Olga", "Não, mas a gente tem um gato. E na sua casa?", "No, but we have a cat. And at your place?"],
        ["Ttrolki", "Na minha casa tem cachorro, sim! Tem dois cachorros e tem um papagaio.", "At my place there is a dog, yes! There are two dogs and there is a parrot."],
        ["Olga", "Tem um papagaio? Que legal!", "There's a parrot? How cool!"],
      ],
      verbos: [
        ["tenho", "eu", "ter", "to have"],
        ["tem", "você", "ter", "to have"],
        ["tem", "a gente", "ter", "to have"],
        ["têm", "vocês", "ter", "to have"],
        ["tem", "(there is)", "ter", "there is / there are"],
      ],
      nota: "<b>Só</b> = only. <b>Tenho, sim</b> = “Yes, I do”: the verb alone is a full answer. <b>Não, mas…</b> = “No, but…”. <b>Tem cachorro?</b> = “Is there a dog?”: here <b>tem</b> means “there is”. <b>False friend:</b> Spanish <i>cachorro</i> means “puppy”, but in Portuguese <b>cachorro</b> is a dog of any age (Spanish <i>perro</i>).",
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
    },

    {
      tipo: "frases",
      titulo: "Tem = there is / there are",
      origem: [["Na minha casa tem cachorro, sim!", "At my place there is a dog, yes!"], ["Tem dois cachorros e tem um papagaio.", "There are two dogs and there is a parrot."]],
      intro: "In Brazil, <b>ter</b> is also how you say “there is / there are”. The form is always <b>tem</b>, for one thing or many.",
      itens: [
        ["Na minha casa tem cachorro.", "There is a dog at my place.", "{{tem}} = there is."],
        ["Tem dois cachorros.", "There are two dogs.", "Still {{tem}}, even with a plural. In Spanish: {{hay}}."],
        ["Tem café?", "Is there any coffee?", "A question is the same word: {{Tem…?}}"],
        ["Não tem café.", "There is no coffee.", "Negative: {{não tem}}."],
      ],
    },

    {
      tipo: "dialogo",
      titulo: "At the restaurant",
      legenda: "Laurie and Olga order dinner. Kirisita is the waiter.",
      falas: [
        ["Kirisita", "Boa noite! O que vocês vão querer?", "Good evening! What are you (all) going to want?"],
        ["Laurie", "Eu gosto de lasanha, então eu vou querer a lasanha.", "I like lasagna, so I'm going to have the lasagna."],
        ["Olga", "Eu não como carne. Tem alguma opção vegetariana?", "I don't eat meat. Is there a vegetarian option?"],
        ["Kirisita", "Tem, sim! Tem uma salada e um risoto.", "Yes, there is! There's a salad and a risotto."],
        ["Olga", "Eu vou querer o risoto.", "I'm going to have the risotto."],
        ["Kirisita", "E pra beber?", "And to drink?"],
        ["Laurie", "Eu bebo só água. E você, Olga?", "I only drink water. And you, Olga?"],
        ["Olga", "Eu vou querer um suco. Tem suco de laranja?", "I'm going to have a juice. Is there orange juice?"],
        ["Kirisita", "Não tem de laranja, mas tem de maracujá.", "There's no orange, but there's passion fruit."],
        ["Olga", "Pode ser de maracujá!", "Passion fruit is fine!"],
      ],
      verbos: [
        ["gosto", "eu", "gostar", "to like"],
        ["como", "eu", "comer", "to eat"],
        ["bebo", "eu", "beber", "to drink"],
        ["vão", "vocês", "ir", "to go"],
        ["vou", "eu", "ir", "to go"],
        ["tem", "(there is)", "ter", "there is / there are"],
      ],
      nota: "<b>Vou querer…</b> = “I'll have…”: the usual way to order. <b>Pode ser</b> = “that works / that's fine”. <b>Maracujá</b> = passion fruit. <b>Eu gosto de lasanha</b>: remember <b>gostar + de</b>.",
    },

    {
      tipo: "conjugacao",
      titulo: "Comer and beber",
      origem: [["Eu não como carne.", "I don't eat meat."], ["Eu bebo só água.", "I only drink water."]],
      intro: "Until now you used <b>-ar</b> verbs (falar, morar). Verbs in <b>-er</b> use <b>-o</b> for eu, <b>-e</b> for você and <b>-em</b> for vocês. Regular -ar: falo, fala, falam. Regular -er: como, come, comem. Verbs in <b>-ir</b> (like <i>abrir</i>: abro, abre, abrem) work the same way in these forms.",
      verbos: [
        { infinitivo: "comer", significado: "to eat",
          formas: { eu: "como", voce: "come", voces: "comem" },
          exemplos: [
            ["Eu *como* arroz com feijão.", "I eat rice and beans."],
            ["Você *come* carne?", "Do you eat meat?"],
          ] },
        { infinitivo: "beber", significado: "to drink",
          formas: { eu: "bebo", voce: "bebe", voces: "bebem" },
          exemplos: [
            ["Eu *bebo* água.", "I drink water."],
            ["Vocês *bebem* café?", "Do you (all) drink coffee?"],
          ] },
      ],
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "Eu ___ só água.",
      dica: "beber",
      resposta: "bebo",
      explicacao: "{{Eu bebo}}: regular -er verb, -o for eu."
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
      origem: [["Eu quero, mas hoje eu não posso, porque eu tenho aula.", "I want to, but today I can't, because I have class."], ["Então que tal amanhã?", "Then how about tomorrow?"], ["Não tem de laranja, mas tem de maracujá.", "There's no orange, but there's passion fruit."], ["Eu gosto de lasanha, então eu vou querer a lasanha.", "I like lasagna, so I'm going to have the lasagna."]],
      itens: [
        ["Eu quero, mas hoje eu não posso.", "I want to, but today I can't.", "{{mas}} = but."],
        ["Eu não posso, porque eu tenho aula.", "I can't, because I have class.", "{{porque}} = because."],
        ["Então que tal amanhã?", "Then how about tomorrow?", "{{então}} = then / so. {{Que tal…?}} = how about…?"],
        ["Não tem de laranja, mas tem de maracujá.", "There's no orange, but there's passion fruit.", "{{mas}} again: it joins two contrasting ideas."],
        ["Eu gosto de lasanha, então eu vou querer a lasanha.", "I like lasagna, so I'm going to have the lasagna.", "{{então}} also means “so”."],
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
          <li><b>Futuro perifrástico</b>: <b>ir</b> + infinitive. Eu vou estudar. A gente vai fazer um churrasco! Negative: <b>não + ir + verb</b>: Eu não vou sair.</li>
          <li><b>ir</b>: vou, vai, vão. <b>ter</b>: tenho, tem, têm. <b>fazer</b>: faço, faz, fazem. All irregular. <b>Tem</b> also means “there is / there are”.</li>
          <li>Places: <b>pra / ao / à / no / na</b> after ir, <b>em / no / na</b> for where you are.</li>
          <li><b>-er</b> verbs: como, come, comem; bebo, bebe, bebem. <b>querer</b> / <b>poder</b> + infinitive.</li>
          <li>Natural little words: <b>só</b>, <b>sim</b>, <b>Não, mas…</b>, <b>Que tal…?</b>, <b>Vou querer…</b>, <b>Pode ser</b>.</li>
          <li>Connectors: mas, porque, então.</li>
        </ul>
        <p>Press <b>Finish</b> to complete the lesson.</p>`
    },
  ],
});
