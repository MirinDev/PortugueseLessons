// ============================================================
// AULA 1: Olá! Meu nome é...
// Cumprimentos, "como vai você?", nome e origem.
// Pronomes: eu, você, a gente, vocês.
//
// Método: três diálogos curtos, cada um seguido da explicação das frases que
// saíram dele (campo 'origem'), com poucas frases repetidas em contextos familiares.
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
      tipo: "dialogo",
      titulo: "Good morning!",
      legenda: "Two classmates at school. Read it first; tap a bubble (or EN · ES) only if you need the translation.",
      falas: [
        ["Laurie", "Oi, Ttrolki! Bom dia!", "Hi, Ttrolki! Good morning!"],
        ["Ttrolki", "Bom dia, Laurie! Tudo bem?", "Good morning, Laurie! How are you?"],
        ["Laurie", "Tudo bem! E você?", "I'm fine! And you?"],
        ["Ttrolki", "Estou bem, obrigado.", "I'm well, thank you."],
        "Later, at the end of the day",
        ["Laurie", "Tchau, Ttrolki! Até logo!", "Bye, Ttrolki! See you later!"],
        ["Ttrolki", "Tchau, Laurie!", "Bye, Laurie!"],
      ],
      verbos: [
        ["estou", "eu", "estar", "to be (how you feel)"],
      ],
      nota: "<b>Tip:</b> hover over (or tap) any Portuguese word to see its definition. Tap a bubble, or the <b>EN · ES</b> button, to see the translation.",
    },

    {
      tipo: "frases",
      titulo: "Greetings",
      origem: [["Oi, Ttrolki! Bom dia!", "Hi, Ttrolki! Good morning!"], ["Tchau, Ttrolki! Até logo!", "Bye, Ttrolki! See you later!"]],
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

    {
      tipo: "frases",
      titulo: "How are you?",
      origem: [["Bom dia, Laurie! Tudo bem?", "Good morning, Laurie! How are you?"], ["Estou bem, obrigado.", "I'm well, thank you."]],
      intro: "Ask, answer, and give the question back:",
      itens: [
        ["Tudo bem?",           "How are you? / All good?",   "The most common way. {{tudo}} = everything, {{bem}} = well."],
        ["Tudo bem!",           "All good!",                  "The usual answer to “Tudo bem?”."],
        ["Como vai você?",      "How are you?",               "A bit more formal. {{vai}} comes from {{ir}} (to go): literally “how do you go?”."],
        ["Estou bem, obrigado.", "I'm well, thank you.",      "A woman says {{obrigada}}. {{Estou}} is a form of {{estar}} (to be); more in Lesson 2."],
        ["E você?",             "And you?",                   "Use it to give the question back."],
        ["Muito obrigado!", "Thank you very much!", "Also {{obrigado}} (a man) / {{obrigada}} (a woman). A very common reply: {{de nada}} (you\'re welcome)."],
        ["De nada!", "You\'re welcome!", "Literally “of nothing”."],
      ],
    },

    {
      tipo: "completar",
      frase: "{{Tudo}} ___?",
      dica: "well",
      resposta: "bem",
      explicacao: "{{Tudo bem}}? is the everyday way to ask “how are you?”."
    },

    {
      tipo: "dialogo",
      titulo: "What is your name?",
      legenda: "Two people meet at a language class.",
      falas: [
        ["Olga", "Oi! Qual é o seu nome?", "Hi! What is your name?"],
        ["ALU", "Meu nome é ALU. E você?", "My name is ALU. And you?"],
        ["Olga", "Eu me chamo Olga. Prazer!", "My name is Olga. Nice to meet you!"],
        ["ALU", "Prazer em te conhecer, Olga!", "Nice to meet you, Olga!"],
        ["Olga", "O prazer é meu!", "The pleasure is mine!"],
      ],
    },

    {
      tipo: "frases",
      titulo: "My name is…",
      origem: [["Meu nome é ALU.", "My name is ALU."], ["Prazer em te conhecer, Olga!", "Nice to meet you, Olga!"], ["O prazer é meu!", "The pleasure is mine!"]],
      itens: [
        ["Meu nome é ALU.", "My name is ALU.", "{{meu}} = my, {{nome}} = name, {{é}} = is."],
        ["Qual é o seu nome?", "What is your name?", "{{qual}} = what/which. {{seu}} = your."],
        ["Eu me chamo Olga.", "My name is Olga. (lit. “I call myself Olga”)", "Another way to say it."],
        ["Prazer!", "Nice to meet you!", "The short, everyday version."],
        ["Muito prazer!", "Very nice to meet you!", "A bit warmer."],
        ["Prazer em te conhecer.", "Nice to meet you. (lit. “pleasure in meeting you”)", "Also: {{prazer em conhecer você}}. More formal: {{prazer em conhecê-lo}} (to a man) / {{conhecê-la}} (to a woman)."],
        ["É um prazer te conhecer.", "It's a pleasure to meet you.", "Same idea, a little longer."],
        ["O prazer é meu!", "The pleasure is mine!", "A kind reply. A quick one: {{igualmente}} (likewise)."],
      ],
    },

    {
      tipo: "dialogo",
      titulo: "After class",
      legenda: "Three people talk after the lesson.",
      falas: [
        ["Ttrolki", "De onde você é, Kirisita?", "Where are you from, Kirisita?"],
        ["Kirisita", "Eu sou do Brasil. Eu moro em São Paulo. E vocês, de onde são?", "I am from Brazil. I live in São Paulo. And you (all), where are you from?"],
        ["ALU", "A gente é de Portugal. Eu moro em Lisboa.", "We are from Portugal. I live in Lisbon."],
        ["Ttrolki", "Eu também!", "Me too!"],
        ["Kirisita", "Você fala inglês, ALU?", "Do you speak English, ALU?"],
        ["ALU", "Falo um pouco. E você?", "I speak a little. And you?"],
        ["Kirisita", "Eu falo, sim!", "I do speak it!"],
      ],
      verbos: [
        ["sou", "eu", "ser", "to be"],
        ["são", "vocês", "ser", "to be"],
        ["é", "a gente", "ser", "to be"],
        ["moro", "eu", "morar", "to live"],
        ["falo", "eu", "falar", "to speak"],
        ["fala", "você", "falar", "to speak"],
      ],
      nota: "<b>Eu moro</b> = “I live” (Spanish: <i>yo vivo</i>). <b>Falo um pouco</b>: no “eu” needed, just like Spanish <i>hablo un poco</i>.",
    },

    {
      tipo: "frases",
      titulo: "Where are you from?",
      origem: [["Eu sou do Brasil. Eu moro em São Paulo. E vocês, de onde são?", "I am from Brazil. I live in São Paulo. And you (all), where are you from?"], ["Falo um pouco. E você?", "I speak a little. And you?"]],
      itens: [
        ["De onde você é?", "Where are you from?", "{{de}} = from, {{onde}} = where."],
        ["E vocês, de onde são?", "And you (all), where are you from?", "{{vocês}} = you, more than one person."],
        ["Eu sou do Brasil.", "I am from Brazil.", "{{do}} = {{de}} + {{o}} (“from the”): in Portuguese it is {{o Brasil}}."],
        ["A gente é de Portugal.", "We are from Portugal.", "No “o” before Portugal, so just {{de}}."],
        ["Eu moro em Lisboa.", "I live in Lisbon.", "{{moro}} comes from {{morar}} (to live). {{em}} = in."],
        ["Você fala inglês, ALU?", "Do you speak English, ALU?", "A question is just the statement with a rising voice. No “do” needed!"],
        ["Falo um pouco.", "I speak a little.", "{{falo}} comes from {{falar}} (to speak). {{Um pouco}} = a little."],
      ],
    },

    {
      tipo: "tabela",
      titulo: "Who is talking? The pronouns",
      origem: [["Eu sou do Brasil.", "I am from Brazil."], ["E vocês, de onde são?", "And you (all), where are you from?"], ["A gente é de Portugal.", "We are from Portugal."], ["Você fala inglês, ALU?", "Do you speak English, ALU?"]],
      intro: "A pronoun says who does the action. You need only four for now:",
      colunas: ["Português", "English", "Español", "When you use it"],
      linhas: [
        ["{{eu}}", "I", "yo", "Talking about yourself."],
        ["{{você}}", "you (one person)", "tú / usted", "The usual “you” in Brazil."],
        ["a {{gente}}", "we", "nosotros", "Everyday “we”: you and me, or us."],
        ["{{vocês}}", "you (more than one)", "ustedes", "The plural of você."],
      ],
      nota: "{{Ele}} (he), {{ela}} (she) and <b>a gente</b> take the same verb form as <b>você</b>. {{Eles}} and {{elas}} (they) take the same form as <b>vocês</b>. So there are really only <b>three</b> forms to learn: for <b>eu</b>, for <b>você</b> and for <b>vocês</b>. Like in Spanish, the ending already shows who is talking, so the pronoun is often dropped (<b>Falo</b> = <i>hablo</i>).",
    },

    {
      tipo: "conjugacao",
      titulo: "The verb ser (to be)",
      origem: [["Meu nome é ALU.", "My name is ALU."], ["Eu sou do Brasil.", "I am from Brazil."]],
      intro: "In “Meu nome <b>é</b> Ana” and “Eu <b>sou</b> Pedro”, the verb is {{ser}} (to be). It is irregular, so just memorize it:",
      verbos: [
        { infinitivo: "ser", significado: "to be", irregular: true, formas: { eu: "sou", voce: "é", voces: "são" },
          exemplos: [
            ["Eu *sou* do Brasil.", "I am from Brazil."],
            ["Meu nome *é* Ana.", "My name is Ana."],
            ["Vocês *são* brasileiros?", "Are you (all) Brazilian?"],
          ] },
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

    {
      tipo: "conjugacao",
      titulo: "Two regular verbs: falar and morar",
      origem: [["Eu moro em Lisboa.", "I live in Lisbon."], ["Falo um pouco.", "I speak a little."]],
      intro: "Take the infinitive, remove <b>-ar</b> to get the <b>stem</b>, then add the ending for who is acting. The endings are in yellow.",
      verbos: [
        { infinitivo: "falar", significado: "to speak", formas: { eu: "falo", voce: "fala", voces: "falam" },
          exemplos: [
            ["Eu *falo* inglês.", "I speak English."],
            ["Você *fala* português?", "Do you speak Portuguese?"],
            ["Vocês *falam* inglês?", "Do you (all) speak English?"],
          ] },
        { infinitivo: "morar", significado: "to live",  formas: { eu: "moro", voce: "mora", voces: "moram" },
          exemplos: [
            ["Eu *moro* em São Paulo.", "I live in São Paulo."],
            ["A gente *mora* no Brasil.", "We live in Brazil."],
            ["Vocês *moram* aqui?", "Do you (all) live here?"],
          ] },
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

    {
      tipo: "frases",
      titulo: "Short answers",
      intro: "Someone asks <b>Você fala inglês?</b> You can answer in several natural ways:",
      origem: [["Falo um pouco.", "I speak a little."], ["Eu falo, sim!", "I do speak it!"]],
      itens: [
        ["Sim.", "Yes.", "Just “yes” is fine."],
        ["Falo.", "I do. (lit. “I speak”)", "Only the verb: very natural, because the ending already says who."],
        ["Sim, falo.", "Yes, I speak.", "“Yes” + the verb."],
        ["Sim, eu falo.", "Yes, I speak.", "“Yes” + {{eu}} + the verb."],
        ["Eu falo, sim!", "I do speak it!", "{{Eu}} can come first, with {{sim}} at the end."],
      ],
      nota: "All of these mean the same thing. Choose the one that feels easiest!",
    },

    {
      tipo: "escolha",
      pergunta: "How do you say “My name is Pedro”?",
      opcoes: ["Meu nome é Pedro.", "Eu nome é Pedro.", "Meu nome sou Pedro."],
      correta: "Meu nome é Pedro.",
      dica: "“Meu nome” is not “eu”, so the verb is not sou.",
      explicacao: "{{Meu}} {{nome}} {{é}} {{Pedro}}."
    },

    {
      tipo: "teoria",
      titulo: "Summary",
      texto: `
        <ul>
          <li>Greetings: {{oi}}, {{bom dia}}, {{boa tarde}}, {{boa noite}}, {{tchau}}.</li>
          <li>How are you? {{Tudo bem}}? / {{Como vai você}}? → {{Tudo bem}}! / {{Estou bem}}, {{obrigado}}.</li>
          <li>Your name: {{Meu nome é}} … / {{Qual é o seu nome}}? / {{Prazer}}! / {{Prazer em te conhecer}}! / {{O prazer é meu}}!</li>
          <li>Where from: {{De onde você é}}? / {{Eu sou do}} … / {{Eu moro em}} … / {{Falo um pouco}}. Short answers: {{Sim}}. / {{Falo}}. / {{Sim, eu falo}}.</li>
          <li>Pronouns: {{eu}}, {{você}}, a {{gente}}, {{vocês}}. <b>a gente</b> uses the <b>você</b> form.</li>
          <li>Present tense of -ar verbs: stem + <b>-o</b>, <b>-a</b>, <b>-am</b>. And {{ser}}: {{sou}}, {{é}}, {{são}}.</li>
        </ul>
        <p>Press <b>Finish</b>. Lesson 2 starts with a quick recap.</p>`
    },
  ],
});
