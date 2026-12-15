// Passo 1: a pessoa toca no app que usa (Claude ou ChatGPT) e só o caminho desse app aparece no passo 2.
// Sem JavaScript, os dois caminhos ficam à mostra. A escolha fica guardada para a próxima visita.
(function () {
  var main = document.querySelector("main.facil");
  if (!main) return;
  var botoes = main.querySelectorAll(".f-app[data-app]");
  var trilhos = main.querySelectorAll("[data-mostrar]");
  var vazio = main.querySelector("[data-so-sem-app]");
  main.classList.add("com-js");

  function escolher(app, rolar) {
    botoes.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.app === app ? "true" : "false"); });
    trilhos.forEach(function (t) { t.hidden = t.dataset.mostrar !== app; });
    if (vazio) vazio.hidden = !!app;
    try { if (app) localStorage.setItem("sofia-app", app); } catch (e) {}
    if (rolar) {
      var alvo = document.getElementById("passo-2");
      if (alvo) alvo.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  }

  botoes.forEach(function (b) {
    b.addEventListener("click", function () { escolher(b.dataset.app, true); });
  });

  var guardado = null;
  try { guardado = localStorage.getItem("sofia-app"); } catch (e) {}
  escolher(guardado === "claude" || guardado === "chatgpt" ? guardado : null, false);
})();
