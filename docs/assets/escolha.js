// A página mostra só o caminho de quem está lendo: o app (Claude ou ChatGPT, escolhido no passo 1) e o aparelho
// (computador ou celular, descoberto sozinho e trocável num toque). Sem JavaScript, aparece o jeito do computador.
(function () {
  var main = document.querySelector("main.facil");
  if (!main) return;
  var botoes = main.querySelectorAll(".f-app[data-app]");
  var trilhos = main.querySelectorAll("[data-mostrar]");
  var vazio = main.querySelector("[data-so-sem-app]");
  main.classList.add("com-js");

  // Celular: iPhone, Android, iPad, ou tela de toque estreita.
  var ua = navigator.userAgent || "";
  var celular = /iPhone|iPod|Android|Mobile/i.test(ua) || (/iPad|Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ||
    (matchMedia("(pointer: coarse)").matches && innerWidth < 820);
  function aparelho(qual) { main.setAttribute("data-aparelho", qual); }
  aparelho(celular ? "celular" : "computador");
  main.querySelectorAll("[data-aparelho-escolher]").forEach(function (b) {
    b.addEventListener("click", function () { aparelho(b.dataset.aparelhoEscolher); });
  });

  function escolher(app, rolar) {
    botoes.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.app === app ? "true" : "false"); });
    trilhos.forEach(function (t) { t.hidden = t.dataset.mostrar !== app; });
    if (vazio) vazio.hidden = !!app;
    if (app) main.setAttribute("data-app", app); else main.removeAttribute("data-app");
    try { if (app) localStorage.setItem("sofia-app", app); } catch (e) {}
    if (rolar) {
      var alvo = document.getElementById("passo-2");
      if (alvo) alvo.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  }
  botoes.forEach(function (b) { b.addEventListener("click", function () { escolher(b.dataset.app, true); }); });
  main.querySelectorAll("[data-trocar]").forEach(function (b) {
    b.addEventListener("click", function () { escolher(b.dataset.trocar, true); });
  });
  var guardado = null;
  try { guardado = localStorage.getItem("sofia-app"); } catch (e) {}
  escolher(guardado === "claude" || guardado === "chatgpt" ? guardado : null, false);

  // Link de app (codex://): o navegador não avisa quando nada abre. Se a página continua na frente depois de
  // 2,5 segundos, mostramos o "Não abriu?" com o link para baixar o app.
  main.querySelectorAll("a[data-esquema]").forEach(function (a) {
    a.addEventListener("click", function () {
      // O app às vezes abre sem a mensagem (por exemplo, quando já estava aberto). Copiamos o pedido no mesmo
      // clique e mostramos como colar.
      if (a.dataset.pedido) {
        copiarTexto(a.dataset.pedido, function () {
          var colar = main.querySelector('[data-colar="' + a.dataset.esquema + '"]');
          if (colar) colar.hidden = false;
        });
      }
      var saiu = false;
      function marcar() { saiu = true; }
      window.addEventListener("blur", marcar, { once: true });
      document.addEventListener("visibilitychange", marcar, { once: true });
      setTimeout(function () {
        if (saiu || document.hidden) return;
        var aviso = main.querySelector('[data-nao-abriu="' + a.dataset.esquema + '"]');
        if (aviso) aviso.hidden = false;
      }, 2500);
    });
  });

  // "Mandar esta página para o computador": o menu de compartilhar do celular; sem ele, copia o link.
  main.querySelectorAll("[data-enviar]").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = b.dataset.enviar;
      if (navigator.share) { navigator.share({ title: document.title, url: url }).catch(function () {}); return; }
      copiarTexto(url, function () {
        var span = b.querySelector("span"); var antes = span.textContent;
        span.textContent = b.dataset.ok;
        setTimeout(function () { span.textContent = antes; }, 4000);
      });
    });
  });
})();

// Android: o link do ChatGPT ou do Claude abriria o aplicativo, onde não dá para adicionar a Sofia. O intent://
// manda abrir no Chrome; sem o Chrome, o próprio navegador abre o endereço normal (browser_fallback_url).
// No iPhone, o endereço já leva a exceção oficial (no_universal_links) e fica no navegador.
(function () {
  if (!/Android/i.test(navigator.userAgent || "")) return;
  document.querySelectorAll("a[data-navegador]").forEach(function (a) {
    var url = a.href.split("#")[0];
    var semEsquema = url.replace(/^https:\/\//, "");
    a.href = "intent://" + semEsquema + "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" +
      encodeURIComponent(url) + ";end";
    a.removeAttribute("target");
  });
})();
