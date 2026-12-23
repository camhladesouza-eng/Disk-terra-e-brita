// Disk Terra e Brita — interações do site
(function () {
  "use strict";
  var WHATSAPP = "5538991894888"; // (38) 99189-4888 — número da bio do Instagram

  function abrirWhatsApp(mensagem) {
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem), "_blank");
  }

  // Botões de serviço: mensagem pronta no WhatsApp
  document.querySelectorAll(".servico-cta").forEach(function (botao) {
    botao.addEventListener("click", function () {
      abrirWhatsApp("Olá! Vim pelo site e quero um orçamento de " + botao.dataset.servico + ".");
    });
  });

  // Filtro de serviços
  var filtros = document.querySelectorAll(".filtro[data-filtro]");
  filtros.forEach(function (filtro) {
    filtro.addEventListener("click", function () {
      filtros.forEach(function (f) { f.classList.remove("ativo"); });
      filtro.classList.add("ativo");
      var alvo = filtro.dataset.filtro;
      document.querySelectorAll(".servico").forEach(function (card) {
        var mostrar = alvo === "todos" || card.dataset.categoria === alvo;
        card.classList.toggle("oculto", !mostrar);
        if (mostrar) { card.classList.add("visivel"); }
      });
    });
  });

  // Filtro da galeria
  var filtrosGaleria = document.querySelectorAll(".filtro-galeria");
  filtrosGaleria.forEach(function (filtro) {
    filtro.addEventListener("click", function () {
      filtrosGaleria.forEach(function (f) { f.classList.remove("ativo"); });
      filtro.classList.add("ativo");
      var alvo = filtro.dataset.galeria;
      document.querySelectorAll(".foto").forEach(function (foto) {
        var mostrar = alvo === "todos" || foto.dataset.tipo === alvo;
        foto.classList.toggle("oculto", !mostrar);
        if (mostrar) { foto.classList.add("visivel"); }
      });
    });
  });

  // Lightbox da galeria
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxLegenda = document.getElementById("lightbox-legenda");
  document.querySelectorAll(".foto img").forEach(function (img) {
    img.addEventListener("click", function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      var legenda = img.closest(".foto").querySelector("figcaption");
      lightboxLegenda.textContent = legenda ? legenda.textContent : "";
      lightbox.hidden = false;
    });
  });
  function fecharLightbox() { lightbox.hidden = true; lightboxImg.src = ""; }
  document.getElementById("lightbox-fechar").addEventListener("click", fecharLightbox);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) fecharLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharLightbox(); });

  // Carrossel de avaliações (anda sozinho + botões + pontinhos)
  var trilho = document.querySelector(".carrossel-trilho");
  var avaliacoes = document.querySelectorAll(".avaliacao");
  var pontosBox = document.getElementById("avaliacao-pontos");
  var atual = 0, timer = null;
  avaliacoes.forEach(function (_, i) {
    var ponto = document.createElement("span");
    if (i === 0) ponto.classList.add("ativo");
    ponto.addEventListener("click", function () { irPara(i); reiniciar(); });
    pontosBox.appendChild(ponto);
  });
  function irPara(i) {
    atual = (i + avaliacoes.length) % avaliacoes.length;
    trilho.style.transform = "translateX(-" + atual * 100 + "%)";
    pontosBox.querySelectorAll("span").forEach(function (p, j) {
      p.classList.toggle("ativo", j === atual);
    });
  }
  function reiniciar() {
    clearInterval(timer);
    timer = setInterval(function () { irPara(atual + 1); }, 5000);
  }
  document.getElementById("avaliacao-anterior").addEventListener("click", function () { irPara(atual - 1); reiniciar(); });
  document.getElementById("avaliacao-proxima").addEventListener("click", function () { irPara(atual + 1); reiniciar(); });
  reiniciar();

  // Formulário de orçamento -> WhatsApp
  document.getElementById("form-orcamento").addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = document.getElementById("campo-nome").value.trim();
    var servico = document.getElementById("campo-servico").value;
    var bairro = document.getElementById("campo-bairro").value.trim();
    var detalhes = document.getElementById("campo-detalhes").value.trim();
    var linhas = ["Olá! Vim pelo site e quero um orçamento."];
    if (nome) linhas.push("Nome: " + nome);
    linhas.push("Serviço: " + servico);
    linhas.push("Bairro/local da obra: " + bairro);
    if (detalhes) linhas.push("Detalhes: " + detalhes);
    abrirWhatsApp(linhas.join("\n"));
  });

  // Contadores animados
  function animarContador(el) {
    var alvo = parseInt(el.dataset.contador, 10);
    var prefixo = el.dataset.prefixo || "";
    var inicio = null;
    function passo(t) {
      if (!inicio) inicio = t;
      var progresso = Math.min((t - inicio) / 1400, 1);
      var valor = Math.round(alvo * progresso);
      el.textContent = prefixo + valor.toLocaleString("pt-BR");
      if (progresso < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  // Entrada das seções ao rolar
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        var contador = entrada.target.querySelector("[data-contador]");
        if (contador && !contador.dataset.feito) {
          contador.dataset.feito = "1";
          animarContador(contador);
        }
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el) { observador.observe(el); });
})();
