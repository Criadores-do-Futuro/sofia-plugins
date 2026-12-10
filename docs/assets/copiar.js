// Copia um texto para a área de transferência. Chama pronto() só quando deu certo.
function copiarTexto(texto, pronto) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(texto).then(pronto, function () {});
    return;
  }
  var area = document.createElement("textarea");
  area.value = texto;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  try { if (document.execCommand("copy")) pronto(); } catch (e) {}
  document.body.removeChild(area);
}

// Botão "Copiar" ao lado de cada comando. O texto do botão confirma a cópia por 2 segundos.
document.querySelectorAll(".copiar").forEach(function (botao) {
  var original = botao.textContent;
  botao.addEventListener("click", function () {
    copiarTexto(botao.parentElement.querySelector("code").textContent, function () {
      botao.textContent = botao.dataset.copiado || "OK";
      setTimeout(function () { botao.textContent = original; }, 2000);
    });
  });
});

// Botão de instalar que copia o endereço no mesmo clique (data-copiar). A cópia sai dentro do clique, que é
// quando o navegador deixa escrever na área de transferência, e o link segue para o app sem esperar.
// data-aviso aponta para o <p role="status"> que confirma a cópia; data-guia diz qual guia animado
// (claude ou chatgpt) recomeça do passo 1.
document.querySelectorAll("[data-copiar]").forEach(function (link) {
  link.addEventListener("click", function () {
    copiarTexto(link.dataset.copiar, function () {
      var aviso = document.getElementById(link.dataset.aviso);
      if (aviso) aviso.textContent = aviso.dataset.texto;
    });
    document.dispatchEvent(new CustomEvent("sofia:copiado", { detail: { guia: link.dataset.guia } }));
  });
});
