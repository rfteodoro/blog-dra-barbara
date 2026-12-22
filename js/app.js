/* ==========================================================================
   Lógica do site: lista de artigos, filtros, busca, página de artigo.
   Depende de js/artigos.js (const ARTIGOS).
   ========================================================================== */

const norm = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const fmtData = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

const thumbClass = (categoria) => {
  const soma = [...categoria].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return "c" + ((soma % 4) + 1);
};

const getArtigo = (id) => ARTIGOS.find((a) => a.id === id);

const cardHTML = (a) => `
  <article class="card">
    <div class="card-thumb ${a.imagem ? "" : thumbClass(a.categoria)}" aria-hidden="true">
      ${a.imagem ? `<img src="${a.imagem}" alt="" loading="lazy">` : a.categoria.charAt(0)}
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="tag">${a.categoria}</span>
        <span>${fmtData(a.data)}</span>
        <span>· ${a.tempo}</span>
      </div>
      <h3><a href="artigo.html?id=${encodeURIComponent(a.id)}">${a.titulo}</a></h3>
      <p>${a.resumo}</p>
      <a class="card-link" href="artigo.html?id=${encodeURIComponent(a.id)}">Ler artigo</a>
    </div>
  </article>
`;

/* ---------- Página inicial ---------- */
function iniciarHome() {
  const lista = document.getElementById("lista-artigos");
  const chips = document.getElementById("chips");
  const busca = document.getElementById("busca");
  const vazio = document.getElementById("vazio");
  if (!lista) return;

  const ordenados = [...ARTIGOS].sort((a, b) => b.data.localeCompare(a.data));
  const categorias = ["Todos", ...new Set(ordenados.map((a) => a.categoria))];
  let filtro = "Todos";

  const renderChips = () => {
    chips.innerHTML = categorias
      .map(
        (c) =>
          `<button class="chip ${c === filtro ? "is-active" : ""}" type="button" data-filtro="${c}">${c}</button>`
      )
      .join("");
  };

  const render = () => {
    const termo = norm(busca.value.trim());
    const itens = ordenados.filter((a) => {
      const okCategoria = filtro === "Todos" || a.categoria === filtro;
      const okBusca =
        !termo ||
        norm(a.titulo + " " + a.resumo + " " + a.categoria).includes(termo);
      return okCategoria && okBusca;
    });
    lista.innerHTML = itens.map(cardHTML).join("");
    vazio.hidden = itens.length > 0;
  };

  chips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filtro = btn.dataset.filtro;
    renderChips();
    render();
  });

  busca.addEventListener("input", render);
  renderChips();
  render();
}

/* ---------- Página de artigo ---------- */
function iniciarArtigo() {
  const alvo = document.getElementById("artigo");
  if (!alvo) return;

  const parametros = new URLSearchParams(location.search);
  const artigo = getArtigo(parametros.get("id"));
  const relacionados = document.getElementById("relacionados");

  if (!artigo) {
    alvo.innerHTML = `
      <h1>Artigo não encontrado</h1>
      <p>Ele pode ter sido renomeado. Veja os artigos disponíveis na página inicial.</p>
      <a class="btn" href="index.html#artigos">Ver artigos</a>
    `;
    document.title = "Artigo não encontrado — Dra. Bárbara";
    if (relacionados) relacionados.innerHTML = "";
    return;
  }

  document.title = artigo.titulo + " — Dra. Bárbara";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", artigo.resumo);

  alvo.innerHTML = `
    <header class="article-header">
      <div class="article-meta">
        <span class="tag">${artigo.categoria}</span>
        <span>${fmtData(artigo.data)}</span>
        <span>· ${artigo.tempo}</span>
      </div>
      <h1>${artigo.titulo}</h1>
      <p class="lead">${artigo.resumo}</p>
    </header>
    <div class="article-body">${artigo.conteudo}</div>
    <footer class="article-foot">
      Conteúdo educativo escrito pela Dra. Bárbara. Dúvidas sobre o seu caso? Agende uma consulta.
    </footer>
  `;

  if (relacionados) {
    const outros = ARTIGOS.filter((a) => a.id !== artigo.id)
      .sort((a, b) => b.data.localeCompare(a.data))
      .slice(0, 4);
    relacionados.innerHTML =
      "<h2>Leia também</h2>" +
      outros
        .map(
          (a) => `
        <a class="related-item" href="artigo.html?id=${encodeURIComponent(a.id)}">
          <span class="tag">${a.categoria}</span>
          <strong>${a.titulo}</strong>
        </a>`
        )
        .join("");
  }
}

/* ---------- Newsletter (mailto, sem servidor) ---------- */
function iniciarNewsletter() {
  const form = document.getElementById("newsletter");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const assunto = encodeURIComponent("Quero receber novidades do blog");
    const corpo = encodeURIComponent("Meu e-mail: " + email);
    // Troque pelo e-mail real no arquivo index.html / js/app.js quando tiver um.
    location.href = "mailto:contato@drabarbara.exemplo?subject=" + assunto + "&body=" + corpo;
    const ok = document.getElementById("newsletter-ok");
    if (ok) ok.hidden = false;
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const pagina = document.body.dataset.page;
  if (pagina === "home") iniciarHome();
  if (pagina === "artigo") iniciarArtigo();
  iniciarNewsletter();
});
