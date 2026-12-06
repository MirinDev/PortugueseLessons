// ============================================================
// MODELO DE AULA
//
// Como usar:
//   1) Copie este arquivo, por exemplo para aulas/aula3.js
//   2) Troque o "id" (precisa ser único)
//   3) No index.html, acrescente:  <script src="aulas/aula3.js"></script>
//   4) Apague as partes que não quiser e edite as outras
//
// Regras de ouro:
//   - cada parte é um { ... } e as partes são separadas por vírgula
//   - textos ficam entre aspas "..." ou entre crases `...` (crases permitem várias linhas)
//   - dentro de aspas duplas, use “ ” (aspas curvas) ou \" para aspas
//   - se algo der errado, o menu mostra uma faixa amarela com o que está faltando
//
// Nos textos:  {{palavra}} = palavra com definição ao passar o mouse
//              **texto**   = negrito      (HTML normal também vale)
// ============================================================

registrarAula({
  id: "aula-modelo",
  idioma: "pt",                     // idioma ensinado (código do Wiktionary: pt, es, fr, ja...)
  tema: "Everyday Portuguese",      // etiqueta pequena no menu
  titulo: "Lesson N: Title",
  descricao: "One sentence shown in the lesson menu.",

  partes: [

    // ================= EXPLICAR =================

    // ---------- teoria: título + texto livre ----------
    {
      tipo: "teoria",
      titulo: "Title of this part",
      origem: ["Bom dia! Tudo bem?", "Good morning! How are you?"],   // opcional: a frase do diálogo de onde veio (serve em teoria, frases, tabela e conjugacao)
      texto: `
        <p>Write the explanation here with {{palavras}} you want to be clickable.</p>
        <div class="nota">A highlighted tip.</div>`
    },

    // ---------- frases: cartões com frases do dia a dia ----------
    // cada item: [português, inglês, nota curta opcional]
    {
      tipo: "frases",
      titulo: "Everyday phrases",
      intro: "Optional text above the cards.",
      itens: [
        ["Bom dia!",  "Good morning!", "Until about noon."],
        ["Tudo bem?", "How are you?",  "The most common way. {{tudo}} = everything."],
        ["Tchau!",    "Bye!"],                     // a nota é opcional
      ],
      nota: "Optional note below the cards."
    },

    // ---------- dialogo (ou cena): transcrição + tradução (+ verbos) ----------
    // "cena" é o mesmo bloco; com  imagem: "arquivo.jpg"  mostra uma imagem em cima.
    {
      tipo: "dialogo",
      titulo: "A short conversation",
      legenda: "Optional caption.",
      // imagem: "cena1.jpg",                    // opcional: arquivo em imagens/<id da aula>/
      falas: [                                  // [quem fala, texto em português, tradução]
        ["Ana",   "Bom dia! Tudo bem?",         "Good morning! How are you?"],
        ["Pedro", "Tudo bem, e você?",          "I'm fine, and you?"],
      ],
      verbos: [                                 // opcional: [forma, quem, infinitivo, significado]
        ["estou", "eu", "estar", "to be"],
      ],
      nota: "Optional note below the conversation."
    },

    // ---------- conjugacao: tabela de verbos × pronomes ----------
    // formas: eu, voce, voces  (a linha "a gente" copia "voce" sozinha)
    // irregular: true  → não destaca a terminação (use em ser, estar, ir...)
    {
      tipo: "conjugacao",
      titulo: "Conjugation table",
      intro: "Optional text above the table.",
      verbos: [
        { infinitivo: "falar", significado: "to speak", formas: { eu: "falo", voce: "fala", voces: "falam" } },
        { infinitivo: "ser",   significado: "to be",    irregular: true, formas: { eu: "sou", voce: "é", voces: "são" } },
      ],
      nota: "Optional note."
    },

    // ---------- tabela: tabela genérica ----------
    {
      tipo: "tabela",
      titulo: "Table title",
      intro: "Optional text above the table.",
      colunas: ["Portuguese", "English"],
      linhas: [
        ["{{casa}}", "house"],
        ["{{livro}}", "book"],
      ],
      nota: "Optional note below the table."
    },

    // ================= PRATICAR =================
    // Em qualquer exercício,  rotulo: "Review: Lesson 1"  troca o texto pequeno em cima ("Practice").
    // O botão Next só libera quando o aluno resolve.

    // ---------- escolha: múltipla escolha (as opções são embaralhadas) ----------
    {
      tipo: "escolha",
      pergunta: "Question text with {{palavras}} if you want.",
      opcoes: ["wrong answer", "right answer", "another wrong answer"],
      correta: "right answer",                 // igual (letra por letra) a uma das opções
      dica: "Shown when the student gets it wrong.",
      explicacao: "Shown when the student gets it right."
    },

    // ---------- completar: preencher a lacuna ----------
    {
      tipo: "completar",
      rotulo: "Review: Lesson 1",
      frase: "{{Eu}} ___ {{português}}.",       // ___ marca a lacuna (pode estar no começo)
      dica: "falar",                            // aparece entre parênteses
      resposta: "falo",                         // ou uma lista de respostas aceitas: ["falo", "falo."]
      explicacao: "Shown when the student gets it right."
    },

    // ---------- ordenar: colocar as palavras na ordem ----------
    {
      tipo: "ordenar",
      pergunta: "Say: “What is your name?”",
      palavras: ["Qual", "é", "o", "seu", "nome?"],    // na ordem CERTA; o site embaralha
      // alternativas: ["Qual é seu nome?"],           // opcional: outras frases também aceitas
      explicacao: ""
    },

    // ---------- ligar: ligar pares ----------
    {
      tipo: "ligar",
      pergunta: "Match each word with its meaning.",   // opcional
      pares: [["como", "how"], ["onde", "where"], ["quem", "who"]],
      explicacao: "Optional text shown at the end."
    },
  ],
});
