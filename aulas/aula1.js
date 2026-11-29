// ============================================================
// AULA 1: Olá! Meu nome é...
// Cumprimentos, "como vai você?", nome e origem.
// Pronomes: eu, você, a gente, vocês.
//
// Método: poucas frases, sempre as mesmas, repetidas em contextos
// familiares (cumprimento → conversa → exercício → conversa completa).
//
// A lista completa de campos está em COMO-EDITAR.md.
// ============================================================

registrarAula({
  id: "aula1",          // único; também é o nome da pasta de imagens: imagens/aula1/
  idioma: "pt",         // idioma que está sendo ensinado (código do Wiktionary)
  tema: "Everyday Portuguese",
  titulo: "Lesson 1: Hello! My name is…",
  descricao: "Greetings, “how are you?”, your name and where you are from, with eu, você, a gente and vocês.",

  partes: [

    // ---------------- 1. Boas-vindas ----------------
    {
      tipo: "teoria",
      titulo: "Welcome to Lesson 1",
      texto: `
        <p>You will learn to have your first conversation in Brazilian Portuguese:</p>
        <ul>
          <li>say hello and goodbye: {{oi}}, {{bom dia}}, {{tchau}}</li>
          <li>ask and answer “how are you?”</li>
          <li>say your name and where you are from</li>
          <li>use four pronouns: {{eu}}, {{você}}, a {{gente}} and {{vocês}}</li>
        </ul>
        <p>The same few phrases come back again and again. That is on purpose: repetition makes them feel familiar.</p>
        <div class="nota">
          <b>Tip:</b> hover over (or tap) any Portuguese word to see its definition. Try it now: {{bom}}, {{dia}}.
        </div>`
    },

    // ---------------- 2. Cumprimentos ----------------
    {
      tipo: "frases",
      titulo: "Greetings",
      intro: "Start with these. Say them out loud!",
      itens: [
        ["Oi!",        "Hi!",                          "Informal, used all day. {{Olá}} is a bit more formal."],
        ["Bom dia!",   "Good morning!",                "Until about noon."],
        ["Boa tarde!", "Good afternoon!",              "From noon until it gets dark."],
        ["Boa noite!", "Good evening! / Good night!",  "A greeting and a goodbye."],
        ["Tchau!",     "Bye!",                         "Also: {{até logo}} (see you later)."],
      ],
      nota: "{{Bom}} goes with {{dia}}, and {{boa}} goes with {{tarde}} and {{noite}}: dia is masculine, tarde and noite are feminine."
    },
    {
      tipo: "escolha",
      pergunta: "You meet a friend at 8 a.m. What do you say?",
      opcoes: ["Bom dia!", "Boa noite!", "Boa tarde!"],
      correta: "Bom dia!",
      dica: "8 a.m. is early in the day.",
      explicacao: "{{Bom dia}}! = Good morning."
    },

    // ---------------- 3. Como vai você? ----------------
    {
      tipo: "frases",
      titulo: "How are you?",
      intro: "Ask, answer, and give the question back:",
      itens: [
        ["Tudo bem?",           "How are you? / All good?",   "The most common way. {{tudo}} = everything, {{bem}} = well."],
        ["Tudo bem!",           "All good!",                  "The usual answer to “Tudo bem?”."],
        ["Como vai você?",      "How are you?",               "A bit more formal. {{vai}} comes from {{ir}} (to go): literally “how do you go?”."],
        ["Estou bem, obrigado.", "I'm well, thank you.",      "A woman says {{obrigada}}. {{Estou}} is a form of {{estar}} (to be); more in Lesson 2."],
        ["E você?",             "And you?",                   "Use it to give the question back."],
      ],
    },
    {
      tipo: "dialogo",
      titulo: "Our first conversation",
      legenda: "Read it, then tap EN to check each line. Ana and Pedro will come back later.",
      falas: [
        ["Ana",   "Bom dia! Tudo bem?",            "Good morning! How are you?"],
        ["Pedro", "Bom dia! Tudo bem, e você?",    "Good morning! I'm fine, and you?"],
        ["Ana",   "Estou bem, obrigada.",          "I'm well, thank you."],
        ["Pedro", "Que bom!",                      "Great! / Good to hear!"],
      ],
      verbos: [
        ["estou", "eu", "estar", "to be (how you feel)"],
      ],
    },
    {
      tipo: "completar",
      frase: "{{Tudo}} ___?",
      dica: "well",
      resposta: "bem",
      explicacao: "{{Tudo bem}}? is the everyday way to ask “how are you?”."
    },

    // ---------------- 4. Pronomes ----------------
    {
      tipo: "tabela",
      titulo: "Who is talking? The pronouns",
      intro: "A pronoun says who does the action. You need only four for now:",
      colunas: ["Portuguese", "English", "When you use it"],
      linhas: [
        ["{{eu}}",      "I",                          "Talking about yourself."],
        ["{{você}}",    "you (one person)",           "The usual “you” in Brazil."],
        ["a {{gente}}", "we",                         "Everyday “we”: you and me, or us."],
        ["{{vocês}}",   "you (more than one person)", "The plural of você."],
      ],
      nota: `{{Ele}} (he), {{ela}} (she) and <b>a gente</b> take the same verb form as <b>você</b>.
             {{Eles}} and {{elas}} (they) take the same form as <b>vocês</b>.
             So there are really only <b>three</b> forms to learn: for <b>eu</b>, for <b>você</b> and for <b>vocês</b>.`
    },

    // ---------------- 5. Meu nome é... ----------------
    {
      tipo: "frases",
      titulo: "My name is…",
      itens: [
        ["Meu nome é Ana.",      "My name is Ana.",                 "{{meu}} = my, {{nome}} = name, {{é}} = is."],
        ["Qual é o seu nome?",   "What is your name?",              "{{qual}} = what/which. {{seu}} = your."],
        ["Eu me chamo Pedro.",   "My name is Pedro. (lit. “I call myself Pedro”)", "Another way to say it. Same meaning as “Meu nome é”."],
        ["Prazer!",              "Nice to meet you!",               "Also: {{muito prazer}}."],
      ],
    },
    {
      tipo: "conjugacao",
      titulo: "The verb ser (to be)",
      intro: "In “Meu nome <b>é</b> Ana” and “Eu <b>sou</b> Pedro”, the verb is {{ser}} (to be). It is irregular, so just memorize it:",
      verbos: [
        { infinitivo: "ser", significado: "to be", irregular: true, formas: { eu: "sou", voce: "é", voces: "são" } },
      ],
      nota: "In “Meu nome é Ana”, “meu nome” counts as one thing (like ele or ela), so the verb is {{é}}."
    },
    {
      tipo: "completar",
      frase: "{{Meu}} {{nome}} ___ {{Pedro}}.",
      dica: "ser",
      resposta: "é",
      explicacao: "“Meu nome” works like ele/ela, so: Meu nome {{é}} Pedro."
    },
    {
      tipo: "completar",
      frase: "{{Eu}} ___ {{Ana}}.",
      dica: "ser",
      resposta: "sou",
      explicacao: "{{Eu}} {{sou}} Ana. With eu, ser is {{sou}}."
    },

    // ---------------- 6. De onde você é? ----------------
    {
      tipo: "frases",
      titulo: "Where are you from?",
      itens: [
        ["De onde você é?",       "Where are you from?",          "{{de}} = from, {{onde}} = where."],
        ["Eu sou do Brasil.",     "I am from Brazil.",            "{{do}} = {{de}} + {{o}} (“from the”): in Portuguese it is {{o Brasil}}."],
        ["Eu moro em São Paulo.", "I live in São Paulo.",         "{{moro}} comes from {{morar}} (to live). {{em}} = in."],
        ["Eu falo inglês.",       "I speak English.",             "{{falo}} comes from {{falar}} (to speak)."],
        ["Você fala português?",  "Do you speak Portuguese?",     "A question is just the statement with a rising voice. No “do” needed!"],
        ["Um pouco.",             "A little.",                    "A perfect answer for beginners."],
      ],
    },
    {
      tipo: "conjugacao",
      titulo: "Two regular verbs: falar and morar",
      intro: "Take the infinitive, remove <b>-ar</b> to get the <b>stem</b>, then add the ending for who is acting. The endings are in yellow.",
      verbos: [
        { infinitivo: "falar", significado: "to speak", formas: { eu: "falo", voce: "fala", voces: "falam" } },
        { infinitivo: "morar", significado: "to live",  formas: { eu: "moro", voce: "mora", voces: "moram" } },
      ],
      nota: "<b>a gente</b> always copies <b>você</b>. The same endings work for every regular -ar verb. Click “check ↗” to see the full table on Wiktionary."
    },
    {
      tipo: "completar",
      frase: "{{Eu}} ___ {{inglês}}.",
      dica: "falar",
      resposta: "falo",
      explicacao: "fal- + -o = {{falo}}."
    },
    {
      tipo: "completar",
      frase: "{{Vocês}} ___ em {{São Paulo}}?",
      dica: "morar",
      resposta: "moram",
      explicacao: "mor- + -am = {{moram}}."
    },
    {
      tipo: "escolha",
      pergunta: "{{A gente}} ___ {{inglês}}. (falar)",
      opcoes: ["fala", "falo", "falam"],
      correta: "fala",
      dica: "{{A gente}} uses the same form as você.",
      explicacao: "{{A gente}} {{fala}} {{inglês}}: the same form as você."
    },

    // ---------------- 7. Tudo junto ----------------
    {
      tipo: "dialogo",
      titulo: "Ana and Pedro, again",
      legenda: "The same phrases again, now all together. Notice how many you already know!",
      falas: [
        ["Ana",   "Bom dia! Qual é o seu nome?",                              "Good morning! What is your name?"],
        ["Pedro", "Bom dia! Meu nome é Pedro. E você?",                       "Good morning! My name is Pedro. And you?"],
        ["Ana",   "Eu me chamo Ana. Prazer!",                                 "My name is Ana. Nice to meet you!"],
        ["Pedro", "Prazer! De onde você é?",                                  "Nice to meet you! Where are you from?"],
        ["Ana",   "Eu sou do Brasil. Eu moro em São Paulo. E você?",          "I am from Brazil. I live in São Paulo. And you?"],
        ["Pedro", "Eu sou do Canadá. Eu falo inglês e um pouco de português.", "I am from Canada. I speak English and a little Portuguese."],
        ["Ana",   "Que bom! Tchau, Pedro!",                                   "Great! Bye, Pedro!"],
      ],
      verbos: [
        ["é",    "meu nome", "ser",   "to be"],
        ["sou",  "eu",       "ser",   "to be"],
        ["moro", "eu",       "morar", "to live"],
        ["falo", "eu",       "falar", "to speak"],
      ],
      nota: "Count the repeated phrases: <b>Bom dia</b>, <b>Meu nome é</b>, <b>Prazer</b>, <b>De onde você é</b>, <b>Eu moro</b>, <b>Eu falo</b>."
    },
    {
      tipo: "escolha",
      pergunta: "How do you say “My name is Pedro”?",
      opcoes: ["Meu nome é Pedro.", "Eu nome é Pedro.", "Meu nome sou Pedro."],
      correta: "Meu nome é Pedro.",
      dica: "“Meu nome” is not “eu”, so the verb is not sou.",
      explicacao: "{{Meu}} {{nome}} {{é}} {{Pedro}}."
    },

    // ---------------- 8. Resumo ----------------
    {
      tipo: "teoria",
      titulo: "Summary",
      texto: `
        <ul>
          <li>Greetings: {{oi}}, {{bom dia}}, {{boa tarde}}, {{boa noite}}, {{tchau}}.</li>
          <li>How are you? {{Tudo bem}}? / {{Como vai você}}? → {{Tudo bem}}! / {{Estou bem}}, {{obrigado}}.</li>
          <li>Your name: {{Meu nome é}} … / {{Qual é o seu nome}}? / {{Prazer}}!</li>
          <li>Where from: {{De onde você é}}? / {{Eu sou do}} … / {{Eu moro em}} … / {{Eu falo}} …</li>
          <li>Pronouns: {{eu}}, {{você}}, a {{gente}}, {{vocês}}. <b>a gente</b> uses the <b>você</b> form.</li>
          <li>Present tense of -ar verbs: stem + <b>-o</b>, <b>-a</b>, <b>-am</b>. And {{ser}}: {{sou}}, {{é}}, {{são}}.</li>
        </ul>
        <p>Press <b>Finish</b>. Lesson 2 starts with a quick recap.</p>`
    },
  ],
});
