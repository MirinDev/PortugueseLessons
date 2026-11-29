// ============================================================
// DICIONÁRIO — mostra a definição do Wiktionary ao passar o mouse
// (ou tocar) em qualquer elemento com a classe "pal".
// Normalmente você não precisa mexer aqui.
// ============================================================

const WIKT = "https://en.wiktionary.org";

// Nome do idioma como aparece na página do Wiktionary (usado na âncora do link).
// Para ensinar outro idioma no futuro, é só acrescentar aqui.
const NOMES_IDIOMAS = {
  pt: "Portuguese", en: "English", es: "Spanish", fr: "French",
  it: "Italian", de: "German", ja: "Japanese",
};

// Link da página da palavra no Wiktionary, já na seção do idioma.
function urlWiktionary(palavra, idioma) {
  const ancora = NOMES_IDIOMAS[idioma] ? "#" + NOMES_IDIOMAS[idioma] : "";
  return `${WIKT}/wiki/${encodeURIComponent(palavra.toLowerCase())}${ancora}`;
}

// Cria um <a> que abre o Wiktionary em outra aba
function linkWiktionary(palavra, idioma, texto) {
  const a = el("a", "", texto);
  a.href = urlWiktionary(palavra, idioma);
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

// ---------- Busca ----------
// Resultado: { status: "ok", entradas } | { status: "nao-achou" } | { status: "erro" }
const cacheDefinicoes = new Map();

async function buscarDefinicao(palavra, idioma) {
  const chave = idioma + ":" + palavra.toLowerCase();
  if (cacheDefinicoes.has(chave)) return cacheDefinicoes.get(chave);

  let houveErro = false;
  // tenta minúscula primeiro ("Falo" → "falo"), depois do jeito que veio
  for (const tentativa of new Set([palavra.toLowerCase(), palavra])) {
    try {
      const resp = await fetch(`${WIKT}/api/rest_v1/page/definition/${encodeURIComponent(tentativa)}`);
      if (resp.status === 404) continue;                 // a página não existe
      if (!resp.ok) { houveErro = true; continue; }
      const json = await resp.json();
      if (json[idioma]) {
        const r = { status: "ok", entradas: json[idioma] };
        cacheDefinicoes.set(chave, r);
        return r;
      }
    } catch (e) {
      houveErro = true;                                   // sem internet, bloqueio etc.
    }
  }
  const r = { status: houveErro ? "erro" : "nao-achou" };
  if (!houveErro) cacheDefinicoes.set(chave, r);          // erros não ficam em cache: dá para tentar de novo
  return r;
}

// As definições vêm em HTML; pegamos só o texto (DOMParser não executa scripts)
function textoDaDefinicao(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("ul, ol, dl").forEach((e) => e.remove());   // tira exemplos aninhados
  return doc.body.textContent.trim();
}

// ---------- Caixinha ----------
const tooltip = $("tooltip");
let spanAtual = null;
let pedidoAtual = 0;       // para ignorar respostas antigas se o mouse já saiu
let timerMostrar = null;
let timerEsconder = null;

function preencherTooltip(palavra, idioma, resultado) {
  tooltip.replaceChildren();

  const cab = el("div", "tt-cab");
  cab.appendChild(el("b", "", palavra));
  cab.appendChild(linkWiktionary(palavra, idioma, "Wiktionary ↗"));
  cab.lastChild.className = "tt-link";
  tooltip.appendChild(cab);

  if (!resultado) {
    tooltip.appendChild(el("div", "tt-info", "looking up…"));
  } else if (resultado.status === "nao-achou") {
    tooltip.appendChild(el("div", "tt-info", "No entry found for this word."));
  } else if (resultado.status === "erro") {
    tooltip.appendChild(el("div", "tt-info", "Could not load the definition (offline?). Use the Wiktionary link."));
  } else {
    // até 3 classes gramaticais, até 3 definições cada
    resultado.entradas.slice(0, 3).forEach((entrada) => {
      tooltip.appendChild(el("div", "tt-classe", entrada.partOfSpeech));
      const ol = el("ol");
      entrada.definitions
        .map((d) => textoDaDefinicao(d.definition))
        .filter(Boolean)
        .slice(0, 3)
        .forEach((t) => ol.appendChild(el("li", "", t)));
      tooltip.appendChild(ol);
    });
  }
}

function posicionar(span) {
  const r = span.getBoundingClientRect();
  const largura = Math.min(340, window.innerWidth - 20);
  tooltip.style.maxWidth = largura + "px";
  const x = Math.min(r.left, window.innerWidth - largura - 10);
  tooltip.style.left = Math.max(10, x) + "px";
  const altura = tooltip.offsetHeight;
  const cabeEmbaixo = r.bottom + altura + 12 < window.innerHeight;
  tooltip.style.top = (cabeEmbaixo ? r.bottom + 6 : Math.max(10, r.top - altura - 6)) + "px";
}

async function mostrarTooltip(span) {
  spanAtual = span;
  const meuPedido = ++pedidoAtual;
  const palavra = span.textContent.trim();
  const idioma = span.dataset.idioma || "pt";

  preencherTooltip(palavra, idioma, null);
  tooltip.classList.remove("escondida");
  posicionar(span);

  const resultado = await buscarDefinicao(palavra, idioma);
  if (meuPedido !== pedidoAtual) return;       // o usuário já foi para outra palavra
  preencherTooltip(palavra, idioma, resultado);
  posicionar(span);
}

function esconderTooltip() {
  clearTimeout(timerMostrar);
  clearTimeout(timerEsconder);
  pedidoAtual++;                                // cancela buscas em andamento
  spanAtual = null;
  tooltip.classList.add("escondida");
}

// ---------- Eventos ----------
// Um só "ouvinte" para a página inteira (delegação de eventos):
// funciona até para palavras criadas depois, quando a aula muda.
document.addEventListener("mouseover", (e) => {
  if (e.target.closest("#tooltip")) { clearTimeout(timerEsconder); return; }   // mouse entrou na caixinha: mantém aberta
  const span = e.target.closest(".pal");
  if (!span) return;
  clearTimeout(timerEsconder);
  if (span === spanAtual && !tooltip.classList.contains("escondida")) return;
  clearTimeout(timerMostrar);
  timerMostrar = setTimeout(() => mostrarTooltip(span), 200);   // espera um pouco para não buscar à toa
});

document.addEventListener("mouseout", (e) => {
  if (!e.target.closest(".pal") && !e.target.closest("#tooltip")) return;
  clearTimeout(timerMostrar);
  timerEsconder = setTimeout(esconderTooltip, 250);             // dá tempo de levar o mouse até o link
});

// No celular não existe "hover": toque na palavra
document.addEventListener("click", (e) => {
  if (e.target.closest("#tooltip")) return;
  const span = e.target.closest(".pal");
  if (span) mostrarTooltip(span);
  else esconderTooltip();
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape") esconderTooltip(); });
window.addEventListener("scroll", esconderTooltip, { passive: true });
