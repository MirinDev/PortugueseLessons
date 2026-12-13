# Como editar o site "Português pelo Inglês"

Este guia mostra como mexer no site sozinho: testar, editar uma aula, criar uma aula nova, usar imagens e mudar o visual.

---

## 1. Abrir e testar

1. Instale o **VS Code** (gratuito) e abra a pasta do projeto (`Arquivo → Abrir Pasta`).
2. Dê dois cliques em `index.html` para abrir no navegador.
3. Edite um arquivo, salve (Ctrl+S) e aperte **F5** no navegador. O site volta **para a mesma parte da aula** em que você estava (o endereço guarda isso, por exemplo `#aula1/3`).

Dicas:

- A extensão **Live Server** do VS Code recarrega o navegador sozinha a cada save.
- Se as definições do Wiktionary não aparecerem ao abrir o arquivo direto, rode `python3 -m http.server` dentro da pasta e abra `http://localhost:8000`.
- Quando algo não funciona, aperte **F12** no navegador e abra a aba **Console**: os erros aparecem lá em vermelho.
- Se houver erro de digitação nos arquivos de aula (vírgula esquecida, campo faltando, tipo escrito errado), o menu mostra uma **faixa amarela** dizendo o que é.

---

## 2. O que cada arquivo faz

| Arquivo / pasta | Para que serve | Você mexe? |
|---|---|---|
| `aulas/aula1.js`, `aula2.js` | O conteúdo das aulas | **Sim, o tempo todo** |
| `aulas/_modelo.js` | Modelo com **todos** os tipos de parte, para copiar | Só copia |
| `imagens/` | Imagens das aulas (uma pasta por aula) | Quando usar imagens |
| `index.html` | A página; tem a lista de aulas no final | Só para registrar aula nova |
| `css/style.css` | Cores, fontes e o visual de quadro-negro | Quando quiser mudar o visual |
| `js/blocos.js` | Como cada tipo de parte é desenhado | Para criar tipos novos |
| `js/dicionario.js` | A caixinha de definição do Wiktionary | Raramente |
| `js/app.js` | Menu, navegação, progresso | Raramente |
| `js/util.js` | Funções pequenas usadas por todos | Raramente |

Regra prática: **conteúdo vai em `aulas/` e `imagens/`; o resto é o "motor"**.

---

## 3. Criar uma aula nova

1. Copie `aulas/_modelo.js` para `aulas/aula3.js`.
2. No arquivo novo, troque o `id` (por exemplo `"aula3"`), o `titulo` e a `descricao`.
3. No `index.html`, no final, acrescente uma linha embaixo das outras aulas:
   ```html
   <script src="aulas/aula3.js"></script>
   ```

A ordem das linhas `<script>` é a ordem das aulas no menu.

---

## 4. Os tipos de parte

Uma aula é uma lista de **partes**, e cada parte tem um `tipo`. O `_modelo.js` mostra um exemplo de cada. Resumo:

**Para explicar**

| `tipo` | Obrigatórios | Opcionais | Para quê |
|---|---|---|---|
| `teoria` | `titulo`, `texto` | | Texto livre |
| `frases` | `titulo`, `itens` | `intro`, `nota` | Cartões de frases do dia a dia |
| `dialogo` (ou `cena`) | `titulo`, `falas` | `legenda`, `imagem`, `verbos`, `nota` | Conversa com transcrição e tradução |
| `conjugacao` | `titulo`, `verbos` | `intro`, `nota` | Tabela de verbos × pronomes |
| `tabela` | `titulo`, `colunas`, `linhas` | `intro`, `nota` | Tabela qualquer |

**Para praticar** (o botão Next só libera quando o aluno resolve)

| `tipo` | Obrigatórios | Opcionais | Para quê |
|---|---|---|---|
| `escolha` | `pergunta`, `opcoes`, `correta` | `dica`, `explicacao` | Múltipla escolha (as opções são embaralhadas) |
| `completar` | `frase`, `dica`, `resposta` | `explicacao` | Preencher a lacuna `___` |
| `ordenar` | `pergunta`, `palavras` | `alternativas`, `explicacao` | Colocar as palavras na ordem |
| `ligar` | `pares` | `pergunta`, `explicacao` | Ligar pares (palavra ↔ significado) |

Em **qualquer** parte você pode acrescentar `rascunho: true` (mostra um aviso amarelo lembrando que falta revisar). Nos **exercícios** você pode acrescentar `rotulo: "Review: Lesson 1"` para trocar o texto pequeno que aparece em cima ("Practice").

### Exemplos rápidos

**frases**: `[português, inglês, nota opcional]`
```js
{
  tipo: "frases",
  titulo: "Greetings",
  itens: [
    ["Bom dia!",  "Good morning!", "Until about noon."],
    ["Tudo bem?", "How are you?",  "{{tudo}} = everything, {{bem}} = well."],
  ],
},
```

**dialogo**: `[quem fala, texto em português, tradução]`. Todas as palavras do texto já mostram definição, sem marcar nada. Cada fala tem um botão **EN**, e há "Show all translations".
```js
{
  tipo: "dialogo",
  titulo: "A short conversation",
  falas: [
    ["Ana",   "Bom dia! Tudo bem?",  "Good morning! How are you?"],
    ["Pedro", "Tudo bem, e você?",   "I'm fine, and you?"],
  ],
  verbos: [["estou", "eu", "estar", "to be"]],   // opcional: [forma, quem, infinitivo, significado]
},
```
A tabela de verbos tem um link **conjugation ↗** para o Wiktionary, para conferir a conjugação completa.

**conjugacao**: um verbo por coluna. A linha de **a gente** é preenchida sozinha com a forma de **você**. Use `irregular: true` em `ser`, `estar`, `ir`... para não destacar a terminação em amarelo.
```js
{
  tipo: "conjugacao",
  titulo: "Two verbs",
  verbos: [
    { infinitivo: "falar", significado: "to speak", formas: { eu: "falo", voce: "fala", voces: "falam" } },
    { infinitivo: "ser",   significado: "to be", irregular: true, formas: { eu: "sou", voce: "é", voces: "são" } },
  ],
},
```
Cada verbo tem um link **check ↗** que abre a página dele no Wiktionary.

**escolha**: `correta` precisa ser **igual, letra por letra**, a uma das `opcoes`.

**completar**: `___` (três underlines) marca a lacuna e pode ficar no começo da frase. `resposta` pode ser uma lista de respostas aceitas. Maiúsculas e espaços não importam; se o aluno esquecer só o acento, o site avisa "Check the accents".

**ordenar**: escreva as `palavras` **na ordem certa**; o site embaralha. Se houver outra ordem aceitável, coloque em `alternativas: ["Frase completa alternativa."]`.

**ligar**: `pares: [["como", "how"], ["onde", "where"]]`. A coluna da direita é embaralhada. Serve também para pergunta ↔ resposta.

---

## 5. Marcações nos textos

Nos campos `texto`, `intro`, `nota`, `pergunta`, `frase`, `explicacao`, `dica`, nas células de `tabela` e nas notas das frases:

| Você escreve | Aparece |
|---|---|
| `{{casa}}` | a palavra *casa* com definição ao passar o mouse |
| `{{eu falo}}` | as duas palavras, cada uma com a sua definição |
| `**importante**` | **importante** (negrito) |
| `<b>`, `<i>`, `<ul><li>`, `<p>` | HTML normal |

Os textos em português de `frases` (primeira coluna) e `dialogo` **não** precisam de `{{ }}`: todas as palavras já são clicáveis.

---

## 6. Imagens (para quando você tiver)

Qualquer `dialogo`/`cena`, `teoria`, `frases` ou `tabela` aceita imagem (nas telas que não são diálogo, `legenda` vira a legenda da figura):

1. Salve a imagem em `imagens/aula1/` (crie a pasta com o `id` da aula), por exemplo `cena1.jpg`.
2. Na parte, escreva `imagem: "cena1.jpg",` (ou uma lista: `imagem: ["a.jpg", "b.jpg"],`).
3. Se o arquivo não existir, a parte mostra um aviso com o caminho exato onde salvar.

Nomes sem espaço nem acento. Se o nome tiver uma barra (`"outra-pasta/foto.jpg"`), o caminho é usado como está, a partir do `index.html`.

---

## 7. Mudar o visual

Tudo está em `css/style.css`. No topo, em `:root`, ficam as cores e as fontes:

- `--quadro`: cor do fundo do quadro
- `--giz`: cor do texto
- `--amarelo` (títulos), `--verde` (subtítulos e links), `--azul`, `--rosa`: cores de destaque
- `--madeira` e `--laranja`: a prateleira
- `--fonte-giz`: fonte dos títulos (letra cursiva)

A fonte cursiva (Kaushan Script) vem do Google Fonts e **precisa de internet**; sem ela entra uma fonte cursiva do sistema. Para trocar, escolha outra em fonts.google.com, atualize a linha `<link href="https://fonts.googleapis.com/...">` do `index.html` e o nome em `--fonte-giz`.

A bandeira do menu é um SVG no `index.html` (procure `<svg class="bandeira"`). O giz e o apagador da prateleira são desenhados só com CSS (`.giz`, `.apagador`).

---

## 8. Erros comuns

- **Faixa amarela no menu:** leia a mensagem; ela diz a aula, a parte e o campo.
- **Aula não aparece no menu:** falta a linha `<script src="aulas/aulaN.js"></script>` no `index.html`, ou o nome do arquivo está diferente.
- **Tela em branco ou nada funciona:** quase sempre é vírgula, aspa ou chave esquecida. Abra o Console (F12): ele aponta o arquivo e a linha.
- **Aspas dentro de aspas:** `"Ele disse "oi""` quebra. Use aspas curvas `“oi”` ou escreva `\"oi\"`.
- **Texto com várias linhas:** use crases `` `...` `` em vez de aspas.
- **Parte aparece com caixa vermelha:** o texto da caixa diz o que está errado naquela parte; o resto do site continua funcionando.

---

## 9. Aprendendo com o código

Ordem de leitura sugerida (do mais simples ao mais complexo):

1. `aulas/aula1.js`: só dados; dá para entender sem saber programar.
2. `css/style.css`: comece pelas cores no topo (`:root`).
3. `js/util.js`: funções pequenas (`el`, `marcarPalavras`, `embaralhar`).
4. `js/blocos.js`: um bloco por vez; `teoria` é o mais simples, `ligar` o mais complexo.
5. `js/dicionario.js`: como a busca no Wiktionary funciona (`fetch`, cache, eventos).
6. `js/app.js`: o menu e a navegação.

Mini-desafios (uma mudança por vez; salve e aperte F5 para ver):

- Mude `--amarelo` em `style.css` para outra cor.
- Acrescente um verbo na tabela da aula 1 (por exemplo `trabalhar`: trabalho, trabalha, trabalham).
- Crie uma aula 3 com 5 frases novas e 3 exercícios.
- Em `dicionario.js`, mude o tempo de espera do mouse (`200`) e veja a diferença.
- Em `blocos.js`, mude o texto do botão "Show all translations".

Para criar um **tipo de parte novo** (por exemplo, um bloco de áudio), acrescente uma entrada em `BLOCOS` no `js/blocos.js`: o comentário no topo do arquivo explica os campos.

---

## 10. Um aviso sobre direitos autorais

Se for usar imagens e falas de um desenho ou de um vídeo, lembre que têm direitos autorais. Para estudo próprio é uma coisa; publicar o site na internet é outra. Se for publicar, prefira conteúdo seu ou com licença que permita.


---

## Novidades

**Exemplos na conjugação.** Em cada verbo do bloco `conjugacao`, acrescente `exemplos`; use `*asteriscos*` para destacar a forma verbal:

```js
{ infinitivo: "ser", significado: "to be", formas: { eu: "sou", voce: "é", voces: "são" },
  exemplos: [ ["Eu *sou* do Brasil.", "I am from Brazil."] ] }
```

**Diálogos em balões.** Os blocos `dialogo` aparecem como conversa: um lado para cada personagem, botão **EN** em cada balão (ou clique no balão) para ver a tradução, e o botão "Show all translations" (a escolha fica salva). Passar o mouse nas palavras continua funcionando.

**Mais diálogos.** No começo de cada aula há uma seção só, "Practice dialogues" (`tipo: "dialogos"`), com abas, uma por diálogo. Para criar mais, copie um item dentro de `lista: [ ... ]` e troque as falas. (Um diálogo solto no meio da aula continua sendo `tipo: "dialogo"`.)

**Aula 3.** `aulas/aula3.js` (ter, ir, fazer, verbos em -er/-ir, querer/poder, planos, conectores). A ordem no menu é a ordem das linhas `<script>` no `index.html`.

---

## Método "diálogo primeiro, explicação depois"

1. Coloque um bloco `dialogo` curto que já use o assunto novo.
2. Logo depois, na tela de explicação (`teoria`, `frases`, `tabela` ou `conjugacao`), acrescente `origem` com a(s) frase(s) do diálogo de onde o assunto saiu. Elas aparecem em balões no topo da tela, com tradução:

```js
{
  tipo: "conjugacao",
  titulo: "Ter (to have)",
  origem: [["Eu tenho dois irmãos.", "I have two brothers."],
           ["A gente tem um gato.", "We have a cat."]],     // várias frases
  // origem: ["Eu tenho dois irmãos.", "I have two brothers."],  // ou só uma
  // origemRotulo: "From the dialogue",                       // título opcional
  verbos: [ ... ],
}
```

**Balões em todo lugar:** `frases` (recaps e listas de frases), exemplos de conjugação e `origem` usam o mesmo visual dos diálogos: toque no balão ou no botão **EN** para ver a tradução; "Show all translations" liga todas de uma vez (e fica salvo).

---

## Passagem de tempo no diálogo

Dentro de `falas`, um texto solto (sem colchetes) vira uma linha divisória, para mostrar que o tempo passou (assim "oi" e "tchau" não ficam colados):

```js
falas: [
  ["Mia", "Oi, Caio! Bom dia!", "Hi, Caio! Good morning!"],
  "Later, at the end of the day",
  ["Mia", "Tchau, Caio!", "Bye, Caio!"],
]
```


---

## Espanhol (ES) e traduções

- Em todo balão (diálogo, frases, exemplos, "origem") o botão **EN · ES** mostra inglês e espanhol. As traduções **sempre começam escondidas**; "Show all translations" vale só para aquela caixa.
- O espanhol de cada frase fica em `js/referencias.js`, em `ES_FRASES` (a chave é a frase em português, sem asteriscos nem `{{ }}`). Também pode vir direto: 4º item da fala `["quem","pt","en","es"]`, 4º item da frase `["pt","en","nota","es"]` ou 3º item do exemplo.
- As tabelas de conjugação buscam English/Español em `VERBOS_REF` (mesmo arquivo). Para um verbo novo, copie uma linha e preencha as 4 formas `[eu, você, a gente, vocês]`.
- Tabelas: sempre o português na coluna da esquerda e as traduções ao lado.

## Estrutura recomendada de uma aula

1. Abra com um diálogo (ou texto) que mostre o assunto da aula, sem tela de boas-vindas.
2. Depois venha a explicação, com `origem` (as frases do diálogo de onde o assunto saiu).
3. Revisão de aulas anteriores: sem tela de "recap"; reaproveite frases antigas nos diálogos novos e nos exercícios.
4. Falsos amigos: só como nota logo depois do texto que contém a palavra.


---

## Diálogo completo dentro da explicação

Nas telas com `origem`, cada balão de exemplo vem seguido do seu próprio link **"↳ from “título”: see it in the dialogue"**: ele abre uma janelinha com o diálogo inteiro, com aquela frase contornada em amarelo. Os balões são ordenados automaticamente pela cronologia (ordem dos diálogos e das falas), não pela ordem em que você escreveu. Fecha com o botão, com **Esc** ou clicando fora.

- O site procura sozinho o diálogo da aula que contém a frase. Se houver duas opções, use `origemDialogo: "Título do diálogo"`.
- **Aviso automático:** se uma frase de `origem` não existir em nenhum diálogo da aula, aparece um aviso amarelo no menu. Assim você descobre quando um diálogo foi apagado ou a frase foi escrita diferente.

## Verbos irregulares

Os verbos irregulares ganham um pequeno asterisco laranja (**\***; passe o mouse ou veja o rodapé do cartão para saber quais formas), tanto na tabela de conjugação quanto em "Verbs in this conversation". Para marcar um verbo novo, preencha `irreg: "..."` no `VERBOS_REF` (js/referencias.js) ou use `irregular: true` no verbo da conjugação.

A tabela de conjugação mostra: infinitivo em destaque (fora da tabela) → Who → Português → English / Español (com o infinitivo nessas línguas no cabeçalho).


---

## Aula 4: lugares e "agora"

`aulas/aula4.js` (25 telas): ir + ao/no/pra, aonde × onde, de ônibus × no ônibus, presente × estar + gerúndio, já/ainda e pretérito perfeito (regulares, fui/fiz/tive). As duas ilustrações em giz são `imagens/aula4/lugares1.svg`, `lugares2.svg`, `lugares3.svg` e `agora.svg`: troque por suas próprias imagens (ou cenas) salvando com o mesmo nome, ou mude `imagem:` na tela. Os diálogos são originais; se você achar uma cena do desenho, substitua as falas de um deles mantendo o mesmo formato.

Nos exercícios `escolha`, `correta` pode ser uma lista para aceitar mais de uma resposta: `correta: ["na", "à", "pra"]`.
