// ============================================================
//  CN EMPREENDIMENTOS - sistema.js (versão final definitiva)
// ============================================================

(function () {
  "use strict";

  // ==========================================================
  // 1. DADOS DOS SERVIÇOS
  // ==========================================================
  var DADOS_SERVICOS = {
    construcao: {
      titulo: "Construção / Casa Pré-Moldada",
      subtitulo: "Estruturas pré-moldadas, montagem ágil e precisão técnica",
      fotos: [
        { src: "fotos/fotosconstrucao-1.jpg", legenda: "Obra 1" },
        { src: "fotos/fotosconstrucao-2.jpg", legenda: "Obra 2" },
        { src: "fotos/fotosconstrucao-3.jpg", legenda: "Obra 3" },
        { src: "fotos/fotosconstrucao-4.jpg", legenda: "Obra 4" },
        { src: "fotos/fotosconstrucao-5.jpg", legenda: "Obra 5" },
        { src: "fotos/fotosconstrucao-6.jpg", legenda: "Obra 6" },
        { src: "fotos/fotosconstrucao-7.jpg", legenda: "Obra 7" },
        { src: "fotos/fotosconstrucao-8.jpg", legenda: "Obra 8" }
      ]
    },
    pergolados: {
      titulo: "Pergolados",
      subtitulo: "Madeira nobre ou alumínio/ACM para áreas externas",
      fotos: [
        { src: "fotos/fotospergolados-1.jpg", legenda: "Pergolado 1" },
        { src: "fotos/fotospergolados-2.jpg", legenda: "Pergolado 2" },
        { src: "fotos/fotospergolados-3.jpg", legenda: "Pergolado 3" },
        { src: "fotos/fotospergolados-4.jpg", legenda: "Pergolado 4" },
        { src: "fotos/fotospergolados-5.jpg", legenda: "Pergolado 5" },
        { src: "fotos/fotospergolados-6.jpg", legenda: "Pergolado 6" },
        { src: "fotos/fotospergolados-7.jpg", legenda: "Pergolado 7" },
        { src: "fotos/fotospergolados-8.jpg", legenda: "Pergolado 8" }
      ]
    },
    decks: {
      titulo: "Decks",
      subtitulo: "Superfície confortável, segura e de excelente custo-benefício",
      fotos: [
        { src: "fotos/fotosdecks-1.jpg", legenda: "Deck 1" },
        { src: "fotos/fotosdecks-2.jpg", legenda: "Deck 2" },
        { src: "fotos/fotosdecks-3.jpg", legenda: "Deck 3" },
        { src: "fotos/fotosdecks-4.jpg", legenda: "Deck 4" },
        { src: "fotos/fotosdecks-5.jpg", legenda: "Deck 5" },
        { src: "fotos/fotosdecks-6.jpg", legenda: "Deck 6" },
        { src: "fotos/fotosdecks-7.jpg", legenda: "Deck 7" },
        { src: "fotos/fotosdecks-8.jpg", legenda: "Deck 8" }
      ]
    },
    escadas: {
      titulo: "Escadas",
      subtitulo: "Madeira nobre, estrutura reforçada e acabamento sob medida",
      fotos: [
        { src: "fotos/fotosescadas-1.jpg", legenda: "Escada 1" },
        { src: "fotos/fotosescadas-2.jpg", legenda: "Escada 2" },
        { src: "fotos/fotosescadas-3.jpg", legenda: "Escada 3" },
        { src: "fotos/fotosescadas-4.jpg", legenda: "Escada 4" },
        { src: "fotos/fotosescadas-5.jpg", legenda: "Escada 5" },
        { src: "fotos/fotosescadas-6.jpg", legenda: "Escada 6" },
        { src: "fotos/fotosescadas-7.jpg", legenda: "Escada 7" },
        { src: "fotos/fotosescadas-8.jpg", legenda: "Escada 8" }
      ]
    },
    reformas: {
      titulo: "Reformas e Carpintaria",
      subtitulo: "Reformas completas com carpintaria nobre",
      fotos: [
        { src: "fotos/fotosreforma-1.jpg", legenda: "Reforma 1" },
        { src: "fotos/fotosreforma-2.jpg", legenda: "Reforma 2" },
        { src: "fotos/fotosreforma-3.jpg", legenda: "Reforma 3" },
        { src: "fotos/fotosreforma-4.jpg", legenda: "Reforma 4" },
        { src: "fotos/fotosreforma-5.jpg", legenda: "Reforma 5" },
        { src: "fotos/fotosreforma-6.jpg", legenda: "Reforma 6" },
        { src: "fotos/fotosreforma-7.jpg", legenda: "Reforma 7" },
        { src: "fotos/fotosreforma-8.jpg", legenda: "Reforma 8" }
      ]
    },
    piscinas: {
      titulo: "Piscinas e Áreas de Lazer",
      subtitulo: "Construção, acabamento e integração com decks",
      fotos: [
        { src: "fotos/fotospiscinas-1.jpg", legenda: "Piscina 1" },
        { src: "fotos/fotospiscinas-2.jpg", legenda: "Piscina 2" },
        { src: "fotos/fotospiscinas-3.jpg", legenda: "Piscina 3" },
        { src: "fotos/fotospiscinas-4.jpg", legenda: "Piscina 4" },
        { src: "fotos/fotospiscinas-5.jpg", legenda: "Piscina 5" },
        { src: "fotos/fotospiscinas-6.jpg", legenda: "Piscina 6" },
        { src: "fotos/fotospiscinas-7.jpg", legenda: "Piscina 7" },
        { src: "fotos/fotospiscinas-8.jpg", legenda: "Piscina 8" }
      ]
    },
    decoracao: {
      titulo: "Decoração e Acabamentos",
      subtitulo: "Painéis, brises e detalhes arquitetônicos sob medida",
      fotos: [
        { src: "fotos/fotosdecoracao-1.jpg", legenda: "Decoração 1" },
        { src: "fotos/fotosdecoracao-2.jpg", legenda: "Decoração 2" },
        { src: "fotos/fotosdecoracao-3.jpg", legenda: "Decoração 3" },
        { src: "fotos/fotosdecoracao-4.jpg", legenda: "Decoração 4" },
        { src: "fotos/fotosdecoracao-5.jpg", legenda: "Decoração 5" },
        { src: "fotos/fotosdecoracao-6.jpg", legenda: "Decoração 6" },
        { src: "fotos/fotosdecoracao-7.jpg", legenda: "Decoração 7" },
        { src: "fotos/fotosdecoracao-8.jpg", legenda: "Decoração 8" }
      ]
    },
    rebaixamento: {
      titulo: "Rebaixamento e Forros",
      subtitulo: "Forros em madeira, gesso e iluminação embutida",
      fotos: [
        { src: "fotos/fotosrebaixamento-1.jpg", legenda: "Forro 1" },
        { src: "fotos/fotosrebaixamento-2.jpg", legenda: "Forro 2" },
        { src: "fotos/fotosrebaixamento-3.jpg", legenda: "Forro 3" },
        { src: "fotos/fotosrebaixamento-4.jpg", legenda: "Forro 4" },
        { src: "fotos/fotosrebaixamento-5.jpg", legenda: "Forro 5" },
        { src: "fotos/fotosrebaixamento-6.jpg", legenda: "Forro 6" },
        { src: "fotos/fotosrebaixamento-7.jpg", legenda: "Forro 7" },
        { src: "fotos/fotosrebaixamento-8.jpg", legenda: "Forro 8" }
      ]
    },
    manutencao: {
      titulo: "Manutenção Predial e Residencial",
      subtitulo: "Revisão de telhados, calhas e conservação preventiva",
      fotos: [
        { src: "fotos/fotosmanutencao-1.jpg", legenda: "Manutenção 1" },
        { src: "fotos/fotosmanutencao-2.jpg", legenda: "Manutenção 2" },
        { src: "fotos/fotosmanutencao-3.jpg", legenda: "Manutenção 3" },
        { src: "fotos/fotosmanutencao-4.jpg", legenda: "Manutenção 4" },
        { src: "fotos/fotosmanutencao-5.jpg", legenda: "Manutenção 5" },
        { src: "fotos/fotosmanutencao-6.jpg", legenda: "Manutenção 6" },
        { src: "fotos/fotosmanutencao-7.jpg", legenda: "Manutenção 7" },
        { src: "fotos/fotosmanutencao-8.jpg", legenda: "Manutenção 8" }
      ]
    },
    administracao: {
      titulo: "Administração de Obras",
      subtitulo: "Gestão completa, orçamento e acompanhamento técnico",
      fotos: [
        { src: "fotos/fotosadministracao-1.jpg", legenda: "Administração 1" },
        { src: "fotos/fotosadministracao-2.jpg", legenda: "Administração 2" },
        { src: "fotos/fotosadministracao-3.jpg", legenda: "Administração 3" },
        { src: "fotos/fotosadministracao-4.jpg", legenda: "Administração 4" },
        { src: "fotos/fotosadministracao-5.jpg", legenda: "Administração 5" },
        { src: "fotos/fotosadministracao-6.jpg", legenda: "Administração 6" },
        { src: "fotos/fotosadministracao-7.jpg", legenda: "Administração 7" },
        { src: "fotos/fotosadministracao-8.jpg", legenda: "Administração 8" }
      ]
    },
    premoldado: {
      titulo: "Casas Pré-Moldadas",
      subtitulo: "Agilidade construtiva e precisão estrutural",
      fotos: [
        { src: "fotos/fotospremoldado-1.jpg", legenda: "Pré-moldada 1" },
        { src: "fotos/fotospremoldado-2.jpg", legenda: "Pré-moldada 2" },
        { src: "fotos/fotospremoldado-3.jpg", legenda: "Pré-moldada 3" },
        { src: "fotos/fotospremoldado-4.jpg", legenda: "Pré-moldada 4" },
        { src: "fotos/fotospremoldado-5.jpg", legenda: "Pré-moldada 5" },
        { src: "fotos/fotospremoldado-6.jpg", legenda: "Pré-moldada 6" },
        { src: "fotos/fotospremoldado-7.jpg", legenda: "Pré-moldada 7" },
        { src: "fotos/fotospremoldado-8.jpg", legenda: "Pré-moldada 8" }
      ]
    }
  };

  // ==========================================================
  // 2. UTILITÁRIOS
  // ==========================================================
  function el(id) {
    return document.getElementById(id);
  }

  // ==========================================================
  // 3. LIGHTBOX
  // ==========================================================
  var lightboxModal = el("lightbox-modal");
  var lightboxImg = el("lightbox-img");
  var lightboxTitulo = el("lightbox-titulo");
  var lightboxDescricao = el("lightbox-descricao");

  function abrirLightbox(src, titulo, descricao) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = titulo || "";
    if (lightboxTitulo) lightboxTitulo.textContent = titulo || "";
    if (lightboxDescricao) lightboxDescricao.textContent = descricao || "";
    lightboxModal.setAttribute("aria-hidden", "false");
    lightboxModal.classList.add("ativo");
    lightboxModal.style.display = "flex";
  }

  function fecharLightbox() {
    if (!lightboxModal) return;
    lightboxModal.setAttribute("aria-hidden", "true");
    lightboxModal.classList.remove("ativo");
    lightboxModal.style.display = "none";
  }

  if (lightboxModal) {
    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) fecharLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") fecharLightbox();
  });

  // ==========================================================
  // 4. VITRINE "NOSSOS SERVIÇOS EM DESTAQUE"
  // ==========================================================
  function renderizarSegundoCabecalho() {
    var container = el("segundo-cabecalho-vitrine");
    if (!container) return;

    var secao = document.createElement("section");
    secao.className = "segundo-cabecalho";
    secao.setAttribute("aria-label", "Galeria dinâmica de serviços");

    var topo = document.createElement("div");
    topo.className = "vitrine-topo";
    topo.innerHTML =
      '<span class="vitrine-titulo">NOSSOS SERVIÇOS EM DESTAQUE</span>' +
      '<div class="vitrine-controles">' +
      '  <button type="button" class="btn-carrossel" id="vitrine-anterior" aria-label="Anterior">‹</button>' +
      '  <button type="button" class="btn-carrossel" id="vitrine-proximo" aria-label="Próximo">›</button>' +
      "</div>";

    var trilho = document.createElement("div");
    trilho.className = "vitrine-trilho";
    trilho.id = "vitrine-cards-container";

    secao.appendChild(topo);
    secao.appendChild(trilho);
    container.appendChild(secao);

    var chaves = Object.keys(DADOS_SERVICOS);
    var indiceInicial = 0;

    function desenharCards() {
      trilho.innerHTML = "";
      for (let i = 0; i < chaves.length; i++) {
        const idx = (indiceInicial + i) % chaves.length;
        const chave = chaves[idx];
        const item = DADOS_SERVICOS[chave];
        if (!item) continue;
        const primeiraFoto = item.fotos && item.fotos[0] ? item.fotos[0].src : "logo.jpg";

        const card = document.createElement("div");
        card.className = "vitrine-card";
        card.innerHTML =
          '<img src="' + primeiraFoto + '" alt="' + item.titulo + '" />' +
          '<div class="vitrine-card-titulo">' + item.titulo + "</div>";

        card.addEventListener("click", (function (foto, titulo, sub) {
          return function () {
            abrirLightbox(foto, titulo, sub);
          };
        })(primeiraFoto, item.titulo, item.subtitulo));

        trilho.appendChild(card);
      }
    }

    desenharCards();

    var btnPrev = el("vitrine-anterior");
    var btnNext = el("vitrine-proximo");
    if (btnPrev) {
      btnPrev.addEventListener("click", function () {
        indiceInicial = (indiceInicial - 1 + chaves.length) % chaves.length;
        desenharCards();
      });
    }
    if (btnNext) {
      btnNext.addEventListener("click", function () {
        indiceInicial = (indiceInicial + 1) % chaves.length;
        desenharCards();
      });
    }
  }

  // ==========================================================
  // 5. MENU LATERAL "NOSSOS SERVIÇOS"
  // ==========================================================
  function renderizarMenuLateral() {
    var container = el("menu-servicos-lateral");
    if (!container) return;

    var chaves = Object.keys(DADOS_SERVICOS);
    chaves.forEach(function (chave) {
      var item = DADOS_SERVICOS[chave];
      if (!item) return;

      var link = document.createElement("a");
      link.className = "item-menu-lateral";
      link.href = "servico.html?servico=" + encodeURIComponent(chave);
      link.innerHTML =
        '<strong class="item-menu-titulo">' + item.titulo + "</strong>" +
        '<span class="item-menu-sub">' + item.subtitulo + "</span>";

      container.appendChild(link);
    });
  }

  // ==========================================================
  // 6. CARROSSEL "OBRAS EM ANDAMENTO" (fotos + vídeos thumbnail)
  // ==========================================================
  function renderizarObrasEmAndamento() {
    var carrossel = el("carrossel-obras");
    if (!carrossel || carrossel.dataset.montado === "1") return;
    carrossel.dataset.montado = "1";

    var videos = [
      { id: "QVcy0Q1rDJk", titulo: "Obra em andamento 1" },
      { id: "1-16inc9qBE", titulo: "Obra em andamento 2" }
    ];

    var fotos = [
      { src: "fotos/obra-nova-1.jpg", titulo: "Obra em andamento 1" },
      { src: "fotos/obra-nova-4.jpg", titulo: "Obra em andamento 2" },
      { src: "fotos/obra-nova-6.jpg", titulo: "Estrutura de madeira" },
      { src: "fotos/obra-nova-7.jpg", titulo: "Obra estrutural" },
      { src: "fotos/obra-nova-10.jpg", titulo: "Obra em execução" },
      { src: "fotos/obra-nova-11.jpg", titulo: "Parede e alvenaria" },
      { src: "fotos/obra-nova-17.jpg", titulo: "Obra em andamento 3" },
      { src: "fotos/obra-nova-18.jpg", titulo: "Obra em andamento 4" },
      { src: "fotos/pergolado-2026-1.jpg", titulo: "Pergolado 2026" },
      { src: "fotos/pergolado-2026-3.jpg", titulo: "Pergolado em execução" },
      { src: "fotos/pergolado-2026-5.jpg", titulo: "Pergolado sob medida" },
      { src: "fotos/pergolado-2026-7.jpg", titulo: "Estrutura do pergolado" }
    ];

    // Vídeos: thumbnail + link
    videos.forEach(function (video) {
      var div = document.createElement("div");
      div.className = "obra-card-video";
      div.innerHTML =
        '<a href="https://www.youtube.com/shorts/' + video.id + '" target="_blank" rel="noopener" style="display:block; text-decoration:none;">' +
        '  <img src="https://img.youtube.com/vi/' + video.id + '/hqdefault.jpg" alt="' + video.titulo + '" style="width:100%; height:180px; object-fit:cover; display:block;" />' +
        "</a>" +
        "<span>" + video.titulo + "</span>";
      carrossel.appendChild(div);
    });

    // Fotos (com clique para abrir o lightbox)
    fotos.forEach(function (foto) {
      const div = document.createElement("div");
      div.className = "obra-card";
      div.innerHTML =
        '<img src="' + foto.src + '" alt="' + foto.titulo + '" />' +
        "<span>" + foto.titulo + "</span>";

      div.addEventListener("click", function () {
        abrirLightbox(foto.src, foto.titulo, "Obra em andamento");
      });

      carrossel.appendChild(div);
    });

    // Setas: pulam de card em card
    var btnPrev = el("btn-obra-prev");
    var btnNext = el("btn-obra-next");

    function pularCard(direcao) {
      var card = carrossel.querySelector(".obra-card, .obra-card-video");
      if (!card) return;
      var passo = card.offsetWidth + 16;
      carrossel.scrollBy({ left: direcao * passo, behavior: "smooth" });
    }

    if (btnPrev) btnPrev.addEventListener("click", function () { pularCard(-1); });
    if (btnNext) btnNext.addEventListener("click", function () { pularCard(1); });
  }

  // ==========================================================
  // 7. PÁGINA DE SERVIÇO INDIVIDUAL (servico.html?servico=xxx)
  // ==========================================================
  function renderizarPaginaServico() {
    var container = el("servico-individual");
    if (!container) return;

    var params = new URLSearchParams(window.location.search);
    var chave = params.get("servico") || "construcao";
    var item = DADOS_SERVICOS[chave] || DADOS_SERVICOS["construcao"];
    if (!item) return;

    var html = "";
    html += '<h1 class="servico-titulo">' + item.titulo + "</h1>";
    html += '<p class="servico-subtitulo">' + item.subtitulo + "</p>";
    html += '<hr class="divisor-amarelo" />';
    html += '<div class="servico-galeria">';

    item.fotos.forEach(function (foto) {
      html +=
        '<div class="servico-foto-card">' +
        '<img src="' + foto.src + '" alt="' + foto.legenda + '" />' +
        "<span>" + foto.legenda + "</span>" +
        "</div>";
    });

    html += "</div>";
    html +=
      '<div class="servico-cta">' +
      '<a class="banner-cta" href="orcamento.html">Simular Orçamento</a>' +
      "</div>";

    container.innerHTML = html;

    container.querySelectorAll(".servico-foto-card img").forEach(function (img) {
      img.addEventListener("click", function () {
        abrirLightbox(img.src, img.alt, item.subtitulo);
      });
    });
  }

  // ==========================================================
  // 8. BOTÃO FLUTUANTE WHATSAPP
  // ==========================================================
  function configurarWhatsappFlutuante() {
    var btn = el("btn-whatsapp-flutuante");
    if (!btn) return;
    btn.addEventListener("click", function () {
      window.open("https://wa.me/55219983729981", "_blank");
    });
  }

  // ==========================================================
  // 9. INICIALIZAÇÃO
  // ==========================================================
  function init() {
    renderizarSegundoCabecalho();
    renderizarMenuLateral();
    renderizarObrasEmAndamento();
    renderizarPaginaServico();
    configurarWhatsappFlutuante();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();