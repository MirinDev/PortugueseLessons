// ============================================================
// APP — menu, navegação entre as partes e progresso.
// Normalmente você não precisa mexer aqui.
// ============================================================

const AULAS = [];    // aulas registradas, na ordem em que os arquivos são carregados
const AVISOS = [];   // problemas encontrados nos arquivos de aula

// Cada arquivo em aulas/ chama esta função uma vez
function registrarAula(aula) {
  const erros = validarAula(aula, AULAS);
  erros.forEach((m) => console.warn("Aula com problema: " + m));
  AVISOS.push(...erros);
  if (aula && aula.id && Array.isArray(aula.partes) && !AULAS.some((a) => a.id === aula.id)) {
    AULAS.push(aula);
  }
}

// ---------- Estado ----------
let aula = null;              // aula aberta
let i = 0;                    // parte atual (começa em 0)
let resolvidos = new Set();   // partes de exercício já resolvidas

// ---------- Progresso salvo no navegador (só quais aulas foram concluídas) ----------
function lerConcluidas() {
  try { return JSON.parse(localStorage.getItem("aulasConcluidas")) || {}; }
  catch (e) { return {}; }
}
function marcarConcluida(id) {
  try {
    const c = lerConcluidas();
    c[id] = true;
    localStorage.setItem("aulasConcluidas", JSON.stringify(c));
  } catch (e) { /* navegador sem armazenamento: tudo bem */ }
}

// ---------- Endereço (#aula1/3): ao recarregar a página (F5) você volta para a mesma parte.
// Muito útil enquanto você edita uma aula. ----------
function salvarPosicao() {
  const hash = `#${aula.id}/${i + 1}`;
  try { history.replaceState(null, "", hash); }
  catch (e) { location.replace(hash); }
}
function limparPosicao() {
  try { history.replaceState(null, "", "#"); } catch (e) { /* sem problema */ }
}

// ---------- Telas ----------
function mostrarTela(id) {
  ["tela-menu", "tela-aula"].forEach((t) => $(t).classList.toggle("escondida", t !== id));
}

function montarMenu() {
  const lista = $("lista-aulas");
  lista.replaceChildren();
  const feitas = lerConcluidas();

  if (AULAS.length === 0) {
    lista.appendChild(el("p", "sub", "No lessons found. Check the <script> lines at the bottom of index.html."));
  }
  AULAS.forEach((a) => {
    const b = el("button", "card");
    if (feitas[a.id]) b.appendChild(el("span", "ok", "✓ Done"));
    b.appendChild(el("span", "tema", a.tema || "Lesson"));
    b.appendChild(el("strong", "", a.titulo));
    if (a.descricao) b.appendChild(el("small", "", a.descricao));
    b.onclick = () => abrirAula(a.id, 0);
    lista.appendChild(b);
  });

  // faixa amarela com os problemas encontrados nos arquivos de aula
  const faixa = $("avisos");
  faixa.replaceChildren();
  if (AVISOS.length) {
    faixa.appendChild(el("strong", "", `⚠ ${AVISOS.length} problema(s) nos arquivos de aula (detalhes no Console: F12)`));
    const ul = el("ul");
    AVISOS.slice(0, 8).forEach((m) => ul.appendChild(el("li", "", m)));
    faixa.appendChild(ul);
    faixa.classList.remove("escondida");
  } else {
    faixa.classList.add("escondida");
  }
}

function voltarAoMenu() {
  esconderTooltip();
  limparPosicao();
  montarMenu();
  mostrarTela("tela-menu");
}

function abrirAula(id, passo = 0) {
  aula = AULAS.find((a) => a.id === id);
  i = Math.max(0, Math.min(passo, aula.partes.length - 1));
  resolvidos = new Set();
  mostrarTela("tela-aula");
  renderPasso();
}

function caixaErro(msg) {
  return el("div", "erro-bloco", msg);
}

// ---------- Desenhar a parte atual ----------
function renderPasso() {
  esconderTooltip();
  const p = aula.partes[i];
  const c = $("conteudo");
  c.replaceChildren();
  window.scrollTo(0, 0);

  $("contador").textContent = `Step ${i + 1} of ${aula.partes.length}`;
  $("progresso").style.width = ((i + 1) / aula.partes.length) * 100 + "%";
  $("btn-anterior").disabled = i === 0;
  $("btn-proximo").textContent = i === aula.partes.length - 1 ? "Finish ✓" : "Next →";
  salvarPosicao();

  const passoDoBloco = i;
  const resolver = () => {
    resolvidos.add(passoDoBloco);
    if (i === passoDoBloco) $("btn-proximo").disabled = false;
  };

  let travar = false;                        // exercício ainda não resolvido?
  const bloco = p && BLOCOS[p.tipo];
  if (!bloco) {
    c.appendChild(caixaErro(`Parte ${i + 1}: tipo "${p && p.tipo}" desconhecido. Tipos válidos: ${Object.keys(BLOCOS).join(", ")}.`));
  } else {
    if (p.rascunho) {
      c.appendChild(el("div", "rascunho",
        "✏️ RASCUNHO: troque este conteúdo pelo seu e apague a linha “rascunho: true” quando terminar."));
    }
    try {
      bloco.desenhar(p, c, { aula, idioma: aula.idioma || "pt", resolver });
      travar = !!bloco.exercicio && !resolvidos.has(i);
    } catch (erro) {
      console.error(erro);
      c.appendChild(caixaErro(`Parte ${i + 1} (${p.tipo}): não consegui desenhar (${erro.message}). Veja o Console (F12).`));
    }
  }
  $("btn-proximo").disabled = travar;
}

// ---------- Navegação ----------
$("btn-anterior").onclick = () => { if (i > 0) { i--; renderPasso(); } };

$("btn-proximo").onclick = () => {
  if (i < aula.partes.length - 1) {
    i++;
    renderPasso();
  } else {
    marcarConcluida(aula.id);
    voltarAoMenu();
  }
};

$("btn-sair").onclick = voltarAoMenu;

// ---------- Início ----------
// Lê o endereço (#aula1/3) e abre a aula/parte correspondente; sem endereço válido, mostra o menu.
function irParaEndereco() {
  const m = location.hash.match(/^#([\w-]+)\/(\d+)$/);
  if (m && AULAS.some((a) => a.id === m[1])) {
    abrirAula(m[1], Number(m[2]) - 1);
  } else {
    esconderTooltip();
    montarMenu();
    mostrarTela("tela-menu");
  }
}

// Roda depois que todos os <script> (inclusive os das aulas) foram carregados.
document.addEventListener("DOMContentLoaded", irParaEndereco);
// Também reage quando o endereço muda com a página aberta (colar um link, botão Voltar do navegador)
window.addEventListener("hashchange", irParaEndereco);
