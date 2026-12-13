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
    if (p.imagem) desenharImagens(p, c, ctx);
    desenharOrigem(p, c, ctx);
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
    if (p.imagem) desenharImagens(p, c, ctx);
    if (p.intro) c.appendChild(elHTML("p", "", formatar(p.intro, ctx.idioma)));

    desenharOrigem(p, c, ctx);
    const { caixa, chat } = criarCaixaConversa("Phrases");
    p.itens.forEach(([pt, en, nota, es], n) => criarFala(chat, { pt, en, nota, es, ordem: n, ctx }));
    c.appendChild(caixa);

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
    if (p.imagem) desenharImagens(p, c, ctx);
    desenharOrigem(p, c, ctx);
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
  // sem imagem, a legenda funciona como "cenário" do diálogo (uma etiqueta com 📍)
  if (p.legenda) c.appendChild(el("p", arquivos.length ? "legenda" : "legenda cenario", p.legenda));
}

// Preferência "mostrar todas as traduções": lembrada no navegador (quando ele deixa).
const CHAVE_TRADUCOES = "mostrarTraducoes";
// As traduções começam SEMPRE escondidas (nada é lembrado entre visitas).
try { localStorage.removeItem(CHAVE_TRADUCOES); } catch (e) { /* sem problema */ }
function lerPreferenciaTraducoes() { return false; }
function salvarPreferenciaTraducoes() { /* de propósito: não guarda nada */ }

// ---------- balões de conversa (usados por diálogos, frases, exemplos e "origem") ----------
// Uma caixa com a barra (título + botão "mostrar todas as traduções") e a lista de balões.
function criarCaixaConversa(rotulo) {
  const caixa = el("div", "transcricao");
  const barra = el("div", "transcricao-barra");
  barra.appendChild(el("strong", "", rotulo));
  const todas = el("button", "pilula");
  todas.type = "button";
  const rotular = () => {
    const ligado = caixa.classList.contains("todas");
    todas.textContent = ligado ? "Hide all translations" : "Show all translations";
    todas.setAttribute("aria-pressed", String(ligado));
  };
  caixa.classList.toggle("todas", lerPreferenciaTraducoes());
  rotular();
  todas.onclick = () => {
    const ligado = caixa.classList.toggle("todas");
    salvarPreferenciaTraducoes(ligado);
    rotular();
  };
  barra.appendChild(todas);
  caixa.appendChild(barra);
  const chat = el("div", "chat");
  caixa.appendChild(chat);
  return { caixa, chat };
}

// Espanhol: vem de js/referencias.js (ES_FRASES: "frase em português" → "frase en español"),
// ou direto na fala (4º item) / na frase (4º item) / no exemplo (3º item).
function buscarEspanhol(pt) {
  if (typeof ES_FRASES === "undefined") return "";
  const chave = String(pt).replace(/\*\*|\*|\{\{|\}\}/g, "").trim();
  return ES_FRASES[chave] || "";
}

// Um balão. o = { quem?, pt, en?, es?, nota?, ordem, ctx, destaque?, lado? }
//   com "quem": avatar + nome, alternando esquerda/direita (diálogo)
//   sem "quem": balão simples à esquerda, só mudando a cor (frases soltas)
function criarFala(chat, o) {
  const cor = o.ordem % 4;
  const lado = o.lado || (o.quem ? (o.ordem % 2 === 0 ? "esq" : "dir") : "esq");
  const linha = el("div", `fala cor${cor} ${lado}${o.quem ? "" : " solo"}${o.marcada ? " marcada" : ""}`);

  if (o.quem) {
    const avatar = el("div", "avatar", o.quem.trim().charAt(0).toUpperCase());
    avatar.setAttribute("aria-hidden", "true");
    linha.appendChild(avatar);
  }

  const balao = el("div", "balao");
  if (o.quem) balao.appendChild(el("div", "quem", o.quem));
  const marcar = o.destaque ? marcarComDestaque : marcarPalavras;
  balao.appendChild(elHTML("div", "texto-pt", marcar(o.pt, o.ctx.idioma, true)));
  if (o.nota) balao.appendChild(elHTML("div", "nota-balao", formatar(o.nota, o.ctx.idioma)));

  const es = o.es || buscarEspanhol(o.pt);
  if (o.en || es) {
    const trad = el("div", "trad");
    if (o.en) trad.appendChild(elHTML("div", "linha-trad", `<span class="lang">EN</span> ${escapar(o.en)}`));
    if (es) trad.appendChild(elHTML("div", "linha-trad", `<span class="lang">ES</span> ${escapar(es)}`));
    balao.appendChild(trad);
    const btn = el("button", "btn-trad", o.en && es ? "EN · ES" : (o.en ? "EN" : "ES"));
    btn.type = "button";
    btn.title = "Show / hide the translation";
    btn.setAttribute("aria-expanded", "false");
    const alternar = () => btn.setAttribute("aria-expanded", String(linha.classList.toggle("aberta")));
    btn.onclick = (e) => { e.stopPropagation(); alternar(); };
    // tocar no balão também abre a tradução (menos nas palavras, que mostram a definição)
    balao.classList.add("clicavel");
    balao.onclick = (e) => { if (!e.target.closest(".pal, a, button")) alternar(); };
    balao.appendChild(btn);
  }
  linha.appendChild(balao);
  chat.appendChild(linha);
}

// Diálogo: cada personagem tem uma cor e um avatar com a inicial do nome;
// o 1º fala à esquerda, o 2º à direita, o 3º à esquerda de novo...
function desenharTranscricao(p, c, ctx, destaques = []) {
  const { caixa, chat } = criarCaixaConversa("Dialogue");
  const quemFalou = [];
  p.falas.forEach((fala) => {
    if (typeof fala === "string") {          // "Later that day": marca a passagem de tempo
      chat.appendChild(el("div", "pausa", fala));
      return;
    }
    const [quem, texto, traducao, espanhol] = fala;
    if (!quemFalou.includes(quem)) quemFalou.push(quem);
    const marcada = destaques.some((d) => limparTexto(texto).includes(limparTexto(d)));
    criarFala(chat, { quem, pt: texto, en: traducao, es: espanhol, ordem: quemFalou.indexOf(quem), ctx, marcada });
  });
  c.appendChild(caixa);
}


// ---------- "origem": achar e abrir o diálogo completo ----------
function limparTexto(t) { return String(t).replace(/\*\*|\*|\{\{|\}\}/g, "").replace(/\s+/g, " ").trim(); }

function linhasDeOrigem(p) {
  if (!p || !p.origem) return [];
  return Array.isArray(p.origem[0]) ? p.origem : [p.origem];
}

// diálogos da aula (blocos "dialogo"/"cena" com falas)
function dialogosDaAula(aula) {
  return ((aula && aula.partes) || []).filter((x) => x && Array.isArray(x.falas) && x.titulo);
}

// o 1º diálogo que contém a frase (ou o que o autor indicou em origemDialogo)
function acharDialogo(aula, pt, preferido) {
  const alvo = limparTexto(pt);
  const lista = dialogosDaAula(aula);
  const ordem = preferido ? [...lista.filter((d) => d.titulo === preferido), ...lista.filter((d) => d.titulo !== preferido)] : lista;
  return ordem.find((d) => d.falas.some((f) => Array.isArray(f) && limparTexto(f[1]).includes(alvo))) || null;
}

let ultimoFoco = null;
function abrirDialogoCompleto(d, ctx, destaques) {
  ultimoFoco = document.activeElement;
  const fundo = el("div", "modal-fundo");
  const caixa = el("div", "modal");
  caixa.setAttribute("role", "dialog");
  caixa.setAttribute("aria-modal", "true");
  caixa.setAttribute("aria-label", d.titulo);

  const topo = el("div", "modal-topo");
  topo.appendChild(el("h3", "", d.titulo));
  const fechar = el("button", "modal-fechar", "✕ Close");
  fechar.type = "button";
  topo.appendChild(fechar);
  caixa.appendChild(topo);

  const corpo = el("div", "modal-corpo");
  desenharImagens(d, corpo, ctx);
  desenharTranscricao(d, corpo, ctx, destaques);
  caixa.appendChild(corpo);
  fundo.appendChild(caixa);

  const sair = () => {
    document.removeEventListener("keydown", tecla);
    fundo.remove();
    document.body.classList.remove("modal-aberto");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  };
  const tecla = (e) => { if (e.key === "Escape") sair(); };
  fechar.onclick = sair;
  fundo.onclick = (e) => { if (e.target === fundo) sair(); };
  document.addEventListener("keydown", tecla);
  document.body.appendChild(fundo);
  document.body.classList.add("modal-aberto");
  fechar.focus();
  const alvo = corpo.querySelector(".fala.marcada");
  if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ block: "center" });
}

// "origem": mostra, numa tela de explicação, a(s) frase(s) do diálogo de onde o assunto saiu.
//   origem: ["Bom dia! Tudo bem?", "Good morning! How are you?"]            (uma frase)
//   origem: [["Bom dia!", "Good morning!"], ["Tudo bem?", "How are you?"]]   (várias)
function desenharOrigem(p, c, ctx) {
  if (!p.origem) return;
  const { caixa, chat } = criarCaixaConversa(p.origemRotulo || "From the dialogue");
  caixa.classList.add("origem");

  // posição de cada frase no(s) diálogo(s) da aula: mantém a cronologia
  const todos = dialogosDaAula(ctx.aula);
  const itens = linhasDeOrigem(p).map(([pt, en, es], n) => {
    const d = acharDialogo(ctx.aula, pt, p.origemDialogo);
    const alvo = limparTexto(pt);
    const pos = d ? d.falas.findIndex((f) => Array.isArray(f) && limparTexto(f[1]).includes(alvo)) : -1;
    return { pt, en, es, d, ordem: (d ? todos.indexOf(d) : 999) * 1000 + (pos < 0 ? 999 : pos), n };
  }).sort((x, y) => x.ordem - y.ordem || x.n - y.n);

  itens.forEach((it, n) => {
    criarFala(chat, { pt: it.pt, en: it.en, es: it.es, ordem: n, ctx, destaque: true });
    if (it.d) {
      const btn = el("button", "ref-dialogo", `↳ from “${it.d.titulo}”: see it in the dialogue`);
      btn.type = "button";
      btn.onclick = () => abrirDialogoCompleto(it.d, ctx, [it.pt]);
      chat.appendChild(btn);
    }
  });
  c.appendChild(caixa);
}

// Verbo irregular: só um asterisco discreto (a explicação aparece ao passar o mouse e no rodapé da conjugação)
function seloIrregular(ref, forcado) {
  const detalhe = (typeof forcado === "string" && forcado) || (ref && ref.irreg) || "";
  if (!detalhe && forcado !== true) return null;
  const selo = el("span", "selo-irregular", "*");
  selo.title = `irregular verb${detalhe ? ": " + detalhe.replace(/^(very )?irregular:?\s*/i, "") : ""}`;
  selo.setAttribute("aria-label", "irregular verb");
  return selo;
}

function desenharVerbosDaCena(p, c, ctx) {
  c.appendChild(el("h3", "", "Verbs in this conversation"));
  const caixa = el("div", "tabela-scroll");
  const t = el("table");
  const cab = el("tr");
  ["Infinitive", "Who", "Form", "English", "Español", "Check"].forEach((n) => cab.appendChild(el("th", "", n)));
  t.appendChild(cab);

  // ordem: infinitivo (na ordem em que aparece) → eu / você / a gente / vocês
  const primeiro = {};
  p.verbos.forEach((v) => { if (!(v[2] in primeiro)) primeiro[v[2]] = Object.keys(primeiro).length; });
  const posto = (q) => {
    const x = String(q).toLowerCase().trim();
    if (x === "eu") return 0;
    if (x.startsWith("a gente")) return 2;
    if (x.startsWith("vocês") || x.startsWith("eles") || x.startsWith("elas")) return 3;
    return 1;                                    // você, ele, ela, o senhor, nomes...
  };
  const ordenados = [...p.verbos].sort((x, y) => primeiro[x[2]] - primeiro[y[2]] || posto(x[1]) - posto(y[1]));

  ordenados.forEach(([forma, quem, infinitivo, significado]) => {
    const ref = (typeof VERBOS_REF !== "undefined" && VERBOS_REF[infinitivo]) || {};
    const tr = el("tr");
    const tdInf = el("td");
    tdInf.appendChild(elHTML("span", "", marcarPalavras(infinitivo, ctx.idioma)));
    const selo = seloIrregular(ref, false);
    if (selo) { tdInf.appendChild(document.createTextNode(" ")); tdInf.appendChild(selo); }
    tr.appendChild(tdInf);
    tr.appendChild(el("td", "", quem));
    tr.appendChild(elHTML("td", "", marcarPalavras(forma, ctx.idioma)));
    tr.appendChild(el("td", "", significado));
    tr.appendChild(el("td", "", ref.esInf || "–"));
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
      if (typeof f === "string") return;     // marcador de tempo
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

// ---------- dialogos: vários diálogos numa única seção, com abas ----------
// lista: [ { titulo, legenda, falas, verbos?, nota? }, ... ]   (mesmos campos do bloco "dialogo")
BLOCOS.dialogos = {
  campos: ["titulo", "lista"],
  validar(p) {
    const erros = [];
    p.lista.forEach((d, n) => {
      if (!d || !Array.isArray(d.falas) || !d.falas.length) erros.push(`o diálogo ${n + 1} precisa de 'falas'`);
      else erros.push(...BLOCOS.cena.validar(d).map((e) => `diálogo ${n + 1}: ${e}`));
    });
    return erros;
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("h2", "", p.titulo));
    if (p.intro) c.appendChild(elHTML("div", "texto", formatar(p.intro, ctx.idioma)));

    const abas = el("div", "abas");
    abas.setAttribute("role", "tablist");
    const painel = el("div", "painel-dialogo");
    const botoes = [];
    const mostrar = (n) => {
      botoes.forEach((b, k) => { b.setAttribute("aria-selected", String(k === n)); b.tabIndex = k === n ? 0 : -1; });
      painel.replaceChildren();
      const d = p.lista[n];
      painel.appendChild(el("h3", "titulo-dialogo", d.titulo));
      desenharImagens(d, painel, ctx);
      desenharTranscricao(d, painel, ctx);
      if (d.verbos && d.verbos.length) desenharVerbosDaCena(d, painel, ctx);
      if (d.nota) painel.appendChild(elHTML("div", "nota", formatar(d.nota, ctx.idioma)));
    };
    p.lista.forEach((d, n) => {
      const nome = String(d.titulo).replace(/^[^:]*:\s*/, "");
      const b = el("button", "aba", `${n + 1} · ${nome}`);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.onclick = () => mostrar(n);
      botoes.push(b);
      abas.appendChild(b);
    });
    c.appendChild(abas);
    c.appendChild(painel);
    mostrar(0);
  },
};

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
      (v.exemplos || []).forEach((ex, k) => {
        if (!Array.isArray(ex) || ex.length < 2)
          erros.push(`${rotulo}: o exemplo ${k + 1} precisa ser ["frase em português", "tradução"]`);
      });
    });
    return erros;
  },
  desenhar(p, c, ctx) {
    c.appendChild(el("h2", "", p.titulo));
    desenharOrigem(p, c, ctx);
    if (p.intro) c.appendChild(elHTML("p", "", formatar(p.intro, ctx.idioma)));

    // um cartão por verbo: Português à esquerda, English e Español ao lado
    p.verbos.forEach((v) => {
      const ref = (typeof VERBOS_REF !== "undefined" && VERBOS_REF[v.infinitivo]) || {};
      const en = v.en || ref.en || [];
      const es = v.es || ref.es || [];
      const cartao = el("div", "verbo-cartao");

      // 1) o infinitivo, em destaque, fora da tabela
      const topo = el("div", "verbo-topo");
      topo.appendChild(elHTML("span", "verbo-nome", marcarPalavras(v.infinitivo, ctx.idioma)));
      const selo = seloIrregular(ref, v.irregular);
      if (selo) topo.appendChild(selo);
      topo.appendChild(linkWiktionary(v.infinitivo, ctx.idioma, "check ↗"));
      cartao.appendChild(topo);

      // 2) quem  →  3) conjugação  →  4) o infinitivo nas outras línguas (no cabeçalho de cada coluna)
      const caixa = el("div", "tabela-scroll");
      const t = el("table", "conj");
      const cab = el("tr");
      cab.appendChild(el("th", "", "Who"));
      cab.appendChild(el("th", "", "Português"));
      const thEn = el("th");
      thEn.appendChild(document.createTextNode("English"));
      if (v.significado) thEn.appendChild(el("small", "", v.significado));
      cab.appendChild(thEn);
      const thEs = el("th");
      thEs.appendChild(document.createTextNode("Español"));
      if (ref.esInf || v.esInf) thEs.appendChild(el("small", "", ref.esInf || v.esInf));
      cab.appendChild(thEs);
      t.appendChild(cab);
      PRONOMES_CONJUGACAO.forEach((pr, i) => {
        const tr = el("tr", pr.igual ? "igual" : "");
        tr.appendChild(elHTML("td", "", formatar(pr.html, ctx.idioma)));
        const td = el("td");
        td.appendChild(formaComTerminacao(v.formas[pr.chave], v.infinitivo, ctx.idioma, v.irregular));
        tr.appendChild(td);
        tr.appendChild(el("td", "lado", en[i] || ""));
        tr.appendChild(el("td", "lado", es[i] || ""));
        t.appendChild(tr);
      });
      caixa.appendChild(t);
      cartao.appendChild(caixa);
      if (selo) cartao.appendChild(el("p", "rodape-irregular", `* ${selo.title}`));
      c.appendChild(cartao);
    });

    // exemplos de cada verbo (a forma conjugada, entre *asteriscos*, sai em destaque)
    if (p.verbos.some((v) => v.exemplos && v.exemplos.length)) {
      const { caixa: cx, chat } = criarCaixaConversa("Examples");
      let n = 0;
      p.verbos.forEach((v) => {
        (v.exemplos || []).forEach(([pt, en, es]) => criarFala(chat, { pt, en, es, ordem: n++, ctx, destaque: true }));
      });
      c.appendChild(cx);
    }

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
    const corretas = Array.isArray(p.correta) ? p.correta : [p.correta];
    return corretas.length > 0 && corretas.every((opcao) => p.opcoes.includes(opcao))
      ? []
      : ["'correta' precisa ser uma opção, ou uma lista de opções, presente em 'opcoes'"];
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
        const corretas = Array.isArray(p.correta) ? p.correta : [p.correta];
        if (corretas.includes(texto)) {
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
    linhasDeOrigem(p).forEach((l) => {
      if (!Array.isArray(l) || !l[0]) falha(`${onde} (${p.tipo}): 'origem' precisa ser ["frase", "tradução"]`);
      else if (!acharDialogo(a, l[0], p.origemDialogo))
        falha(`${onde} (${p.tipo}): a frase de 'origem' "${l[0]}" não aparece em nenhum diálogo desta aula`);
    });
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
