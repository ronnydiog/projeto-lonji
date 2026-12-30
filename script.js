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

const ORDEM = ["respiratorio","cardiovascular","digestorio","nervoso","esqueletico","urinario","linfatico","endocrino","reprodutor","tegumentar","sentidos"];

function telaInicial() {
  return `
  <div class="heroi">
    <div>
      <p class="selo">👋 Acessibilidade em Libras</p>
      <h1>Glossário Interativo do Corpo Humano em Libras</h1>
      <p>Uma plataforma educacional acessível para o aprendizado de anatomia e biologia, desenvolvida para promover a inclusão científica da comunidade surda.</p>
      <div class="barra">
        <button class="botao principal" data-ir="sistemas">Começar pelos Sistemas →</button>
        <button class="botao" data-ir="apresentacao">Assista à Apresentação</button>
      </div>
    </div>
    <div class="cartao" id="apresentacao" tabindex="-1">${video(QUEM_SOMOS, "Quem somos: vídeo de apresentação")}</div>
  </div>
  <section id="sistemas" tabindex="-1">
    <h2>Escolha um sistema do corpo humano</h2>
    <ul class="cards">${ORDEM.map(id => SISTEMAS.find(s => s.id === id)).map(s => `
      <li><a class="card" style="--cor:${s.cor}" href="#/sistema/${s.id}">
        <span aria-hidden="true">${s.icone}</span>
        <div><strong>${s.nome}</strong><small>Explorar órgãos →</small></div></a></li>`).join("")}
    </ul>
  </section>`;
}

const trilha = itens => `<nav class="trilha" aria-label="Você está em"><a href="#/">Início</a> › <a href="#/sistemas">Sistemas</a> › ${itens}</nav>`;

const cabecalho = (icone, titulo, sub) =>
  `<div class="cab"><span aria-hidden="true">${icone}</span><div><h1>${titulo}</h1><small>${sub}</small></div></div>`;

function telaSistema(s) {
  const pontos = s.orgaos.map((o, i) => !o.hotspot ? "" :
    `<a class="ponto" style="top:${o.hotspot.top}%;left:${o.hotspot.left}%"
      href="#/orgao/${s.id}/${o.id}" aria-label="${o.nome}">${i + 1}<span aria-hidden="true">${o.nome}</span></a>`).join("");
  return `
  ${trilha(s.nome)}
  <div class="tres">
    <div class="a-cab">
      ${cabecalho(s.icone, s.nome, `${s.orgaos.length} itens interativos • Apresentação em Libras`)}
      <a class="botao" href="#/sistemas">← Voltar para Sistemas</a>
      <p>${TEXTOS[s.id]?.texto || "Assista ao vídeo em Libras e clique nos órgãos ou pontos interativos."}</p>
    </div>
    <div class="a-lista">
      <h2>Órgãos do Sistema</h2>
      <ol class="lista">${s.orgaos.map((o, i) =>
        `<li><a href="#/orgao/${s.id}/${o.id}"><b>${i + 1}</b>${o.nome}</a></li>`).join("")}</ol>
    </div>
    <section class="a-video">
      <h2>Apresentação em Libras</h2>
      ${s.intro.length ? video(s.intro[0], "Apresentação: " + s.nome)
        : `<p class="sem-video">A apresentação em Libras deste sistema ainda não está disponível.</p>`}
    </section>
    <section class="a-figura">
      <h2>Anatomia do Sistema</h2>
      <div class="cartao">
        <p class="selo">📍 Pontos interativos (clique para explorar)</p>
        ${figura(s.imagem, "Ilustração anatômica: " + s.nome, s.icone, pontos)}
      </div>
      <output class="saida" style="display:${editor ? "block" : "none"}" aria-live="polite">Clique na imagem para copiar as coordenadas.</output>
      <button class="botao discreto" id="modo-editor" aria-pressed="${editor}" title="Atalho: Shift+E">Modo Posicionar Pontos</button>
    </section>
  </div>`;
}

function telaOrgao(s, i) {
  const o = s.orgaos[i];
  const info = DESCRICOES[o.id];
  const vizinho = (item, texto) => item
    ? `<a class="vizinho" href="#/orgao/${s.id}/${item.id}"><b>${texto}</b><small>${item.nome}</small></a>` : "";
  return `
  ${trilha(`<a href="#/sistema/${s.id}">${s.nome}</a> › ${o.nome}`)}
  <div class="tres">
    <div class="a-cab">
      ${cabecalho(s.icone, o.nome, `${s.nome} • Vídeo em Libras`)}
      <a class="botao" href="#/sistema/${s.id}">← Voltar para ${s.nome}</a>
      <p>${info?.texto || "Espaço para o texto explicativo."}</p>
      ${info?.referencia ? `<p><small>Referência: ${info.referencia}</small></p>` : ""}
    </div>
    <nav class="a-lista" aria-label="Outros órgãos do sistema">
      ${vizinho(s.orgaos[i - 1], "← Órgão Anterior")}
      ${vizinho(s.orgaos[i + 1], "Próximo Órgão →")}
    </nav>
    <section class="a-video">
      <h2>Sinal em Libras: ${o.nome}</h2>
      ${video(o.videos[0], o.nome + ": explicação em Libras")}
    </section>
    <section class="a-figura">
      <h2>Ilustração Anatômica</h2>
      <div class="cartao">${figura(o.imagem, "Imagem: " + o.nome, s.icone, "", "quadrada")}</div>
    </section>
  </div>`;
}

const EQUIPE = [["Aguida Layse", "Aguida.jpg", "http://lattes.cnpq.br/1019835199440406"], ["Bruna Campos", "Bruna_Campos.jpg", "http://lattes.cnpq.br/1326027713029199"], ["Bruna Yuri", "Bruna_Yuri.jpg", "http://lattes.cnpq.br/6466251166071227"], ["Evellyn Lapa", "Evelin.jpg", "http://lattes.cnpq.br/8023950012937993"], ["Ines Santos", "Ines.jpg", "http://lattes.cnpq.br/7279933907794147"], ["Ivanildo Junior", "Ivanildo.jpg", "http://lattes.cnpq.br/9225718476084171"], ["Nathalia Roberta", "Roberta.jpg", "http://lattes.cnpq.br/7013410484855387"], ["Ronny Diogenes", "Ronny.jpg", "http://lattes.cnpq.br/3040702749407728"], ["Manuela Siqueira", "Manuela_de_siqueira_freire.jpg", "http://lattes.cnpq.br/9162462115526868"], ["Mercia Alcântara", "mercia.jpg", "http://lattes.cnpq.br/2636155481388130"], ["Otávio Washington", "otavio.jpg", "http://lattes.cnpq.br/0454917383846385"], ["Pedro Danilo", "Pedro.jpg", "http://lattes.cnpq.br/4750860047696712"], ["Verônica Almeida", "Veronica.jpg", "http://lattes.cnpq.br/8881462591260431"]];
const PROJETO = [
 "Devido à falta de termos técnicos da anatomia e fisiologia humana em Libras, o NAPNE do IFPE Pesqueira verificou a necessidade de proporcionar a inclusão comunicacional aos surdos e profissionais da área de biologia e saúde. Isto acontece, pois na maioria das aulas o estudante com surdez não dispõe de um vocabulário técnico específico para alguns termos, como por exemplo: esqueleto axial, meninges, timo, aorta e outros.",
 "Vendo essa realidade, o Instituto Federal de Educação, Ciência e Tecnologia de Pernambuco, se propôs a planejar e executar o Projeto Lonjí. Este teve por objetivo: Proporcionar acessibilidade comunicacional aos estudantes surdos, do ensino médio, da área de saúde e profissionais dessas áreas, através da criação e disponibilização de um glossário virtual de anatomia e fisiologia humana em Libras.",
 "Para isso, catalogamos os sinais de vários órgãos do corpo humano dos seus principais sistemas, e, criamos sinais para os termos que não tinham um equivalente em Libras. Um estudante surdo do IFPE foi responsável por essa parte de criação. Além disso, acrescentamos informações sobre a função desses órgãos.",
 "Todo esse projeto foi financiado pelo CNPq.",
 "O nome do Lonjí foi escolhido refletindo o contexto em que o trabalho está inserido. A cidade de Pesqueira, local de execução dos trabalhos, tem uma reserva indígena com um valor histórico-social imensurável e foi pensando em trazer um pouco do contexto da comunidade local que escolhemos um nome indígena. A palavra Lonjí, além de ser indígena, foi escolhido, porque significa “visão”, o que remete à língua de sinais, que é visual-espacial.",
 "Este glossário, está auxiliando alunos do ensino médio e superior, intérpretes de libras e professores que necessitam se comunicar em Libras de uma maneira mais específica com estudantes surdos.",
 "Para a execução do projeto, uma equipe de 11 pessoas se empenharam para planejar e produzir o glossário, dentre esses participaram estudantes do bacharelado em enfermagem do campus Pesqueira do IFPE, um aluno surdo, um intérprete de Libras e uma pedagoga."
];

const PAGINAS = {
  "quem-somos": ["Quem Somos", () => comTexto([QUEM_SOMOS], "quem-somos", "Projeto Lonjí", "Nossa equipe", "Versão") +
    `<p>Conheça cada um de nós pelo currículo Lattes.</p><ul class="equipe">${EQUIPE.map(([n, f, l]) =>
      `<li><img src="assets/equipe/${f}" alt="Foto de ${n}" loading="lazy"><b>${n}</b>
       <a href="${l}" target="_blank" rel="noopener" aria-label="Currículo Lattes de ${n}">Currículo Lattes</a></li>`).join("")}</ul>`],
  "projeto": ["O Projeto", () => `<div class="projeto"><img src="assets/marca/logo_vertical.png" alt="Projeto Lonjí">
    <div>${video("kYGFBJE0wbU", "O Projeto: apresentação em Libras")}${PROJETO.map(p => `<p>${p}</p>`).join("")}</div></div>`],
  "contato": ["Contato", () => `<p>O Projeto Lonjí foi desenvolvido no IFPE, Campus Pesqueira.</p>
    <p><a class="botao" href="https://www.ifpe.edu.br/campus/pesqueira" target="_blank" rel="noopener">Site do IFPE Pesqueira</a></p>`]
};

const busca = document.getElementById("busca");
const achados = document.getElementById("achados");
const INDICE = SISTEMAS.flatMap(s => [
  { nome: s.nome, de: "Sistema", url: `#/sistema/${s.id}` },
  ...s.orgaos.map(o => ({ nome: o.nome, de: s.nome, url: `#/orgao/${s.id}/${o.id}` }))
]);
// Busca sem diferenciar acentos ou maiúsculas
busca.addEventListener("input", () => {
  const q = slug(busca.value);
  const r = q ? INDICE.filter(x => slug(x.nome).includes(q)).slice(0, 8) : [];
  achados.innerHTML = r.map(x => `<a href="${x.url}">${x.nome}<small>${x.de}</small></a>`).join("")
    || (q ? "<p>Nada encontrado.</p>" : "");
});
busca.addEventListener("keydown", e => {
  if (e.key === "Enter") achados.querySelector("a")?.click();
  if (e.key === "Escape") { busca.value = ""; achados.innerHTML = ""; }
});

function ir(id) {
  const el = document.getElementById(id);
  el?.scrollIntoView();
  el?.focus({ preventScroll: true });
}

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
  if (tela === "sistemas") ir("sistemas");
  busca.value = ""; achados.innerHTML = "";
}

function alternarEditor() {
  if (!location.hash.startsWith("#/sistema/")) return;
  editor = !editor;
  renderizar();
}

app.addEventListener("click", e => {
  const alvo = e.target.closest("button");

  if (alvo?.id === "modo-editor") return alternarEditor();

  if (alvo?.dataset.ir) return ir(alvo.dataset.ir);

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
  if (e.target !== busca && e.shiftKey && e.key.toLowerCase() === "e") alternarEditor();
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
