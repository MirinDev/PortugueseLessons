// ============================================================
// AULA 2: Perguntas! (com muita revisão)
//
// A aula abre com um diálogo cheio de perguntas; a revisão da aula 1 fica diluída
// nos exercícios e nos diálogos (sem tela de "recap").
// ============================================================

registrarAula({
  id: "aula2",
  idioma: "pt",
  tema: "Everyday Portuguese",
  titulo: "Lesson 2: Questions!",
  descricao: "A recap of Lesson 1, then how to ask questions (como, onde, qual, quem), with lots of practice and review.",

  partes: [

    // ================= PARTE 1: RECAPITULAÇÃO =================
    {
      tipo: "dialogo",
      titulo: "A conversation full of questions",
      legenda: "Two people meet for the first time. How many questions can you find?",
      falas: [
        ["Ttrolki",  "Oi! Qual é o seu nome?",                          "Hi! What is your name?"],
        ["Laurie", "Meu nome é Laurie. E o seu?",                     "My name is Laurie. And yours?"],
        ["Ttrolki",  "Meu nome é Ttrolki. Prazer!",                       "My name is Ttrolki. Nice to meet you!"],
        ["Laurie", "Prazer! De onde você é?",                         "Nice to meet you! Where are you from?"],
        ["Ttrolki",  "Eu sou de Portugal. E você?",                     "I am from Portugal. And you?"],
        ["Laurie", "Eu sou do Brasil. Eu moro em São Paulo.",         "I am from Brazil. I live in São Paulo."],
        ["Ttrolki",  "Você fala inglês?",                               "Do you speak English?"],
        ["Laurie", "Eu falo um pouco. E você?",                       "I speak a little. And you?"],
        ["Ttrolki",  "Eu só falo português e um pouco de inglês.",      "I only speak Portuguese and a little English."],
      ],
      verbos: [
        ["é",    "meu nome", "ser",   "to be"],
        ["sou",  "eu",       "ser",   "to be"],
        ["moro", "eu",       "morar", "to live"],
        ["falo", "eu",       "falar", "to speak"],
      ],
      nota: "<b>E o seu?</b> = And yours? (here: your name). <b>E você?</b> = And you? Both give the question back."
    },

    {
      tipo: "frases",
      titulo: "Yes/no questions are easy",
      origem: [["Você fala inglês?", "Do you speak English?"], ["Eu falo um pouco.", "I speak a little."]],
      itens: [
        ["Você fala português?", "Do you speak Portuguese?", "Same words as the statement, with a rising voice and a “?”. No “do” needed!"],
        ["Sim.", "Yes.", "{{Sim}} = yes."],
        ["Falo.", "I do. (lit. “I speak”)", "Only the verb: the ending already says who."],
        ["Sim, falo.", "Yes, I speak.", "{{Sim}} + the verb."],
        ["Sim, eu falo.", "Yes, I speak.", "{{Sim}} + {{eu}} + the verb."],
        ["Não.", "No.", "{{Não}} = no."],
        ["Não, eu não falo.", "No, I don't speak it.", "Put {{não}} before the verb to say “not”. Also: {{Não falo}}."],
      ],
    },

    {
      tipo: "tabela",
      titulo: "Question words",
      origem: [["Qual é o seu nome?", "What is your name?"], ["De onde você é?", "Where are you from?"]],
      intro: "Put the question word at the start, then the pronoun and the verb. In Spanish they are almost the same words, with accents (<i>cómo, dónde, cuál, quién, qué</i>).",
      colunas: ["Português", "English", "Español", "Example"],
      linhas: [
        ["{{como}}", "how", "cómo", "{{Como vai você}}? (How are you?)"],
        ["{{onde}}", "where", "dónde", "{{Onde você mora}}? (Where do you live?)"],
        ["{{de onde}}", "from where", "de dónde", "{{De onde você é}}? (Where are you from?)"],
        ["{{qual}}", "what / which", "cuál", "{{Qual é o seu nome}}? (What is your name?)"],
        ["{{quem}}", "who", "quién", "{{Quem é ela}}? (Who is she?)"],
        ["{{o que}}", "what", "qué", "{{O que você faz}}? (What do you do?)"],
      ],
      nota: "The pattern: <b>Onde</b> + você + mora? Question word first, then the same order as a statement.",
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Meu}} {{nome}} ___ {{Ana}}.",
      dica: "ser",
      resposta: "é",
      explicacao: "“Meu nome” works like ele/ela: Meu nome {{é}} Ana."
    },

    {
      tipo: "ordenar",
      rotulo: "Practice",
      pergunta: "Say: “What is your name?”",
      palavras: ["Qual", "é", "o", "seu", "nome?"],
      explicacao: ""
    },

    {
      tipo: "dialogo",
      titulo: "After work",
      legenda: "Two friends meet for coffee.",
      falas: [
        ["Kirisita", "Oi, Olga! Como você está?", "Hi, Olga! How are you?"],
        ["Olga", "Eu estou bem! E você?", "I'm fine! And you?"],
        ["Kirisita", "Estou bem. Onde você trabalha?", "I'm fine. Where do you work?"],
        ["Olga", "Eu trabalho em São Paulo.", "I work in São Paulo."],
        ["Kirisita", "Você gosta de café?", "Do you like coffee?"],
        ["Olga", "Gosto, sim! Eu gosto muito de café.", "I do, yes! I like coffee a lot."],
      ],
      verbos: [
        ["está", "você", "estar", "to be (feel)"],
        ["estou", "eu", "estar", "to be (feel)"],
        ["trabalha", "você", "trabalhar", "to work"],
        ["trabalho", "eu", "trabalhar", "to work"],
        ["gosta", "você", "gostar", "to like"],
        ["gosto", "eu", "gostar", "to like"],
      ],
    },

    {
      tipo: "conjugacao",
      titulo: "Three more verbs for everyday questions",
      origem: [["Como você está?", "How are you?"], ["Eu trabalho em São Paulo.", "I work in São Paulo."], ["Você gosta de café?", "Do you like coffee?"]],
      intro: "{{Estar}} also means “to be”, for how you feel or where you are. {{Trabalhar}} and {{gostar}} are regular -ar verbs.",
      verbos: [
        { infinitivo: "estar",     significado: "to be (feel, be somewhere)", irregular: true, formas: { eu: "estou", voce: "está", voces: "estão" },
          exemplos: [
            ["Eu *estou* bem.", "I'm fine."],
            ["Como você *está*?", "How are you?"],
            ["Eles *estão* em casa.", "They are at home."],
          ] },
        { infinitivo: "trabalhar", significado: "to work", formas: { eu: "trabalho", voce: "trabalha", voces: "trabalham" },
          exemplos: [
            ["Eu *trabalho* em São Paulo.", "I work in São Paulo."],
            ["Você *trabalha* aqui?", "Do you work here?"],
            ["Vocês *trabalham* hoje?", "Do you (all) work today?"],
          ] },
        { infinitivo: "gostar",    significado: "to like", formas: { eu: "gosto", voce: "gosta", voces: "gostam" },
          exemplos: [
            ["Eu *gosto* de café.", "I like coffee."],
            ["Você *gosta* de chá?", "Do you like tea?"],
            ["Eles *gostam* de música.", "They like music."],
          ] },
      ],
    },

    {
      tipo: "frases",
      titulo: "Gostar + de",
      intro: "<b>Never forget the “de”!</b> In English you just “like” something; in Portuguese you “like <b>of</b>” it. “Eu gosto café” is a very common mistake.",
      origem: [["Você gosta de café?", "Do you like coffee?"], ["Eu gosto muito de café.", "I like coffee a lot."]],
      nota: "<b>In Spanish,</b> <i>gustar</i> works backwards (<i>me gusta el café</i>). In Portuguese the person is the subject: <b>Eu gosto de café</b>.",
      itens: [
        ["Eu gosto de café.", "I like coffee.", "{{Gostar}} always needs {{de}} before what you like."],
        ["Você gosta de chá?", "Do you like tea?", "{{Gosta}} + {{de}} again."],
        ["Eu gosto de você.", "I like you.", "It works with people too."],
        ["Eu gosto do Brasil.", "I like Brazil.", "{{de}} + {{o}} = {{do}}."],
        ["Eu gosto da Ana.", "I like Ana.", "{{de}} + {{a}} = {{da}}."],
      ],
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Eu}} gosto ___ {{café}}.",
      dica: "the little word you must not forget",
      resposta: "de",
      explicacao: "{{Gostar}} always takes {{de}}: Eu gosto {{de}} café."
    },

    {
      tipo: "frases",
      titulo: "More everyday questions",
      origem: [["Onde você trabalha?", "Where do you work?"], ["Você gosta de café?", "Do you like coffee?"]],
      itens: [
        ["Como você está?",       "How are you? (right now)",     "Answer: {{Estou bem}}!"],
        ["Onde você trabalha?",   "Where do you work?",           "Answer: {{Eu trabalho em}} …"],
        ["Você gosta de café?",   "Do you like coffee?",          "Answer: {{Sim, eu gosto}}! or {{Não, eu não gosto}}."],
        ["O que você faz?",       "What do you do? (your job)",   "{{faz}} is a form of {{fazer}} (to do). A very common question!"],
        ["Quem é ele?",           "Who is he?",                   "{{Ele}} takes the same verb form as você: {{é}}."],
      ],
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Vocês}} ___ {{inglês}}?",
      dica: "falar",
      resposta: "falam",
      explicacao: "fal- + -am = {{falam}} (the vocês form)."
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Como}} você ___?",
      dica: "estar",
      resposta: "está",
      explicacao: "{{Como}} {{você}} {{está}}? = How are you?"
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "{{Onde}} {{vocês}} ___?",
      dica: "trabalhar",
      resposta: "trabalham",
      explicacao: "trabalh- + -am = {{trabalham}} (the vocês form)."
    },

    {
      tipo: "completar",
      rotulo: "Practice",
      frase: "De onde vocês ___?",
      dica: "ser",
      resposta: "são",
      explicacao: "{{Vocês}} {{são}}: De onde vocês são?"
    },

    {
      tipo: "dialogo",
      titulo: "At the hotel desk",
      legenda: "A receptionist greets a guest. Notice how polite it sounds.",
      falas: [
        ["Olga", "Boa tarde! Como vai o senhor?", "Good afternoon! How are you, sir?"],
        ["ALU", "Boa tarde! Eu vou bem, obrigado. E a senhora?", "Good afternoon! I'm well, thank you. And you, ma'am?"],
        ["Olga", "Muito bem, obrigada! Como o senhor se chama?", "Very well, thank you! What is your name, sir?"],
        ["ALU", "Meu nome é ALU.", "My name is ALU."],
        ["Olga", "Prazer em conhecê-lo, senhor ALU!", "Nice to meet you, Mr. ALU!"],
        ["ALU", "O prazer é meu!", "The pleasure is mine!"],
      ],
      verbos: [
        ["vai", "o senhor", "ir", "to go"],
        ["vou", "eu", "ir", "to go"],
        ["chama", "o senhor", "chamar", "to call (se chamar = to be called)"],
      ],
      nota: "{{O senhor}} (to a man) and {{a senhora}} (to a woman) are polite ways to say “you”.",
    },

    {
      tipo: "tabela",
      titulo: "Formal or informal?",
      origem: [["Como vai o senhor?", "How are you, sir?"], ["Prazer em conhecê-lo, senhor ALU!", "Nice to meet you, Mr. ALU!"]],
      intro: "In Brazil, {{você}} works almost everywhere. With older people, customers, or at formal jobs, use a politer version:",
      colunas: ["Informal", "Formal", "English", "Español"],
      linhas: [
        ["{{Oi}}! {{Tudo bem}}?", "{{Bom dia}}! {{Como vai o senhor}}?", "Hi! How are you? / Good morning! How are you, sir?", "¡Hola! ¿Qué tal? / ¡Buenos días! ¿Cómo está usted?"],
        ["{{você}}", "{{o senhor}} / {{a senhora}}", "you", "tú / usted"],
        ["{{Qual é o seu nome}}?", "{{Como o senhor se chama}}?", "What is your name?", "¿Cómo te llamas? / ¿Cómo se llama usted?"],
        ["{{Prazer}}!", "{{Prazer em conhecê-lo}} / {{conhecê-la}}", "Nice to meet you.", "Mucho gusto. / Encantado(a)."],
        ["{{Valeu}}! / {{Obrigado}}!", "{{Muito obrigado}}.", "Thanks! / Thank you very much.", "¡Gracias! / Muchas gracias."],
        ["{{Tchau}}!", "{{Até logo}}. / {{Tenha um bom dia}}.", "Bye! / See you later. Have a nice day.", "¡Chao! / Hasta luego. Que tenga un buen día."],
      ],
      nota: "<b>O senhor</b> and <b>a senhora</b> take the same verb form as <b>você</b>: {{O senhor fala inglês}}? When in doubt with a stranger, start polite. They will tell you if you can relax.",
    },

    {
      tipo: "ligar",
      rotulo: "Practice: questions",
      pergunta: "Match each question with a natural answer.",
      pares: [
        ["Tudo bem?",           "Tudo bem!"],
        ["Qual é o seu nome?",  "Meu nome é Ana."],
        ["De onde você é?",     "Eu sou do Brasil."],
        ["Você fala inglês?",   "Sim, eu falo."],
      ],
      explicacao: "Questions and answers go together."
    },

    {
      tipo: "teoria",
      titulo: "Summary",
      texto: `
        <ul>
          <li>Yes/no question = the statement with a rising voice and “?”: {{Você fala inglês}}?</li>
          <li>Question words go first: {{como}} (how), {{onde}} (where), {{de onde}} (from where), {{qual}} (what/which), {{quem}} (who), {{o que}} (what).</li>
          <li>{{Estar}}: {{estou}}, {{está}}, {{estão}}. Regular -ar verbs: {{trabalho}}, {{trabalha}}, {{trabalham}}; {{gosto}}, {{gosta}}, {{gostam}}.</li>
          <li>Short answers: {{Sim}}. / {{Falo}}. / {{Sim, falo}}. / {{Sim, eu falo}}.</li>
          <li>{{Gostar}} always needs {{de}}: {{Eu gosto de café}}.</li>
          <li>Polite “you”: {{o senhor}} / {{a senhora}}, with the same verb form as você.</li>
          <li>Give the question back: {{E você}}? / {{E o seu}}?</li>
        </ul>
        <p>Press <b>Finish</b> to complete the lesson.</p>`
    },
  ],
});
