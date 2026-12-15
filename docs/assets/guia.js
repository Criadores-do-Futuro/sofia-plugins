// Guias animados da instalação: uma telinha do app (Claude ou ChatGPT) com um cursor que clica onde o aluno
// vai clicar. Cada <figure class="guia" data-guia="claude|chatgpt"> vira uma animação, e os passos numerados
// (<ol data-guia-passos="claude|chatgpt">) acendem junto.
//
// Os textos vêm dos data-* de cada figure, no idioma da página.
// - Claude: o link já abre a janela do marketplace com o endereço preenchido; falta Sync, Sofia e Adicionar.
// - ChatGPT: os rótulos repetem os do app (pt-BR, es-419, en). Não há link que preencha o marketplace, e o
//   chatgpt.com não aceita marketplace de fora, por isso o guia mostra o caminho inteiro no app do computador.
(function () {
  if (!document.createElementNS) return;
  var NS = "http://www.w3.org/2000/svg";
  var reduzido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FATOR = reduzido ? 1.6 : 1; // sem movimento, cada quadro fica mais tempo na tela
  var ICONE = "../assets/icone.png";

  function el(nome, attrs, pai, conteudo) {
    var e = document.createElementNS(NS, nome);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (conteudo != null) e.textContent = conteudo;
    if (pai) pai.appendChild(e);
    return e;
  }

  // Tamanho da fonte vai no style, porque a regra .g-texto do CSS venceria o atributo font-size.
  function texto(pai, x, y, conteudo, tamanho, classe) {
    return el("text", { x: x, y: y, class: "g-texto " + (classe || ""), style: "font-size:" + tamanho + "px" }, pai, conteudo);
  }

  // Diminui a fonte até o texto caber na largura (os rótulos mudam de tamanho de um idioma para outro).
  function caber(t, max) {
    var tam = parseFloat(t.style.fontSize);
    while (t.getComputedTextLength() > max && tam > 6) {
      tam -= 0.5;
      t.style.fontSize = tam + "px";
    }
    return t;
  }

  // Botão em pílula, com a largura medida pelo texto. o.direita prende a borda direita.
  function pilula(pai, conteudo, o) {
    var g = el("g", { class: "g-pilula " + (o.classe || "") }, pai);
    var r = el("rect", { y: o.y, height: o.h, rx: o.h / 2 }, g);
    var t = texto(g, 0, o.y + o.h / 2 + o.fonte * 0.36, conteudo, o.fonte, "g-forte");
    var w = t.getComputedTextLength() + o.h;
    var x = o.direita - w;
    r.setAttribute("x", x);
    r.setAttribute("width", w);
    t.setAttribute("x", x + w / 2);
    t.setAttribute("text-anchor", "middle");
    return { g: g, x: x, w: w };
  }

  function cartao(pai, x, y, w) {
    el("rect", { x: x, y: y, width: w, height: 64, rx: 8, class: "g-cartao" }, pai);
    el("rect", { x: x + 8, y: y + 8, width: 22, height: 22, rx: 6, class: "g-icone" }, pai);
    el("rect", { x: x + 36, y: y + 12, width: w - 48, height: 6, rx: 3, class: "g-barra" }, pai);
    el("rect", { x: x + 36, y: y + 24, width: w - 64, height: 6, rx: 3, class: "g-barra" }, pai);
    el("rect", { x: x + 8, y: y + 44, width: w - 16, height: 6, rx: 3, class: "g-barra" }, pai);
  }

  // ---------- Partes comuns às duas telas (viewBox 320 × 210) ----------

  // Janela, barra de título e menu do lado com o item Plugins. A largura do menu acompanha o rótulo
  // ("Complementos" em es-419 é bem maior que "Plugins"), e a área principal se ajusta a ela.
  function janela(svg, chave, d) {
    el("rect", { x: 0.5, y: 0.5, width: 319, height: 209, rx: 12, class: "g-janela" }, svg);
    var recorte = el("clipPath", { id: "g-recorte-" + chave }, el("defs", {}, svg));
    el("rect", { x: 0.5, y: 0.5, width: 319, height: 209, rx: 12 }, recorte);
    var tela = el("g", { "clip-path": "url(#g-recorte-" + chave + ")" }, svg);

    el("line", { x1: 0, y1: 20.5, x2: 320, y2: 20.5, class: "g-linha" }, tela);
    [14, 26, 38].forEach(function (x) { el("circle", { cx: x, cy: 10.5, r: 3.5, class: "g-ponto" }, tela); });

    var lateral = el("rect", { x: 0, y: 21, height: 189, class: "g-lateral" }, tela);
    [[32, 44], [46, 34], [92, 40], [106, 30], [120, 36]].forEach(function (b) {
      el("rect", { x: 14, y: b[0], width: b[1], height: 7, rx: 3.5, class: "g-barra" }, tela);
    });
    var item = el("rect", { x: 6, y: 58, height: 22, rx: 6, class: "g-item" }, tela);
    var rotulo = texto(tela, 14, 73, d.plugins, 11, "g-forte");
    var L = Math.min(110, Math.max(78, Math.ceil(rotulo.getComputedTextLength()) + 28));
    caber(rotulo, L - 28);
    lateral.setAttribute("width", L);
    item.setAttribute("width", L - 12);

    var M = L + 12; // começo da área principal
    var W = 308 - M; // largura da área principal
    return { tela: tela, item: item, M: M, W: W, C: (W - 10) / 2 };
  }

  // Grade de cartões da página de Plugins. A primeira linha some quando o cartão da Sofia aparece.
  function grade(pai, j) {
    var linha1 = el("g", { class: "g-cena g-linha1" }, pai);
    cartao(linha1, j.M, 58, j.C);
    cartao(linha1, j.M + j.C + 10, 58, j.C);
    cartao(pai, j.M, 132, j.C);
    cartao(pai, j.M + j.C + 10, 132, j.C);
  }

  function cartaoSofia(pai, j) {
    var g = el("g", { class: "g-cena g-sofia" }, pai);
    var fundo = el("rect", { x: j.M, y: 58, width: j.W, height: 64, rx: 8, class: "g-cartao g-cartao-sofia" }, g);
    el("image", { href: ICONE, x: j.M + 10, y: 68, width: 28, height: 28 }, g);
    texto(g, j.M + 46, 80, "Sofia", 12.5, "g-forte");
    el("rect", { x: j.M + 46, y: 87, width: 40, height: 6, rx: 3, class: "g-barra" }, g);
    return { g: g, fundo: fundo };
  }

  function veuECaixa(pai, y, h) {
    el("rect", { x: 0, y: 21, width: 320, height: 189, class: "g-veu" }, pai);
    el("rect", { x: 30, y: y, width: 260, height: h, rx: 12, class: "g-caixa" }, pai);
  }

  // ---------- Claude: Sync → Sofia → Adicionar ----------
  function montarClaude(svg, d) {
    var j = janela(svg, "claude", d);
    var a = {};

    // a página de Plugins, ao fundo
    var pagina = el("g", {}, j.tela);
    caber(texto(pagina, j.M, 44, d.plugins, 14, "g-forte"), j.W - 10);
    grade(pagina, j);
    var sofia = cartaoSofia(pagina, j);
    texto(sofia.g, j.M + j.W - 18, 96, "›", 20, "g-apagado");
    a.sofia = sofia.fundo;

    // a janela do marketplace, que o link já abre com o endereço preenchido
    var dialogo = el("g", { class: "g-cena g-dialogo" }, j.tela);
    veuECaixa(dialogo, 48, 124);
    caber(texto(dialogo, 46, 74, d.titulo, 12.5, "g-forte"), 228);
    el("rect", { x: 46, y: 86, width: 228, height: 28, rx: 6, class: "g-entrada g-entrada-cheia" }, dialogo);
    caber(texto(dialogo, 54, 104, d.endereco, 10.5, "g-codigo"), 212);
    var sync = pilula(dialogo, d.sync, { direita: 274, y: 134, h: 26, fonte: 11 });
    a.sync = sync.g;
    el("text", { x: sync.x - 14, y: 151, class: "g-texto g-apagado", style: "font-size:11px", "text-anchor": "end" }, dialogo, d.cancelar);
    var girando = el("g", { class: "g-cena g-girando" }, dialogo);
    el("rect", { x: sync.x, y: 134, width: sync.w, height: 26, rx: 13, class: "g-pilula-fundo" }, girando);
    el("circle", { cx: sync.x + sync.w / 2, cy: 147, r: 6, class: "g-gira" }, girando);

    // o detalhe da Sofia, com o botão Adicionar
    var detalhe = el("g", { class: "g-cena g-detalhe" }, j.tela);
    veuECaixa(detalhe, 36, 148);
    el("image", { href: ICONE, x: 46, y: 52, width: 34, height: 34 }, detalhe);
    texto(detalhe, 90, 68, "Sofia", 14, "g-forte");
    el("rect", { x: 90, y: 76, width: 70, height: 6, rx: 3, class: "g-barra" }, detalhe);
    [[102, 228], [114, 200], [126, 160]].forEach(function (b) {
      el("rect", { x: 46, y: b[0], width: b[1], height: 6, rx: 3, class: "g-barra" }, detalhe);
    });
    var adicionar = el("g", { class: "g-cena g-adicionar" }, detalhe);
    a.adicionar = pilula(adicionar, d.adicionar, { direita: 274, y: 146, h: 26, fonte: 11 }).g;
    var feito = el("g", { class: "g-cena g-feito" }, detalhe);
    pilula(feito, "✓ " + d.feito, { direita: 274, y: 146, h: 26, fonte: 11, classe: "g-pilula-ok" });

    return function (g) {
      return [
        [0, function () {
          g.estado({ tela: "plugins", dialogo: 1, sync: 0, sofia: 0, detalhe: 0, feito: 0 });
          g.passo(1); g.anel(null); g.mover(240, 192, true);
        }],
        [500, function () { g.anel(a.sync); }],
        [300, function () { g.irPara(a.sync); }],
        [900, function () { g.clicar(); g.estado({ sync: 1 }); g.anel(null); }],
        [1000, function () { g.estado({ dialogo: 0, sync: 0, sofia: 1 }); }],
        [600, function () { g.passo(2); g.anel(a.sofia); g.irPara(a.sofia); }],
        [900, function () { g.clicar(); g.estado({ detalhe: 1 }); g.anel(null); }],
        [600, function () { g.passo(3); g.anel(a.adicionar); g.irPara(a.adicionar); }],
        [900, function () { g.clicar(); g.estado({ feito: 1 }); g.anel(null); }],
        [2800, null] // segura o final antes de recomeçar
      ];
    };
  }

  // ---------- ChatGPT: Plugins → Adicionar → Adicionar um marketplace → colar → Instalar ----------
  function montarChatgpt(svg, d) {
    var j = janela(svg, "chatgpt", d);
    var a = { plugins: j.item };

    // quadro 1: o chat, antes de clicar em Plugins
    var chat = el("g", { class: "g-cena g-chat" }, j.tela);
    [[78, 150], [94, 110], [110, 130]].forEach(function (b) {
      el("rect", { x: j.M + 20, y: b[0], width: Math.min(b[1], j.W - 40), height: 8, rx: 4, class: "g-barra" }, chat);
    });
    el("rect", { x: j.M + 10, y: 166, width: 296 - j.M - 10, height: 26, rx: 13, class: "g-campo" }, chat);
    el("circle", { cx: 282, cy: 179, r: 8, class: "g-ponto-escuro" }, chat);

    // quadro 2: a página de Plugins
    var plugins = el("g", { class: "g-cena g-plugins" }, j.tela);
    caber(texto(plugins, j.M, 44, d.plugins, 14, "g-forte"), j.W - 90);
    a.adicionar = pilula(plugins, d.adicionar, { direita: 308, y: 28, h: 22, fonte: 11 }).g;
    grade(plugins, j);
    var sofia = cartaoSofia(plugins, j);
    var instalar = el("g", { class: "g-cena g-instalar" }, sofia.g);
    a.instalar = pilula(instalar, d.instalar, { direita: 300, y: 96, h: 20, fonte: 10.5 }).g;
    var instalado = el("g", { class: "g-cena g-instalado" }, sofia.g);
    pilula(instalado, "✓ " + d.instalado, { direita: 300, y: 96, h: 20, fonte: 10.5, classe: "g-pilula-ok" });

    // o menu do botão Adicionar
    var menu = el("g", { class: "g-cena g-menu" }, j.tela);
    var caixaMenu = el("rect", { y: 54, height: 60, rx: 8, class: "g-caixa" }, menu);
    var itemMenu = el("rect", { y: 84, height: 24, rx: 6, class: "g-item-menu" }, menu);
    var t1 = texto(menu, 0, 75, d.criar, 11, "g-apagado");
    var t2 = texto(menu, 0, 100, d.item, 11, "g-forte");
    var wMenu = Math.max(t1.getComputedTextLength(), t2.getComputedTextLength()) + 28;
    var xMenu = 308 - wMenu;
    caixaMenu.setAttribute("x", xMenu);
    caixaMenu.setAttribute("width", wMenu);
    itemMenu.setAttribute("x", xMenu + 4);
    itemMenu.setAttribute("width", wMenu - 8);
    t1.setAttribute("x", xMenu + 14);
    t2.setAttribute("x", xMenu + 14);
    a.item = itemMenu;

    // quadro 3: a janela Adicionar marketplace
    var dialogo = el("g", { class: "g-cena g-dialogo" }, j.tela);
    veuECaixa(dialogo, 36, 148);
    caber(texto(dialogo, 46, 62, d.titulo, 12.5, "g-forte"), 228);
    texto(dialogo, 46, 88, d.origem, 10, "g-apagado");
    a.campo = el("rect", { x: 46, y: 94, width: 228, height: 28, rx: 6, class: "g-entrada" }, dialogo);
    var colado = el("g", { class: "g-cena g-colado" }, dialogo);
    caber(texto(colado, 54, 112, d.endereco, 10.5, "g-codigo"), 212);
    var chip = el("g", { class: "g-cena g-chip" }, dialogo);
    pilula(chip, d.colar, { direita: 274, y: 70, h: 18, fonte: 10, classe: "g-pilula-chip" });
    var enviar = pilula(dialogo, d.enviar, { direita: 274, y: 144, h: 26, fonte: 11 });
    a.enviar = enviar.g;
    el("text", { x: enviar.x - 14, y: 161, class: "g-texto g-apagado", style: "font-size:11px", "text-anchor": "end" }, dialogo, d.cancelar);

    return function (g) {
      return [
        [0, function () {
          g.estado({ tela: "chat", menu: 0, dialogo: 0, sofia: 0, instalado: 0, colado: 0, foco: 0, colar: 0 });
          g.passo(1); g.anel(null); g.mover(250, 186, true);
        }],
        [500, function () { g.anel(a.plugins); }],
        [300, function () { g.irPara(a.plugins); }],
        [900, function () { g.clicar(); g.estado({ tela: "plugins" }); g.anel(null); }],
        [700, function () { g.passo(2); g.anel(a.adicionar); g.irPara(a.adicionar); }],
        [900, function () { g.clicar(); g.estado({ menu: 1 }); g.anel(null); }],
        [500, function () { g.anel(a.item); g.irPara(a.item); }],
        [900, function () { g.clicar(); g.estado({ menu: 0, dialogo: 1 }); g.anel(null); }],
        [600, function () { g.passo(3); g.anel(a.campo); g.irPara(a.campo); }],
        [900, function () { g.clicar(); g.estado({ foco: 1 }); g.anel(null); }],
        [400, function () { g.estado({ colar: 1 }); }],
        [500, function () { g.estado({ colado: 1 }); }],
        [800, function () { g.estado({ colar: 0 }); g.anel(a.enviar); g.irPara(a.enviar); }],
        [900, function () { g.clicar(); g.estado({ dialogo: 0, foco: 0, sofia: 1 }); g.anel(null); }],
        [700, function () { g.passo(4); g.anel(a.instalar); g.irPara(a.instalar); }],
        [900, function () { g.clicar(); g.estado({ instalado: 1 }); g.anel(null); }],
        [2800, null] // segura o final antes de recomeçar
      ];
    };
  }

  // ---------- ChatGPT sem "Adicionar um marketplace": Plugins → + → servidor MCP personalizado ----------
  // Para quem não vê o marketplace no menu. O formulário pede Nome, URL e Autenticação (OAuth); depois
  // a Sofia aparece em Plugins com o botão Conectar.
  function montarMcp(svg, d) {
    var j = janela(svg, "mcp", d);
    var a = { plugins: j.item };

    var chat = el("g", { class: "g-cena g-chat" }, j.tela);
    [[78, 150], [94, 110], [110, 130]].forEach(function (b) {
      el("rect", { x: j.M + 20, y: b[0], width: Math.min(b[1], j.W - 40), height: 8, rx: 4, class: "g-barra" }, chat);
    });
    el("rect", { x: j.M + 10, y: 166, width: 296 - j.M - 10, height: 26, rx: 13, class: "g-campo" }, chat);
    el("circle", { cx: 282, cy: 179, r: 8, class: "g-ponto-escuro" }, chat);

    var plugins = el("g", { class: "g-cena g-plugins" }, j.tela);
    caber(texto(plugins, j.M, 44, d.plugins, 14, "g-forte"), j.W - 90);
    a.adicionar = pilula(plugins, "+ " + d.adicionar, { direita: 308, y: 28, h: 22, fonte: 11 }).g;
    grade(plugins, j);
    var sofia = cartaoSofia(plugins, j);
    var conectar = el("g", { class: "g-cena g-m-conectar" }, sofia.g);
    a.conectar = pilula(conectar, d.conectar, { direita: 300, y: 96, h: 20, fonte: 10.5 }).g;
    var conectado = el("g", { class: "g-cena g-m-conectado" }, sofia.g);
    pilula(conectado, "✓ " + d.conectado, { direita: 300, y: 96, h: 20, fonte: 10.5, classe: "g-pilula-ok" });

    // o menu do +: três opções, a do servidor MCP por último
    var menu = el("g", { class: "g-cena g-menu" }, j.tela);
    var caixaMenu = el("rect", { y: 54, height: 84, rx: 8, class: "g-caixa" }, menu);
    var itemMenu = el("rect", { y: 108, height: 24, rx: 6, class: "g-item-menu" }, menu);
    var ts = [texto(menu, 0, 75, d.criar, 10.5, "g-apagado"), texto(menu, 0, 98, d.pacote, 10.5, "g-apagado"),
              texto(menu, 0, 124, d.item, 10.5, "g-forte")];
    var wMenu = Math.min(250, Math.max.apply(null, ts.map(function (t) { return t.getComputedTextLength(); })) + 28);
    var xMenu = 308 - wMenu;
    caixaMenu.setAttribute("x", xMenu);
    caixaMenu.setAttribute("width", wMenu);
    itemMenu.setAttribute("x", xMenu + 4);
    itemMenu.setAttribute("width", wMenu - 8);
    ts.forEach(function (t) { t.setAttribute("x", xMenu + 14); caber(t, wMenu - 28); });
    a.item = itemMenu;

    // o formulário: Nome, URL, Autenticação
    var dialogo = el("g", { class: "g-cena g-dialogo" }, j.tela);
    veuECaixa(dialogo, 28, 176);
    caber(texto(dialogo, 46, 47, d.titulo, 12, "g-forte"), 228);
    function campo(rotulo, y, classe) {
      texto(dialogo, 46, y - 4, rotulo, 9.5, "g-apagado");
      return el("rect", { x: 46, y: y, width: 228, height: 22, rx: 6, class: "g-entrada " + classe }, dialogo);
    }
    a.nome = campo(d.nome, 68, "g-m-campo-nome");
    a.url = campo(d.url, 104, "g-m-campo-url");
    a.auth = campo(d.autenticacao, 140, "g-m-campo-auth");
    var nome = el("g", { class: "g-cena g-m-nome" }, dialogo);
    texto(nome, 54, 83, "Sofia", 10.5, "g-codigo");
    var url = el("g", { class: "g-cena g-m-url" }, dialogo);
    caber(texto(url, 54, 119, d.endereco.replace(/^https:\/\//, ""), 9.5, "g-codigo"), 212);
    var auth = el("g", { class: "g-cena g-m-auth-vazio" }, dialogo);
    el("path", { d: "M262 149 l4 4 l4 -4", class: "g-m-seta" }, auth);
    var oauth = el("g", { class: "g-cena g-m-oauth" }, dialogo);
    texto(oauth, 54, 155, "OAuth", 10.5, "g-forte");
    el("path", { d: "M262 149 l4 4 l4 -4", class: "g-m-seta" }, oauth);
    var chip1 = el("g", { class: "g-cena g-m-chip1" }, dialogo);
    pilula(chip1, d.colar, { direita: 274, y: 52, h: 16, fonte: 9.5, classe: "g-pilula-chip" });
    var chip2 = el("g", { class: "g-cena g-m-chip2" }, dialogo);
    pilula(chip2, d.colar, { direita: 274, y: 88, h: 16, fonte: 9.5, classe: "g-pilula-chip" });
    var botao = pilula(dialogo, d.botao, { direita: 274, y: 172, h: 22, fonte: 10.5 });
    a.botao = botao.g;
    el("text", { x: botao.x - 12, y: 187, class: "g-texto g-apagado", style: "font-size:10.5px", "text-anchor": "end" }, dialogo, d.cancelar);

    return function (g) {
      return [
        [0, function () {
          g.estado({ tela: "chat", menu: 0, dialogo: 0, sofia: 0, mnome: 0, murl: 0, moauth: 0, mchip: 0, mfoco: 0, mconectado: 0 });
          g.passo(1); g.anel(null); g.mover(250, 186, true);
        }],
        [500, function () { g.anel(a.plugins); }],
        [300, function () { g.irPara(a.plugins); }],
        [900, function () { g.clicar(); g.estado({ tela: "plugins" }); g.anel(null); }],
        [700, function () { g.passo(2); g.anel(a.adicionar); g.irPara(a.adicionar); }],
        [900, function () { g.clicar(); g.estado({ menu: 1 }); g.anel(null); }],
        [700, function () { g.anel(a.item); g.irPara(a.item); }],
        [1000, function () { g.clicar(); g.estado({ menu: 0, dialogo: 1 }); g.anel(null); }],
        [700, function () { g.passo(3); g.anel(a.nome); g.irPara(a.nome); }],
        [800, function () { g.clicar(); g.estado({ mfoco: "nome", mchip: 1 }); g.anel(null); }],
        [500, function () { g.estado({ mnome: 1 }); }],
        [700, function () { g.passo(4); g.estado({ mchip: 0 }); g.anel(a.url); g.irPara(a.url); }],
        [800, function () { g.clicar(); g.estado({ mfoco: "url", mchip: 2 }); g.anel(null); }],
        [500, function () { g.estado({ murl: 1 }); }],
        [700, function () { g.passo(5); g.estado({ mchip: 0 }); g.anel(a.auth); g.irPara(a.auth); }],
        [800, function () { g.clicar(); g.estado({ mfoco: "auth", moauth: 1 }); g.anel(null); }],
        [700, function () { g.estado({ mfoco: 0 }); g.anel(a.botao); g.irPara(a.botao); }],
        [900, function () { g.clicar(); g.estado({ dialogo: 0, sofia: 1 }); g.anel(null); }],
        [700, function () { g.passo(6); g.anel(a.conectar); g.irPara(a.conectar); }],
        [900, function () { g.clicar(); g.estado({ mconectado: 1 }); g.anel(null); }],
        [3000, null] // segura o final antes de recomeçar
      ];
    };
  }

  var MONTAGENS = { claude: montarClaude, chatgpt: montarChatgpt, mcp: montarMcp };

  // ---------- O motor: cursor, anel, clique, passos, pausa ----------
  function iniciar(figura) {
    var d = figura.dataset;
    var chave = d.guia;
    if (!MONTAGENS[chave]) return;

    var svg = el("svg", { viewBox: "0 0 320 210", class: "guia-tela", role: "img", "aria-label": d.descricao || "" });
    figura.appendChild(svg); // precisa estar na página antes de medir os textos
    var fazerRoteiro = MONTAGENS[chave](svg, d);

    // por cima de tudo: o anel no alvo, o clique e o cursor
    var anelEl = el("rect", { class: "g-anel", rx: 8 }, svg);
    var cliqueEl = el("circle", { r: 10, class: "g-clique" }, svg);
    var cursor = el("g", { class: "g-cursor" }, svg);
    el("path", { d: "M0 0 L0 15 L4 11.5 L7 18 L9.5 17 L6.5 10.5 L11.5 10.5 Z", class: "g-seta" }, cursor);

    var pos = { x: 0, y: 0 };
    var passosEl = document.querySelectorAll('[data-guia-passos="' + chave + '"] li');

    var g = {
      estado: function (o) { for (var k in o) svg.setAttribute("data-" + k, o[k]); },
      passo: function (n) {
        for (var i = 0; i < passosEl.length; i++) passosEl[i].classList.toggle("agora", i === n - 1);
      },
      mover: function (x, y, direto) {
        pos = { x: x, y: y };
        cursor.classList.toggle("sem-transicao", !!direto);
        cursor.style.transform = "translate(" + x + "px," + y + "px)";
      },
      irPara: function (alvo) {
        var b = alvo.getBBox();
        g.mover(b.x + b.width / 2, b.y + b.height / 2);
      },
      anel: function (alvo) {
        if (!alvo) { anelEl.style.opacity = 0; return; }
        var b = alvo.getBBox();
        var f = 3;
        anelEl.setAttribute("x", b.x - f);
        anelEl.setAttribute("y", b.y - f);
        anelEl.setAttribute("width", b.width + 2 * f);
        anelEl.setAttribute("height", b.height + 2 * f);
        anelEl.setAttribute("rx", Math.min(12, (b.height + 2 * f) / 2));
        anelEl.style.opacity = 1;
      },
      clicar: function () {
        cliqueEl.setAttribute("cx", pos.x);
        cliqueEl.setAttribute("cy", pos.y);
        cliqueEl.classList.remove("ativo");
        cliqueEl.getBoundingClientRect(); // força o navegador a recomeçar a animação do clique
        cliqueEl.classList.add("ativo");
      }
    };
    var roteiro = fazerRoteiro(g);

    // [espera em ms antes deste quadro, o que acontece nele]
    var i = 0, relogio = null, pausado = false, visivel = true;
    function seguir() {
      relogio = null;
      if (pausado || !visivel) return;
      if (roteiro[i][1]) roteiro[i][1]();
      i = (i + 1) % roteiro.length;
      relogio = setTimeout(seguir, roteiro[i][0] * FATOR);
    }
    function agendar() {
      if (relogio || pausado || !visivel) return;
      relogio = setTimeout(seguir, roteiro[i][0] * FATOR);
    }
    function parar() { clearTimeout(relogio); relogio = null; }
    function recomecar() { parar(); i = 0; seguir(); }

    // botão de pausar, abaixo da tela (animação em laço precisa poder parar)
    var rodape = document.createElement("div");
    rodape.className = "guia-rodape";
    var legenda = document.createElement("figcaption");
    legenda.textContent = d.legenda || "";
    var pausa = document.createElement("button");
    pausa.type = "button";
    pausa.className = "guia-pausa";
    pausa.setAttribute("aria-pressed", "false");
    pausa.textContent = d.pausar;
    function marcarPausa(valor) {
      pausado = valor;
      pausa.setAttribute("aria-pressed", String(valor));
      pausa.textContent = valor ? d.continuar : d.pausar;
    }
    pausa.addEventListener("click", function () {
      marcarPausa(!pausado);
      if (pausado) parar(); else agendar();
    });
    rodape.appendChild(legenda);
    rodape.appendChild(pausa);
    figura.appendChild(rodape);

    // fora da tela, a animação descansa
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entradas) {
        visivel = entradas[0].isIntersecting;
        if (visivel) agendar(); else parar();
      }).observe(svg);
    }

    // quem clicou num botão de instalar vê o passo a passo daquele app desde o começo
    document.addEventListener("sofia:copiado", function (e) {
      if (!e.detail || e.detail.guia !== chave) return;
      marcarPausa(false);
      recomecar();
    });

    recomecar();
  }

  var figuras = document.querySelectorAll(".guia[data-guia]");
  for (var n = 0; n < figuras.length; n++) iniciar(figuras[n]);
})();
