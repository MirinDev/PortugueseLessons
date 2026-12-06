// ============================================================
// UTIL — funções pequenas que o resto do código reaproveita.
// Normalmente você não precisa mexer aqui.
// ============================================================

// Atalho para document.getElementById
const $ = (id) => document.getElementById(id);

// Cria um elemento com TEXTO simples (seguro):  el("div", "classe", "texto")
function el(tag, classe = "", texto = "") {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
}

// Igual, mas aceita HTML:  elHTML("div", "classe", "<b>texto</b>")
// Use só com textos que VOCÊ escreveu (os arquivos de aula).
function elHTML(tag, classe = "", html = "") {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (html) e.innerHTML = html;
  return e;
}

// Troca <, >, &, aspas por versões seguras para colocar dentro de HTML
function escapar(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// O que conta como "palavra": letras (com acento), podendo ter - ou ' no meio
const RE_PALAVRA = /[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu;

// Embrulha cada palavra do texto num <span class="pal"> (é isso que mostra a definição).
// leve = true → sem sublinhado até passar o mouse (bom para transcrições longas).
function marcarPalavras(texto, idioma, leve = false) {
  let html = "";
  let ultimo = 0;
  for (const m of texto.matchAll(RE_PALAVRA)) {
    html += escapar(texto.slice(ultimo, m.index));
    html += `<span class="pal${leve ? " leve" : ""}" lang="${idioma}" data-idioma="${idioma}">${escapar(m[0])}</span>`;
    ultimo = m.index + m[0].length;
  }
  return html + escapar(texto.slice(ultimo));
}

// Mini-marcação usada nos textos das aulas:
//   {{palavra}}  → palavra com definição ao passar o mouse
//   **texto**    → negrito
// O resto do texto pode ter HTML normal (<p>, <b>, <ul>...).
function formatar(texto, idioma) {
  return String(texto)
    .replace(/\{\{(.+?)\}\}/g, (_, trecho) => marcarPalavras(trecho, idioma))
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}

// Embaralha uma lista (devolve uma cópia; a original não muda)
function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Igual, mas tenta garantir que a ordem final seja diferente da original
function embaralharDiferente(lista) {
  let r = embaralhar(lista);
  for (let t = 0; t < 10 && lista.length > 1 && r.every((x, i) => x === lista[i]); t++) r = embaralhar(lista);
  return r;
}

// Igual a marcarPalavras, mas o que estiver entre *asteriscos* sai em destaque (amarelo).
// Usado nos exemplos de conjugação:  "Eu *falo* inglês."
function marcarComDestaque(texto, idioma, leve = false) {
  return String(texto)
    .split(/\*(.+?)\*/)
    .map((parte, n) => n % 2
      ? `<b class="destaque">${marcarPalavras(parte, idioma, leve)}</b>`
      : marcarPalavras(parte, idioma, leve))
    .join("");
}
