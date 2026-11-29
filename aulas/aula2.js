// ============================================================
// AULA 2: Perguntas! (com muita revisão)
//
// 1) Recapitulação e revisão da aula 1
// 2) Como fazer perguntas: sim/não, como, onde, qual, quem, o que
// 3) Muita prática e revisão final
//
// Dica: o campo  rotulo: "Review: Lesson 1"  troca o texto pequeno
// que aparece acima de cada exercício.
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
      tipo: "teoria",
      titulo: "Welcome back!",
      texto: `
        <p>This lesson has three parts:</p>
        <ol>
          <li><b>Recap</b> of Lesson 1, with a quick review.</li>
          <li><b>Asking questions</b>: yes/no questions and the words {{como}}, {{onde}}, {{qual}}, {{quem}}.</li>
          <li><b>Practice</b> and a final review.</li>
        </ol>
        <p>Do not worry if you forgot something. Hover over any word you need.</p>`
    },
    {
      tipo: "frases",
      titulo: "Recap: Lesson 1 phrases",
      intro: "Read each phrase out loud. Hover over any word you forgot.",
      itens: [
        ["Bom dia!",              "Good morning!"],
        ["Tudo bem?",             "How are you?"],
        ["Estou bem, obrigado.",  "I'm well, thank you."],
        ["Meu nome é Ana.",       "My name is Ana."],
        ["Prazer!",               "Nice to meet you!"],
        ["Eu sou do Brasil.",     "I am from Brazil."],
        ["Eu moro em São Paulo.", "I live in São Paulo."],
        ["Eu falo inglês.",       "I speak English."],
      ],
    },
    {
      tipo: "conjugacao",
      titulo: "Recap: the verbs",
      intro: "Remember: <b>a gente</b> copies <b>você</b>. {{Ser}} is irregular; {{falar}} and {{morar}} follow the stem + ending pattern.",
      verbos: [
        { infinitivo: "ser",   significado: "to be",    irregular: true, formas: { eu: "sou",  voce: "é",    voces: "são" } },
        { infinitivo: "falar", significado: "to speak", formas: { eu: "falo", voce: "fala", voces: "falam" } },
        { infinitivo: "morar", significado: "to live",  formas: { eu: "moro", voce: "mora", voces: "moram" } },
      ],
    },

    // ---- revisão da aula 1 ----
    {
      tipo: "escolha",
      rotulo: "Review: Lesson 1",
      pergunta: "Which phrase means “Nice to meet you!”?",
      opcoes: ["Prazer!", "Tchau!", "Obrigado."],
      correta: "Prazer!",
      dica: "It is also the Portuguese word for “pleasure”.",
      explicacao: "{{Prazer}}! (or {{muito prazer}})."
    },
    {
      tipo: "completar",
      rotulo: "Review: Lesson 1",
      frase: "{{Bom}} ___!",
      dica: "morning",
      resposta: "dia",
      explicacao: "{{Bom dia}}! = Good morning."
    },
    {
      tipo: "completar",
      rotulo: "Review: Lesson 1",
      frase: "{{Meu}} {{nome}} ___ {{Ana}}.",
      dica: "ser",
      resposta: "é",
      explicacao: "“Meu nome” works like ele/ela: Meu nome {{é}} Ana."
    },
    {
      tipo: "escolha",
      rotulo: "Review: Lesson 1",
      pergunta: "{{Eu}} ___ {{do}} {{Brasil}}. (ser)",
      opcoes: ["sou", "é", "são"],
      correta: "sou",
      dica: "The form for eu.",
      explicacao: "{{Eu}} {{sou}} do Brasil."
    },
    {
      tipo: "completar",
      rotulo: "Review: Lesson 1",
      frase: "{{Vocês}} ___ {{inglês}}?",
      dica: "falar",
      resposta: "falam",
      explicacao: "fal- + -am = {{falam}} (the vocês form)."
    },
    {
      tipo: "escolha",
      rotulo: "Review: Lesson 1",
      pergunta: "Which sentence is correct?",
      opcoes: ["A gente fala português.", "A gente falo português.", "A gente falam português."],
      correta: "A gente fala português.",
      dica: "a gente uses the same form as você.",
      explicacao: "{{A gente}} {{fala}}: the same form as você."
    },

    // ================= PARTE 2: PERGUNTAS =================
    {
      tipo: "frases",
      titulo: "Yes/no questions are easy",
      intro: "Same words as the statement, with a rising voice and a “?”. No “do” or “does” needed!",
      itens: [
        ["Você fala português.",        "You speak Portuguese.",            "A statement."],
        ["Você fala português?",        "Do you speak Portuguese?",         "A question: same words, rising voice."],
        ["Sim, eu falo.",               "Yes, I speak it.",                 "{{Sim}} = yes. Repeating the verb is the natural answer."],
        ["Não, eu não falo.",           "No, I don't speak it.",            "{{Não}} = no. Put {{não}} before the verb to say “not”."],
        ["Você mora em São Paulo?",     "Do you live in São Paulo?",        "Same pattern with {{morar}}."],
      ],
    },
    {
      tipo: "tabela",
      titulo: "Question words",
      intro: "Put the question word at the start, then the pronoun and the verb.",
      colunas: ["Word", "Meaning", "Example"],
      linhas: [
        ["{{como}}",    "how",           "{{Como vai você}}? (How are you?)"],
        ["{{onde}}",    "where",         "{{Onde você mora}}? (Where do you live?)"],
        ["{{de onde}}", "from where",    "{{De onde você é}}? (Where are you from?)"],
        ["{{qual}}",    "what / which",  "{{Qual é o seu nome}}? (What is your name?)"],
        ["{{quem}}",    "who",           "{{Quem é ela}}? (Who is she?)"],
        ["{{o que}}",   "what",          "{{O que você faz}}? (What do you do?)"],
      ],
      nota: "The pattern: <b>Onde</b> + você + mora? Question word first, then the same order as a statement."
    },
    {
      tipo: "dialogo",
      titulo: "A conversation full of questions",
      legenda: "Find every question. There are six!",
      falas: [
        ["Lucas",  "Oi! Qual é o seu nome?",                          "Hi! What is your name?"],
        ["Marina", "Meu nome é Marina. E o seu?",                     "My name is Marina. And yours?"],
        ["Lucas",  "Meu nome é Lucas. Prazer!",                       "My name is Lucas. Nice to meet you!"],
        ["Marina", "Prazer! De onde você é?",                         "Nice to meet you! Where are you from?"],
        ["Lucas",  "Eu sou de Portugal. E você?",                     "I am from Portugal. And you?"],
        ["Marina", "Eu sou do Brasil. Eu moro em São Paulo.",         "I am from Brazil. I live in São Paulo."],
        ["Lucas",  "Você fala inglês?",                               "Do you speak English?"],
        ["Marina", "Eu falo um pouco. E você?",                       "I speak a little. And you?"],
        ["Lucas",  "Eu falo português e um pouco de inglês.",         "I speak Portuguese and a little English."],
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
      tipo: "conjugacao",
      titulo: "Three more verbs for everyday questions",
      intro: "{{Estar}} also means “to be”, for how you feel or where you are. {{Trabalhar}} and {{gostar}} are regular -ar verbs.",
      verbos: [
        { infinitivo: "estar",     significado: "to be (feel, be somewhere)", irregular: true, formas: { eu: "estou", voce: "está", voces: "estão" } },
        { infinitivo: "trabalhar", significado: "to work", formas: { eu: "trabalho", voce: "trabalha", voces: "trabalham" } },
        { infinitivo: "gostar",    significado: "to like", formas: { eu: "gosto", voce: "gosta", voces: "gostam" } },
      ],
      nota: "To say what you like, add <b>de</b>: {{Eu gosto de café}}. (I like coffee.)"
    },
    {
      tipo: "frases",
      titulo: "More everyday questions",
      itens: [
        ["Como você está?",       "How are you? (right now)",     "Answer: {{Estou bem}}!"],
        ["Onde você trabalha?",   "Where do you work?",           "Answer: {{Eu trabalho em}} …"],
        ["Você gosta de café?",   "Do you like coffee?",          "Answer: {{Sim, eu gosto}}! or {{Não, eu não gosto}}."],
        ["O que você faz?",       "What do you do? (your job)",   "{{faz}} is a form of {{fazer}} (to do). A very common question!"],
        ["Quem é ele?",           "Who is he?",                   "{{Ele}} takes the same verb form as você: {{é}}."],
      ],
    },

    // ================= PARTE 3: PRÁTICA =================
    {
      tipo: "ligar",
      rotulo: "Practice: questions",
      pergunta: "Match each question word with its meaning.",
      pares: [["como", "how"], ["onde", "where"], ["qual", "what / which"], ["quem", "who"]],
      explicacao: "{{Como}}, {{onde}}, {{qual}}, {{quem}}."
    },
    {
      tipo: "escolha",
      rotulo: "Practice: questions",
      pergunta: "Which question word asks about a <b>place</b>?",
      opcoes: ["onde", "quem", "como"],
      correta: "onde",
      dica: "“Onde você mora?”",
      explicacao: "{{Onde}} = where."
    },
    {
      tipo: "ordenar",
      rotulo: "Practice: questions",
      pergunta: "Say: “What is your name?”",
      palavras: ["Qual", "é", "o", "seu", "nome?"],
      explicacao: ""
    },
    {
      tipo: "completar",
      rotulo: "Practice: questions",
      frase: "___ você mora?",
      dica: "where",
      resposta: "Onde",
      explicacao: "{{Onde}} {{você}} {{mora}}? = Where do you live?"
    },
    {
      tipo: "escolha",
      rotulo: "Practice: questions",
      pergunta: "“Eu moro em São Paulo.” Which question is this the answer to?",
      opcoes: ["Onde você mora?", "Qual é o seu nome?", "Você fala inglês?"],
      correta: "Onde você mora?",
      dica: "The answer says where someone lives.",
      explicacao: "{{Onde}} {{você}} {{mora}}? → {{Eu}} {{moro}} em São Paulo."
    },
    {
      tipo: "completar",
      rotulo: "Practice: questions",
      frase: "{{Como}} você ___?",
      dica: "estar",
      resposta: "está",
      explicacao: "{{Como}} {{você}} {{está}}? = How are you?"
    },
    {
      tipo: "ordenar",
      rotulo: "Practice: questions",
      pergunta: "Say: “Where are you from?”",
      palavras: ["De", "onde", "você", "é?"],
      explicacao: ""
    },
    {
      tipo: "completar",
      rotulo: "Practice: questions",
      frase: "{{Você}} ___ de {{café}}?",
      dica: "gostar",
      resposta: "gosta",
      explicacao: "gost- + -a = {{gosta}}. Remember: gostar + de."
    },
    {
      tipo: "completar",
      rotulo: "Practice: questions",
      frase: "{{Onde}} {{vocês}} ___?",
      dica: "trabalhar",
      resposta: "trabalham",
      explicacao: "trabalh- + -am = {{trabalham}} (the vocês form)."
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

    // ---- revisão final (aula 1 + aula 2) ----
    {
      tipo: "escolha",
      rotulo: "Final review",
      pergunta: "A friend says “Boa noite!” at 9 p.m. What does it mean?",
      opcoes: ["Good evening / good night", "Good morning", "Thank you"],
      correta: "Good evening / good night",
      dica: "noite = night",
      explicacao: "{{Boa noite}}! works as a greeting and as a goodbye."
    },
    {
      tipo: "completar",
      rotulo: "Final review",
      frase: "{{Eu}} ___ do {{Brasil}}.",
      dica: "ser",
      resposta: "sou",
      explicacao: "{{Eu}} {{sou}} do Brasil."
    },
    {
      tipo: "escolha",
      rotulo: "Final review",
      pergunta: "How do you answer “Tudo bem?”",
      opcoes: ["Tudo bem, obrigado!", "Meu nome é Ana.", "Eu moro em São Paulo."],
      correta: "Tudo bem, obrigado!",
      dica: "The question asks how you are.",
      explicacao: "{{Tudo bem}}, {{obrigado}}!"
    },
    {
      tipo: "completar",
      rotulo: "Final review",
      frase: "{{A gente}} ___ no {{Brasil}}.",
      dica: "morar",
      resposta: "mora",
      explicacao: "{{A gente}} {{mora}}: the same form as você."
    },
    {
      tipo: "ordenar",
      rotulo: "Final review",
      pergunta: "Say: “My name is Ana. Nice to meet you!”",
      palavras: ["Meu", "nome", "é", "Ana.", "Prazer!"],
      explicacao: ""
    },
    {
      tipo: "ligar",
      rotulo: "Final review",
      pergunta: "Match each pronoun with its meaning.",
      pares: [["eu", "I"], ["você", "you (one person)"], ["vocês", "you (more than one)"], ["a gente", "we"]],
      explicacao: "{{Eu}}, {{você}}, {{vocês}}, a {{gente}}."
    },

    // ================= RESUMO =================
    {
      tipo: "teoria",
      titulo: "Summary",
      texto: `
        <ul>
          <li>Yes/no question = the statement with a rising voice and “?”: {{Você fala inglês}}?</li>
          <li>Question words go first: {{como}} (how), {{onde}} (where), {{de onde}} (from where), {{qual}} (what/which), {{quem}} (who), {{o que}} (what).</li>
          <li>{{Estar}}: {{estou}}, {{está}}, {{estão}}. Regular -ar verbs: {{trabalho}}, {{trabalha}}, {{trabalham}}; {{gosto}}, {{gosta}}, {{gostam}}.</li>
          <li>Give the question back: {{E você}}? / {{E o seu}}?</li>
        </ul>
        <p>Press <b>Finish</b> to complete the lesson.</p>`
    },
  ],
});
