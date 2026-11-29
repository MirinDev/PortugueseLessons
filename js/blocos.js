// ============================================================
// BLOCOS — cada "parte" de uma aula tem um tipo (teoria, frases, tabela...).
// Aqui está o código que desenha cada tipo.
//
// Para CRIAR UM TIPO NOVO, acrescente uma entrada em BLOCOS:
//   campos    : campos obrigatórios (o site avisa se você esquecer algum)
//   validar   : (opcional) devolve uma lista de mensagens de erro
//   exercicio : (opcional) true → o aluno precisa resolver para continuar;
//               chame ctx.resolver() quando ele acertar
//   desenhar(p, c, ctx): monta o conteúdo da parte `p` dentro do elemento `c`
//               ctx.idioma = idioma da aula, ctx.aula = aula inteira
//
// Tipos disponíveis:
//   explicar : teoria, frases, tabela, conjugacao, cena (ou dialogo)
//   praticar : escolha, completar, ordenar, ligar
// ============================================================

const BLOCOS = {};

// Texto pequeno que aparece acima de cada exercício. Troque com  rotulo: "Review"  na parte.
const rotuloDe = (p, complemento = "") => (p.rotulo || "Practice") + (complemento ? " · " + complemento : "");

// ---------- teoria: título + texto livre ----------
BLOCOS.teoria = {
  campos: ["titulo", "texto"],
  desenhar(p, c, ctx) {
    c.appendChild(el("h2", "", p.titulo));
    c.appendChild(elHTML("div", "texto", formatar(p.texto, ctx.idioma)));
  },
};

// ---------- frases: cartões com frases do dia a dia ----------
// itens: [ ["Bom dia!", "Good morning!", "nota curta opcional"], ... ]
BLOCOS.frases = {
  campos: ["titulo", "itens"],
  validar(p) {
    const erros = [];
    p.itens.forEach((it, n) => {
      if (!Array.isArray(it) || it.length < 2)
        erros.push(`a frase ${n + 1} precisa ser ["português", "inglês", "nota opcional"]`);
    });
    return erros;
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("h2", "", p.titulo));
    if (p.intro) c.appendChild(elHTML("p", "", formatar(p.intro, ctx.idioma)));

    const lista = el("div", "frases");
    p.itens.forEach(([pt, en, nota]) => {
      const cartao = el("div", "frase");
      cartao.appendChild(elHTML("div", "frase-pt", marcarPalavras(pt, ctx.idioma, true)));
      cartao.appendChild(el("div", "frase-en", en));
      if (nota) cartao.appendChild(elHTML("div", "frase-nota", formatar(nota, ctx.idioma)));
      lista.appendChild(cartao);
    });
    c.appendChild(lista);

    if (p.nota) c.appendChild(elHTML("div", "nota", formatar(p.nota, ctx.idioma)));
  },
};

// ---------- tabela: tabela genérica ----------
BLOCOS.tabela = {
  campos: ["titulo", "colunas", "linhas"],
  validar(p) {
    const erros = [];
    p.linhas.forEach((linha, n) => {
      if (linha.length !== p.colunas.length)
        erros.push(`a linha ${n + 1} tem ${linha.length} célula(s), mas há ${p.colunas.length} coluna(s)`);
    });
    return erros;
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("h2", "", p.titulo));
    if (p.intro) c.appendChild(elHTML("p", "", formatar(p.intro, ctx.idioma)));

    const caixa = el("div", "tabela-scroll");
    const t = el("table");
    const cab = el("tr");
    p.colunas.forEach((nome) => cab.appendChild(elHTML("th", "", formatar(nome, ctx.idioma))));
    t.appendChild(cab);
    p.linhas.forEach((linha) => {
      const tr = el("tr");
      linha.forEach((celula) => tr.appendChild(elHTML("td", "", formatar(celula, ctx.idioma))));
      t.appendChild(tr);
    });
    caixa.appendChild(t);
    c.appendChild(caixa);

    if (p.nota) c.appendChild(elHTML("div", "nota", formatar(p.nota, ctx.idioma)));
  },
};

// ---------- cena (ou dialogo): imagem opcional + transcrição + tradução + verbos ----------
// "dialogo" é o mesmo bloco: use quando não houver imagem.
// Imagem sem "/" no nome → procura em imagens/<id da aula>/
function caminhoImagem(arquivo, aulaId) {
  return arquivo.includes("/") ? arquivo : `imagens/${aulaId}/${arquivo}`;
}

function figura(arquivo, aulaId, alt) {
  const caminho = caminhoImagem(arquivo, aulaId);
  const img = el("img", "cena-img");
  img.alt = alt;
  img.loading = "lazy";
  img.src = caminho;
  // Se o arquivo não existir, mostra um aviso com o caminho exato onde salvar
  img.addEventListener("error", () => {
    const aviso = el("div", "img-faltando");
    aviso.appendChild(el("div", "icone", "📷"));
    aviso.appendChild(el("div", "", "Image not found. Save your picture here:"));
    aviso.appendChild(el("code", "", caminho));
    img.replaceWith(aviso);
  });
  return img;
}

function desenharImagens(p, c, ctx) {
  const arquivos = [].concat(p.imagem || []);       // aceita um nome ou uma lista de nomes
  if (arquivos.length) {
    const caixa = el("div", "cena-imagens");
    arquivos.forEach((a) => caixa.appendChild(figura(a, ctx.aula.id, p.legenda || p.titulo)));
    c.appendChild(caixa);
  }
  if (p.legenda) c.appendChild(el("p", "legenda", p.legenda));
}

function desenharTranscricao(p, c, ctx) {
  const caixa = el("div", "transcricao");

  const barra = el("div", "transcricao-barra");
  barra.appendChild(el("strong", "", "Transcript"));
  const todas = el("button", "link", "Show all translations");
  todas.onclick = () => {
    const abertas = caixa.classList.toggle("todas");
    todas.textContent = abertas ? "Hide all translations" : "Show all translations";
  };
  barra.appendChild(todas);
  caixa.appendChild(barra);

  const quemFalou = [];   // ordem em que cada personagem aparece (cada um ganha uma cor)
  p.falas.forEach(([quem, texto, traducao]) => {
    if (!quemFalou.includes(quem)) quemFalou.push(quem);
    const linha = el("div", "fala cor" + (quemFalou.indexOf(quem) % 4));
    linha.appendChild(el("div", "quem", quem));
    linha.appendChild(elHTML("div", "texto-pt", marcarPalavras(texto, ctx.idioma, true)));
    if (traducao) {
      linha.appendChild(el("div", "trad", traducao));
      const btn = el("button", "btn-trad", "EN");
      btn.title = "Show / hide the English translation";
      btn.onclick = () => linha.classList.toggle("aberta");
      linha.appendChild(btn);
    }
    caixa.appendChild(linha);
  });
  c.appendChild(caixa);
}

function desenharVerbosDaCena(p, c, ctx) {
  c.appendChild(el("h3", "", "Verbs in this conversation"));
  const caixa = el("div", "tabela-scroll");
  const t = el("table");
  const cab = el("tr");
  ["Form", "Who", "Infinitive", "Meaning", "Check"].forEach((n) => cab.appendChild(el("th", "", n)));
  t.appendChild(cab);

  p.verbos.forEach(([forma, quem, infinitivo, significado]) => {
    const tr = el("tr");
    tr.appendChild(elHTML("td", "", marcarPalavras(forma, ctx.idioma)));
    tr.appendChild(el("td", "", quem));
    tr.appendChild(elHTML("td", "", marcarPalavras(infinitivo, ctx.idioma)));
    tr.appendChild(el("td", "", significado));
    const td = el("td");
    td.appendChild(linkWiktionary(infinitivo, ctx.idioma, "conjugation ↗"));
    tr.appendChild(td);
    t.appendChild(tr);
  });
  caixa.appendChild(t);
  c.appendChild(caixa);
}

BLOCOS.cena = {
  campos: ["titulo", "falas"],
  validar(p) {
    const erros = [];
    p.falas.forEach((f, n) => {
      if (!Array.isArray(f) || f.length < 2)
        erros.push(`a fala ${n + 1} precisa ser ["quem", "texto", "tradução"]`);
    });
    (p.verbos || []).forEach((v, n) => {
      if (!Array.isArray(v) || v.length < 4)
        erros.push(`o verbo ${n + 1} precisa ser ["forma", "pronome", "infinitivo", "significado"]`);
    });
    return erros;
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("h2", "", p.titulo));
    desenharImagens(p, c, ctx);
    desenharTranscricao(p, c, ctx);
    if (p.verbos && p.verbos.length) desenharVerbosDaCena(p, c, ctx);
    if (p.nota) c.appendChild(elHTML("div", "nota", formatar(p.nota, ctx.idioma)));
  },
};
BLOCOS.dialogo = BLOCOS.cena;

// ---------- conjugacao: tabela de verbos × pronomes ----------
// Linhas da tabela. "a gente" copia a forma de "você" (é sempre igual).
const PRONOMES_CONJUGACAO = [
  { html: "{{eu}}",      chave: "eu" },
  { html: "{{você}}",    chave: "voce" },
  { html: 'a {{gente}} <small class="igual-dica">= você</small>', chave: "voce", igual: true },
  { html: "{{vocês}}",   chave: "voces" },
];

// Escreve a forma destacando a terminação (radical = infinitivo sem -ar/-er/-ir).
// Verbos irregulares (irregular: true) não destacam nada: não existe "radical + terminação".
function formaComTerminacao(forma, infinitivo, idioma, irregular) {
  const span = el("span", "pal");
  span.lang = idioma;
  span.dataset.idioma = idioma;
  const radical = infinitivo.slice(0, -2);
  if (!irregular && radical && forma.toLowerCase().startsWith(radical.toLowerCase())) {
    span.append(forma.slice(0, radical.length));
    span.appendChild(el("b", "terminacao", forma.slice(radical.length)));
  } else {
    span.textContent = forma;
  }
  return span;
}

BLOCOS.conjugacao = {
  campos: ["titulo", "verbos"],
  validar(p) {
    const erros = [];
    p.verbos.forEach((v, n) => {
      const rotulo = `verbo ${n + 1}${v.infinitivo ? ` (${v.infinitivo})` : ""}`;
      if (!v.infinitivo) erros.push(`${rotulo}: falta 'infinitivo'`);
      ["eu", "voce", "voces"].forEach((k) => {
        if (!v.formas || !v.formas[k]) erros.push(`${rotulo}: falta formas.${k}`);
      });
    });
    return erros;
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("h2", "", p.titulo));
    if (p.intro) c.appendChild(elHTML("p", "", formatar(p.intro, ctx.idioma)));

    const caixa = el("div", "tabela-scroll");
    const t = el("table");

    // cabeçalho: um verbo por coluna
    const cab = el("tr");
    cab.appendChild(el("th", "", "Pronoun"));
    p.verbos.forEach((v) => {
      const th = el("th");
      th.appendChild(elHTML("span", "verbo-nome", marcarPalavras(v.infinitivo, ctx.idioma)));
      if (v.significado) th.appendChild(el("small", "", v.significado));
      th.appendChild(linkWiktionary(v.infinitivo, ctx.idioma, "check ↗"));
      cab.appendChild(th);
    });
    t.appendChild(cab);

    // uma linha por pronome
    PRONOMES_CONJUGACAO.forEach((pr) => {
      const tr = el("tr", pr.igual ? "igual" : "");
      tr.appendChild(elHTML("td", "", formatar(pr.html, ctx.idioma)));
      p.verbos.forEach((v) => {
        const td = el("td");
        td.appendChild(formaComTerminacao(v.formas[pr.chave], v.infinitivo, ctx.idioma, v.irregular));
        tr.appendChild(td);
      });
      t.appendChild(tr);
    });

    caixa.appendChild(t);
    c.appendChild(caixa);
    if (p.nota) c.appendChild(elHTML("div", "nota", formatar(p.nota, ctx.idioma)));
  },
};

// ============================================================
// EXERCÍCIOS
// ============================================================

// ---------- escolha: múltipla escolha ----------
BLOCOS.escolha = {
  exercicio: true,
  campos: ["pergunta", "opcoes", "correta"],
  validar(p) {
    return p.opcoes.includes(p.correta)
      ? []
      : ["'correta' precisa ser igual (letra por letra) a uma das 'opcoes'"];
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("div", "rotulo", rotuloDe(p)));
    c.appendChild(elHTML("div", "pergunta", formatar(p.pergunta, ctx.idioma)));

    const caixa = el("div", "opcoes");
    const fb = el("div", "feedback");

    // as opções são embaralhadas a cada vez, para a certa não ficar sempre no mesmo lugar
    embaralhar(p.opcoes).forEach((texto) => {
      const b = el("button", "opcao", texto);
      b.onclick = () => {
        if (texto === p.correta) {
          b.classList.add("certa");
          caixa.querySelectorAll(".opcao").forEach((o) => (o.disabled = true));
          fb.className = "feedback mostrar ok";
          fb.innerHTML = "✅ Correct! " + formatar(p.explicacao || "", ctx.idioma);
          ctx.resolver();
        } else {
          b.classList.add("errada");
          b.disabled = true;
          fb.className = "feedback mostrar erro";
          fb.innerHTML = "Not quite. " + formatar(p.dica || "Try again.", ctx.idioma);
        }
      };
      caixa.appendChild(b);
    });

    c.appendChild(caixa);
    c.appendChild(fb);
  },
};

// ---------- completar: preencher a lacuna (___) ----------
const normalizar = (s) => s.trim().toLowerCase();
const semAcento = (s) => normalizar(s).normalize("NFD").replace(/[̀-ͯ]/g, "");

BLOCOS.completar = {
  exercicio: true,
  campos: ["frase", "dica", "resposta"],
  validar(p) {
    return p.frase.split("___").length === 2
      ? []
      : ["a 'frase' precisa ter exatamente um ___ (três underlines) no lugar da lacuna"];
  },
  desenhar(p, c, ctx) {
    const aceitas = [].concat(p.resposta);          // aceita uma resposta ou uma lista de respostas
    const certa = aceitas[0];

    c.appendChild(el("div", "rotulo", rotuloDe(p, "fill in the blank")));

    const [antes, depois] = p.frase.split("___");
    const linha = el("div", "pergunta");
    linha.appendChild(elHTML("span", "", formatar(antes, ctx.idioma)));
    const campo = el("input", "lacuna");
    campo.autocomplete = "off";
    campo.spellcheck = false;
    campo.setAttribute("aria-label", "your answer");
    linha.appendChild(campo);
    linha.appendChild(elHTML("span", "", formatar(depois, ctx.idioma)));
    linha.appendChild(el("span", "dica-verbo", ` (${p.dica})`));
    c.appendChild(linha);

    const fb = el("div", "feedback");
    const acoes = el("div", "acoes");
    const btnVerificar = el("button", "btn pequeno", "Check");
    const btnMostrar = el("button", "btn pequeno secundario", "Show answer");
    acoes.append(btnVerificar, btnMostrar);
    c.append(acoes, fb);

    const mostrar = (classe, html) => { fb.className = "feedback mostrar " + classe; fb.innerHTML = html; };
    const terminar = () => {
      campo.disabled = btnVerificar.disabled = btnMostrar.disabled = true;
      ctx.resolver();
    };

    function verificar() {
      const r = campo.value;
      if (!r.trim()) return;
      if (aceitas.some((a) => normalizar(a) === normalizar(r))) {
        mostrar("ok", "✅ Correct! " + formatar(p.explicacao || "", ctx.idioma));
        terminar();
      } else if (aceitas.some((a) => semAcento(a) === semAcento(r))) {
        mostrar("erro", "Almost! Check the accents.");
      } else {
        mostrar("erro", "Not quite. Check the stem and the ending, then try again.");
      }
    }

    btnVerificar.onclick = verificar;
    campo.addEventListener("keydown", (e) => { if (e.key === "Enter") verificar(); });
    btnMostrar.onclick = () => {
      campo.value = certa;
      mostrar("ok", `Answer: <b>${escapar(certa)}</b>. ` + formatar(p.explicacao || "", ctx.idioma));
      terminar();
    };

    campo.focus();
  },
};

// ---------- ordenar: colocar as palavras na ordem ----------
// palavras: na ordem CERTA (o site embaralha). alternativas: frases completas também aceitas.
BLOCOS.ordenar = {
  exercicio: true,
  campos: ["pergunta", "palavras"],
  validar(p) {
    return Array.isArray(p.palavras) && p.palavras.length >= 2
      ? []
      : ["'palavras' precisa ser uma lista com pelo menos 2 palavras, escritas na ordem CERTA (o site embaralha)"];
  },
  desenhar(p, c, ctx) {
    const certa = p.palavras.join(" ");
    const aceitas = [certa, ...[].concat(p.alternativas || [])];

    c.appendChild(el("div", "rotulo", rotuloDe(p, "put the words in order")));
    c.appendChild(elHTML("div", "pergunta", formatar(p.pergunta, ctx.idioma)));

    const resposta = el("div", "ordem-resposta");
    const banco = el("div", "ordem-banco");
    const fb = el("div", "feedback");
    const acoes = el("div", "acoes");
    const btnVerificar = el("button", "btn pequeno", "Check");
    const btnMostrar = el("button", "btn pequeno secundario", "Show answer");
    acoes.append(btnVerificar, btnMostrar);
    c.append(resposta, banco, acoes, fb);

    const fichas = p.palavras.map((texto, n) => ({ texto, n }));
    const ordemDoBanco = embaralharDiferente(fichas);
    const escolhidas = [];
    let travado = false;

    function ficha(f, classe, aoClicar) {
      const b = el("button", "ficha " + classe, f.texto);
      b.onclick = aoClicar;
      return b;
    }

    function redesenhar() {
      resposta.replaceChildren();
      banco.replaceChildren();
      escolhidas.forEach((f) =>
        resposta.appendChild(ficha(f, "colocada", () => {
          if (travado) return;
          escolhidas.splice(escolhidas.indexOf(f), 1);
          redesenhar();
        })));
      ordemDoBanco.filter((f) => !escolhidas.includes(f)).forEach((f) =>
        banco.appendChild(ficha(f, "", () => {
          if (travado) return;
          escolhidas.push(f);
          redesenhar();
        })));
      btnVerificar.disabled = travado || escolhidas.length !== fichas.length;
    }

    function terminar(htmlFeedback) {
      travado = true;
      resposta.classList.add("certa");
      btnMostrar.disabled = true;
      fb.className = "feedback mostrar ok";
      fb.innerHTML = htmlFeedback;
      redesenhar();
      ctx.resolver();
    }

    btnVerificar.onclick = () => {
      const montada = escolhidas.map((f) => f.texto).join(" ");
      if (aceitas.some((a) => normalizar(a) === normalizar(montada))) {
        terminar("✅ Correct! " + formatar(`{{${montada}}}`, ctx.idioma) + " " + formatar(p.explicacao || "", ctx.idioma));
      } else {
        fb.className = "feedback mostrar erro";
        fb.textContent = "Not quite. Tap a word in your sentence to take it back, then try a different order.";
      }
    };
    btnMostrar.onclick = () => {
      escolhidas.length = 0;
      fichas.forEach((f) => escolhidas.push(f));
      terminar(`Answer: ${formatar(`{{${certa}}}`, ctx.idioma)} ` + formatar(p.explicacao || "", ctx.idioma));
    };

    redesenhar();
  },
};

// ---------- ligar: ligar pares ----------
// pares: [ ["como", "how"], ["onde", "where"], ... ]  (esquerda ↔ direita)
BLOCOS.ligar = {
  exercicio: true,
  campos: ["pares"],
  validar(p) {
    if (!Array.isArray(p.pares) || p.pares.length < 2) return ["'pares' precisa ser uma lista com pelo menos 2 pares"];
    const erros = [];
    p.pares.forEach((par, n) => {
      if (!Array.isArray(par) || par.length < 2) erros.push(`o par ${n + 1} precisa ser ["esquerda", "direita"]`);
    });
    return erros;
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("div", "rotulo", rotuloDe(p, "match the pairs")));
    c.appendChild(elHTML("div", "pergunta", formatar(p.pergunta || "Match each item on the left with its pair on the right.", ctx.idioma)));

    const esquerda = p.pares.map(([texto], n) => ({ texto, n }));
    const direita = embaralharDiferente(p.pares.map(([, texto], n) => ({ texto, n })));

    const grade = el("div", "ligar");
    const colEsq = el("div", "ligar-col ligar-esq");
    const colDir = el("div", "ligar-col ligar-dir");
    grade.append(colEsq, colDir);
    const fb = el("div", "feedback");
    c.append(grade, fb);

    let sel = null;         // item selecionado agora: { lado, item, botao }
    let feitos = 0;

    function selecionar(lado, item, botao) {
      if (sel) sel.botao.classList.remove("selecionada");
      sel = { lado, item, botao };
      botao.classList.add("selecionada");
    }

    function clicar(lado, item, botao) {
      if (botao.disabled) return;
      if (!sel) return selecionar(lado, item, botao);
      if (sel.botao === botao) { botao.classList.remove("selecionada"); sel = null; return; }
      if (sel.lado === lado) return selecionar(lado, item, botao);   // trocou de ideia no mesmo lado

      const outro = sel.botao;
      if (sel.item.n === item.n) {                                    // par certo
        [outro, botao].forEach((b) => { b.classList.remove("selecionada"); b.classList.add("certa"); b.disabled = true; });
        sel = null;
        feitos++;
        if (feitos === p.pares.length) {
          fb.className = "feedback mostrar ok";
          fb.innerHTML = "✅ All matched! " + formatar(p.explicacao || "", ctx.idioma);
          ctx.resolver();
        }
      } else {                                                        // par errado: pisca em vermelho
        [outro, botao].forEach((b) => b.classList.add("errada"));
        sel = null;
        setTimeout(() => [outro, botao].forEach((b) => b.classList.remove("errada", "selecionada")), 600);
      }
    }

    esquerda.forEach((item) => {
      const b = el("button", "opcao", item.texto);
      b.onclick = () => clicar("esq", item, b);
      colEsq.appendChild(b);
    });
    direita.forEach((item) => {
      const b = el("button", "opcao", item.texto);
      b.onclick = () => clicar("dir", item, b);
      colDir.appendChild(b);
    });
  },
};

// ============================================================
// VALIDAÇÃO — procura erros de digitação nos arquivos de aula
// e devolve uma lista de mensagens (vazia = tudo certo).
// ============================================================
function validarAula(a, jaRegistradas = []) {
  if (!a) return ["registrarAula() recebeu uma aula vazia"];
  const erros = [];
  const nome = a.id || "(aula sem id)";
  const falha = (msg) => erros.push(`[${nome}] ${msg}`);

  if (!a.id) falha("falta o campo 'id'");
  else if (jaRegistradas.some((x) => x.id === a.id)) falha("já existe outra aula com esse 'id': troque");
  if (!a.titulo) falha("falta o campo 'titulo'");
  if (!Array.isArray(a.partes) || a.partes.length === 0) {
    falha("falta a lista 'partes' (ou ela está vazia)");
    return erros;
  }

  a.partes.forEach((p, n) => {
    const onde = `parte ${n + 1}`;
    const bloco = BLOCOS[p && p.tipo];
    if (!bloco) {
      falha(`${onde}: o tipo "${p && p.tipo}" não existe. Tipos válidos: ${Object.keys(BLOCOS).join(", ")}`);
      return;
    }
    const faltando = bloco.campos.filter((k) => p[k] === undefined || p[k] === "");
    if (faltando.length) {
      falha(`${onde} (${p.tipo}): faltam os campos ${faltando.join(", ")}`);
      return;
    }
    if (bloco.validar) {
      try {
        bloco.validar(p).forEach((m) => falha(`${onde} (${p.tipo}): ${m}`));
      } catch (e) {
        falha(`${onde} (${p.tipo}): formato inesperado (${e.message})`);
      }
    }
  });
  return erros;
}
