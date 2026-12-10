// O cérebro da Sofia, desenhado em SVG dentro de cada <figure class="cerebro">.
// Lado esquerdo: o que a equipe dos Criadores do Futuro ensinou (já aceso, piscando devagar).
// Lado direito: o que ela aprende com o uso. A cada pedido (uma faísca que chega de fora), um ponto novo
// acende e se liga aos outros. Quando acende tudo, descansa e recomeça.
// Com "reduzir movimento" ligado no sistema, mostra o desenho pronto, sem animar.
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var reduzido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(nome, attrs, pai) {
    var e = document.createElementNS(NS, nome);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (pai) pai.appendChild(e);
    return e;
  }

  // Sorteio com semente fixa: o desenho é sempre o mesmo.
  function sorteio(semente) {
    return function () {
      semente = (semente * 16807) % 2147483647;
      return (semente - 1) / 2147483646;
    };
  }

  // Os gomos de cada metade do cérebro (círculos que se sobrepõem), na metade esquerda; a direita é o espelho.
  var GOMOS = [
    [250, 112, 70], [178, 128, 66], [128, 188, 62], [150, 262, 64], [222, 290, 60],
    [272, 232, 58], [214, 196, 70], [282, 160, 52],
  ];
  var MEIO = 320;

  function dentro(x, y, folga) {
    for (var i = 0; i < GOMOS.length; i++) {
      var g = GOMOS[i], dx = x - g[0], dy = y - g[1];
      if (Math.sqrt(dx * dx + dy * dy) < g[2] - folga) return true;
    }
    return false;
  }

  function pontos(lado, rnd) {
    var lista = [];
    for (var y = 70; y <= 340; y += 34) {
      for (var x = 70; x <= 312; x += 36) {
        var px = x + (rnd() - 0.5) * 22, py = y + (rnd() - 0.5) * 22;
        if (px > MEIO - 16 || !dentro(px, py, 14)) continue;
        lista.push({ x: lado < 0 ? px : 2 * MEIO - px, y: py });
      }
    }
    return lista;
  }

  function ligacoes(lista) {
    var feitas = {}, saida = [];
    lista.forEach(function (p, i) {
      var perto = lista
        .map(function (q, j) { return { j: j, d: Math.hypot(p.x - q.x, p.y - q.y) }; })
        .filter(function (o) { return o.j !== i; })
        .sort(function (a, b) { return a.d - b.d; })
        .slice(0, 2);
      perto.forEach(function (o) {
        var chave = Math.min(i, o.j) + "-" + Math.max(i, o.j);
        if (!feitas[chave]) { feitas[chave] = 1; saida.push([i, o.j]); }
      });
    });
    return saida;
  }

  function desenhar(fig) {
    var svg = el("svg", { viewBox: "40 28 560 344", class: "cerebro-tela", role: "img", "aria-label": fig.dataset.descricao || "" });
    var defs = el("defs", {}, svg);
    var brilho = el("radialGradient", { id: "cerebro-brilho" }, defs);
    el("stop", { offset: "0", "stop-color": "#f6eedc", "stop-opacity": "0.9" }, brilho);
    el("stop", { offset: "1", "stop-color": "#f6eedc", "stop-opacity": "0" }, brilho);

    // As duas metades.
    [-1, 1].forEach(function (lado) {
      var g = el("g", { class: "cerebro-metade " + (lado < 0 ? "c-esq" : "c-dir") }, svg);
      GOMOS.forEach(function (c) {
        el("circle", { cx: lado < 0 ? c[0] : 2 * MEIO - c[0], cy: c[1], r: c[2] }, g);
      });
    });
    // Dobras, para parecer cérebro e não nuvem, e o sulco do meio, que separa as duas metades.
    var dobras = el("g", { class: "cerebro-dobras" }, svg);
    el("path", { d: "M" + MEIO + " 66 C" + (MEIO - 6) + " 150 " + (MEIO + 6) + " 250 " + MEIO + " 336", class: "c-sulco" }, dobras);
    [
      "M120 170 q40 -30 80 0 t80 0", "M110 240 q36 24 72 0 t72 0", "M170 100 q30 22 70 6",
      "M190 320 q30 -20 64 -4", "M240 200 q20 -30 50 -20",
    ].forEach(function (d) {
      el("path", { d: d }, dobras);
      el("path", { d: d, transform: "translate(640 0) scale(-1 1)" }, dobras);
    });

    var esq = pontos(-1, sorteio(7));
    var dir = pontos(1, sorteio(11));
    var linhas = el("g", { class: "cerebro-linhas" }, svg);
    var nos = el("g", { class: "cerebro-nos" }, svg);

    function rede(lista, classe) {
      var ls = ligacoes(lista).map(function (par) {
        var a = lista[par[0]], b = lista[par[1]];
        return { par: par, e: el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: classe }, linhas) };
      });
      var ns = lista.map(function (p, i) {
        var g = el("g", { class: classe, style: "--atraso:" + ((i * 0.37) % 3).toFixed(2) + "s" }, nos);
        el("circle", { cx: p.x, cy: p.y, r: 16, class: "c-halo", fill: "url(#cerebro-brilho)" }, g);
        el("circle", { cx: p.x, cy: p.y, r: 5.5, class: "c-no" }, g);
        return g;
      });
      return { ls: ls, ns: ns };
    }

    rede(esq, "c-sabe");
    var aprende = rede(dir, "c-aprende");
    var faisca = el("circle", { r: 5, class: "c-faisca" }, svg);

    fig.insertBefore(svg, fig.firstChild);

    // A ordem em que o lado direito acende: de perto do meio para fora, como quem ganha experiência.
    var ordem = dir
      .map(function (p, i) { return { i: i, d: Math.abs(p.x - MEIO) + p.y * 0.2 }; })
      .sort(function (a, b) { return a.d - b.d; })
      .map(function (o) { return o.i; });

    function acender(i) {
      aprende.ns[i].classList.add("aceso");
      aprende.ls.forEach(function (l) {
        if (aprende.ns[l.par[0]].classList.contains("aceso") && aprende.ns[l.par[1]].classList.contains("aceso")) {
          l.e.classList.add("aceso");
        }
      });
    }

    if (reduzido) {
      ordem.slice(0, Math.ceil(ordem.length * 0.6)).forEach(acender);
      return;
    }

    var passo = 0, visivel = true, timer = null;
    function proximo() {
      if (!visivel) { timer = setTimeout(proximo, 800); return; }
      if (passo >= ordem.length) {
        timer = setTimeout(function () {
          aprende.ns.forEach(function (n) { n.classList.remove("aceso"); });
          aprende.ls.forEach(function (l) { l.e.classList.remove("aceso"); });
          passo = 0;
          proximo();
        }, 2600);
        return;
      }
      var i = ordem[passo++], alvo = dir[i];
      // A faísca vem de fora, pela direita: é um pedido que a pessoa faz.
      var y0 = 60 + (passo * 53) % 280;
      faisca.setAttribute("cx", 650);
      faisca.setAttribute("cy", y0);
      faisca.classList.remove("voando");
      void faisca.getBoundingClientRect();
      faisca.style.setProperty("--dx", alvo.x - 650 + "px");
      faisca.style.setProperty("--dy", alvo.y - y0 + "px");
      faisca.classList.add("voando");
      timer = setTimeout(function () {
        acender(i);
        timer = setTimeout(proximo, 380);
      }, 620);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; }).observe(fig);
    }
    proximo();
  }

  document.querySelectorAll("figure.cerebro").forEach(desenhar);
})();
