/* SPA com rotas por hash (funciona no GitHub Pages):
   #/  ·  #/sistema/<id>  ·  #/orgao/<sistema>/<orgao>
   Ao trocar de tela o conteúdo é apagado, o que encerra o vídeo do YouTube. */

const app = document.getElementById("app");
let editor = false;
let primeiraCarga = true;

// O vídeo toca sempre dentro da página. O YouTube exige endereço http(s), não file://
const video = (id, titulo) => `<div class="player">
  <iframe class="video" src="https://www.youtube.com/embed/${id}?rel=0&playsinline=1" title="${titulo}"
    allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen
    referrerpolicy="strict-origin-when-cross-origin"></iframe>
  ${location.protocol === "file:" ? `<p class="aviso" role="alert">Para o vídeo tocar aqui, feche esta página e abra o site pelo arquivo <b>iniciar.bat</b>.</p>` : ""}
</div>`;

// Imagem com placeholder: a imagem só aparece se o arquivo existir
const figura = (src, alt, icone, extra = "", classe = "") =>
  `<div class="figura ${classe}">
    <div class="vazio"><b aria-hidden="true">${icone}</b>Imagem em breve<br><small>${src}</small></div>
    <img src="${src}" alt="${alt}" onload="this.parentElement.classList.add('ok')" onerror="this.remove()">
    ${extra}
  </div>`;

// Botões para alternar entre várias partes ou versões de vídeo
const opcoes = (ids, rotulo) => ids.length < 2 ? "" :
  `<div class="barra">${ids.map((id, i) =>
    `<button class="botao" data-video="${id}" aria-pressed="${i === 0}">${rotulo} ${i + 1}</button>`).join("")}</div>`;

// Vídeo com o texto explicativo ao lado (empilha no celular)
function comTexto(ids, chave, faixa, titulo, rotulo) {
  const info = TEXTOS[chave] || {};
  return `<div class="palco">
    <div>${video(ids[0], titulo)}${opcoes(ids, rotulo)}</div>
    <aside class="lateral">
      <p class="faixa">${faixa}</p>
      <h2>${titulo}</h2>
      <p>${info.texto || "Espaço para o texto explicativo."}</p>
      ${info.referencia ? `<p>Referência: ${info.referencia}</p>` : ""}
    </aside>
  </div>`;
}

function telaInicial() {
  return `
  <h1>Seja bem-vindo!</h1>
  <p style="margin:1rem 0">Escolha um sistema do corpo humano no menu <b>sistemas</b>, no alto da página.</p>
  ${comTexto([QUEM_SOMOS], "quem-somos", "Projeto Lonjí", "Quem somos", "Versão")}`;
}

function telaSistema(s) {
  const pontos = s.orgaos.map((o, i) => !o.hotspot ? "" :
    `<a class="ponto" style="top:${o.hotspot.top}%;left:${o.hotspot.left}%"
      href="#/orgao/${s.id}/${o.id}" aria-label="${o.nome}">${i + 1}<span aria-hidden="true">${o.nome}</span></a>`).join("");
  return `
  <h1>${s.icone} ${s.nome}</h1>
  <div class="barra">
    ${s.intro.length
      ? `<button class="botao" id="ver-intro" aria-expanded="false">▶ Ver apresentação do sistema</button>`
      : `<p>A apresentação em Libras deste sistema ainda não está disponível.</p>`}
    <button class="botao" id="modo-editor" aria-pressed="${editor}" title="Atalho: Shift+E">📍 Modo Posicionar Pontos</button>
  </div>
  <div id="intro" hidden></div>
  <output class="saida" style="display:${editor ? "block" : "none"}" aria-live="polite">Clique na imagem para copiar as coordenadas.</output>
  <div class="duas">
    ${figura(s.imagem, "Ilustração anatômica: " + s.nome, s.icone, pontos)}
    <section aria-label="Órgãos e conceitos">
      <ol class="lista">${s.orgaos.map((o, i) =>
        `<li><a href="#/orgao/${s.id}/${o.id}"><b>${i + 1}</b>${o.nome}</a></li>`).join("")}</ol>
    </section>
  </div>`;
}

function telaOrgao(s, i) {
  const o = s.orgaos[i];
  const vizinho = (item, texto) => item
    ? `<a class="botao" href="#/orgao/${s.id}/${item.id}">${texto}<br><small>${item.nome}</small></a>`
    : `<span class="botao" aria-disabled="true">${texto}</span>`;
  const info = DESCRICOES[o.id];
  return `
  <div class="palco">
    <div>${video(o.videos[0], o.nome + ": explicação em Libras")}${opcoes(o.videos, "Versão")}</div>
    <div class="painel">
      <a class="seta" href="#/sistema/${s.id}" aria-label="Voltar para o ${s.nome}">⬅ Voltar</a>
      ${figura(o.imagem, "Imagem: " + o.nome, s.icone, "", "quadrada")}
    </div>
  </div>
  <div class="texto">
    <div><p class="faixa">Em ${s.nome}</p><h1>${o.nome}</h1></div>
    <div><p>${info ? info.texto : "Descrição em breve."}</p>
      ${info ? `<p>Referência: ${info.referencia}</p>` : ""}</div>
  </div>
  <nav class="anterior-proximo" aria-label="Outros órgãos do sistema">
    ${vizinho(s.orgaos[i - 1], "⬅ Órgão Anterior")}
    ${vizinho(s.orgaos[i + 1], "Próximo Órgão ➡")}
  </nav>`;
}

const PAGINAS = {
  "quem-somos": ["Quem somos", () => comTexto([QUEM_SOMOS], "quem-somos", "Projeto Lonjí", "Quem somos", "Versão")],
  "projeto": ["O projeto", () => `<p>Glossário em Libras sobre os sistemas do corpo humano. (Edite este texto em script.js.)</p>`],
  "contato": ["Contato", () => `<p>Informe aqui o e-mail da equipe. (Edite este texto em script.js.)</p>`]
};

function renderizar() {
  const [, tela, idSistema, idOrgao] = location.hash.split("/");
  const s = SISTEMAS.find(x => x.id === idSistema);
  const i = s ? s.orgaos.findIndex(x => x.id === idOrgao) : -1;

  let html = telaInicial(), titulo = "Início", cor = "#14213d";
  if (s && tela === "sistema") { html = telaSistema(s); titulo = s.nome; cor = s.cor; }
  if (s && tela === "orgao" && i >= 0) { html = telaOrgao(s, i); titulo = s.orgaos[i].nome; cor = s.cor; }

  const pagina = PAGINAS[tela];
  if (pagina) { titulo = pagina[0]; html = `<h1>${titulo}</h1><br>${pagina[1]()}`; }
  document.getElementById("menu").open = false;

  document.body.style.setProperty("--cor", cor);
  document.body.classList.toggle("editando", editor);
  document.title = `${titulo} | Projeto Lonjí`;
  app.innerHTML = html;
  window.scrollTo(0, 0);

  // Leva o foco ao título para quem navega por teclado ou leitor de tela
  if (!primeiraCarga) {
    const h1 = app.querySelector("h1");
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
  }
  primeiraCarga = false;
}

function alternarEditor() {
  if (!location.hash.startsWith("#/sistema/")) return;
  editor = !editor;
  renderizar();
}

app.addEventListener("click", e => {
  const alvo = e.target.closest("button");

  if (alvo?.id === "modo-editor") return alternarEditor();

  if (alvo?.id === "ver-intro") {
    const s = SISTEMAS.find(x => x.id === location.hash.split("/")[2]);
    const caixa = document.getElementById("intro");
    const abrir = caixa.hidden;
    caixa.hidden = !abrir;
    // Fechar apaga o iframe e para o vídeo
    caixa.innerHTML = abrir
      ? comTexto(s.intro, s.id, "Apresentação", s.nome, "Parte") : "";
    alvo.setAttribute("aria-expanded", abrir);
    alvo.textContent = abrir ? "✖ Fechar apresentação" : "▶ Ver apresentação do sistema";
    return;
  }

  if (alvo?.dataset.video) {
    const grupo = alvo.parentElement;
    grupo.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === alvo));
    const titulo = app.querySelector("h1").textContent;
    grupo.previousElementSibling.outerHTML = video(alvo.dataset.video, titulo);
    return;
  }

  // Modo Editor: calcula a posição do clique em % da imagem
  const area = editor && e.target.closest(".figura");
  if (area) {
    e.preventDefault();
    const r = area.getBoundingClientRect();
    const top = ((e.clientY - r.top) / r.height * 100).toFixed(1);
    const left = ((e.clientX - r.left) / r.width * 100).toFixed(1);
    const saida = app.querySelector(".saida");
    const texto = `top: ${top}%, left: ${left}%  |  cole no data.js: ${top},${left}`;
    saida.textContent = texto;
    navigator.clipboard?.writeText(`${top},${left}`)
      .then(() => saida.textContent = texto + " (copiado)")
      .catch(() => {});
  }
});

document.addEventListener("keydown", e => {
  if (e.shiftKey && e.key.toLowerCase() === "e") alternarEditor();
});
document.getElementById("pular").addEventListener("click", () => app.focus());
window.addEventListener("hashchange", renderizar);
renderizar();

// Menu de sistemas: fecha ao clicar fora ou apertar Esc
const menu = document.getElementById("menu");
document.getElementById("menu-lista").innerHTML = [...SISTEMAS].sort((a, b) => a.nome.localeCompare(b.nome, "pt")).map(s =>
  `<a href="#/sistema/${s.id}" style="--cor:${s.cor}"><span aria-hidden="true">${s.icone}</span>${s.nome.replace("Sistema ", "")}</a>`).join("");
document.addEventListener("click", e => {
  if (!menu.contains(e.target) || e.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
});
