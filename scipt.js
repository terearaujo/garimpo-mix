

// ================================
// CADASTRO DOS PRODUTOS
// ================================

const produtos = [

    {
        id: 1,
        nome: "Alvejante Percarbonato de Sódio Calisul",
        preco: 79.90,
        imagem: "img_02/alvejante.png",
        loja: "shopee",
        link: "https://s.shopee.com.br/2gDSqdpeNz"
    },

    {
        id: 2,
        nome: "Suplemento em Cápsulas Brain+",
        preco: 62.39,
        imagem: "img_02/Brain+.png",
        loja: "mercado-livre",
        link: "https://meli.la/1h7k9uj"
    },

    {
        id: 3,
        nome: "Jogo de Pratos Aparelho de Jantar",
        preco: 236.20,
        imagem: "img_02/pratos.png",
        loja: "mercado-livre",
        link: "https://meli.la/2AFMu1R"
    },

    {
        id: 4,
        nome: "Kit 04 Capas de Almofadas Decorativas",
        preco: 31.90,
        imagem: "img_02/almofadas.png",
        loja: "shopee",
        link: "https://s.shopee.com.br/9AQwc0r1UW"
    },

    {
        id: 5,
        nome: "Lixeira Smart Automática com Sensor Infravermelho",
        preco: 34.62,
        imagem: "img_02/Lixeira.png",
        loja: "mercado-livre",
        link: "https://meli.la/28Q5663"
    },

    {
        id: 6,
        nome: "Espelho Verona Oval Base Reta",
        preco: 39.90,
        imagem: "img_02/espelho.png",
        loja: "shopee",
        link: "https://s.shopee.com.br/7AfsGotDE0"
    },

    {
    id: 7,
    nome: "Jogo de Jantar 12 Peças com Pratos Egípcios e Taças Diamond",
    preco: 66.99,
    imagem: "img_02/Conjunto de Cristal.png",
    loja: "mercado-livre",
    link: "https://meli.la/2Tv1n1j"
 },

  {
    id: 8,
    nome: "Kit Protetor Solar Nivea Sun FPS 50 Corporal 200ml + ",
    preco: 61.70,
    imagem: "img_02/Kit NIVEA .png",
    loja: "mercado-livre",
    link: "https://meli.la/2GKsZvZ"
 },

 {
    id: 9,
    nome: "Kit 3 Cestos Organizadores De Bambu Multiuso Com Forro Cor Branco ",
    preco: 39.90,
    imagem: "img_02/Cestos Organizadores.png",
    loja: "mercado-livre",
    link: "https://meli.la/2ji7KLF"
 },

 {
    id: 10,
    nome: "Cesto De Roupa Suja De Bambu Com Tampa E Alças 70 Litros Bege Liso ",
    preco: 59.99,
    imagem: "img_02/Cesto de bambu .png",
    loja: "mercado-livre",
    link: "https://meli.la/2Uefgp3"
 },

 {
    id: 11,
    nome: "Espremedor frutas suco Elétrico Portatil Epsilon para Laranja e Limão 400ml Recarregável USB ",
    preco: 48.99,
    imagem: "img_02/Espremedor .png",
    loja: "mercado-livre",
    link: "https://meli.la/2VfDmq7"
 }
];


// ================================
// ELEMENTOS DO HTML
// ================================

const listaProdutos =
    document.getElementById("lista-produtos");

const botoesLojas =
    document.querySelectorAll(".botao-loja");


// ================================
// FORMATAÇÃO DO PREÇO
// ================================

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// ================================
// CRIAÇÃO DOS CARDS
// ================================

function criarCard(produto) {

    const card = document.createElement("article");

    card.className = "produto";

    const imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;
    imagem.loading = "lazy";

    const nome = document.createElement("h2");
    nome.className = "produto-nome";
    nome.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.className = "produto-preco";
    preco.textContent = formatarPreco(produto.preco);

    const botao = document.createElement("a");
    botao.className = "botao-produto";
    botao.href = produto.link;
    botao.target = "_blank";
    botao.rel = "noopener noreferrer sponsored";
    botao.textContent = "CLIQUE AQUI";

    // RASTREAMENTO DO CLIQUE NO PRODUTO

botao.addEventListener("click", () => {

    const dadosProduto = {
        product_id: produto.id,
        product_name: produto.nome,
        product_price: produto.preco,
        product_store: produto.loja,
        currency: "BRL"
    };

    registrarEvento("click_product", dadosProduto);

    if (produto.loja === "shopee") {

        registrarEvento("click_shopee", dadosProduto);

    } else if (produto.loja === "mercado-livre") {

        registrarEvento("click_mercado_livre", dadosProduto);

    }

});
    card.append(imagem, nome, preco, botao);

    return card;

}

// ================================
// RASTREAMENTO DE EVENTOS - GA4
// ================================

function registrarEvento(evento, parametros = {}) {

    const consentimento =
        localStorage.getItem("cookieConsent");

    if (
        consentimento === "accepted" &&
        typeof window.gtag === "function" &&
        !window["ga-disable-G-7CKMCJKW0S"]
    ) {

        window.gtag("event", evento, parametros);

    }

}

// ================================
// FILTRAGEM DOS PRODUTOS
// ================================

function exibirProdutos(loja) {

    listaProdutos.replaceChildren();

    let produtosFiltrados;


    // PÁGINA PRINCIPAL: TODAS AS LOJAS

    if (loja === "inicio") {

        produtosFiltrados = produtos;

    } else {

        // EXIBE APENAS A LOJA SELECIONADA

        produtosFiltrados = produtos.filter(
            produto => produto.loja === loja
        );

    }


    // INSERE OS CARDS NA PÁGINA

    produtosFiltrados.forEach(produto => {

        listaProdutos.appendChild(
            criarCard(produto)
        );

    });


    // IDENTIFICA A LOJA SELECIONADA

    botoesLojas.forEach(botao => {

        const ativo = botao.dataset.loja === loja;

        botao.classList.toggle("ativo", ativo);

        if (ativo) {
            botao.setAttribute("aria-current", "page");
        } else {
            botao.removeAttribute("aria-current");
        }

    });

}


// ================================
// NAVEGAÇÃO
// ================================

function navegar() {

    const pagina = window.location.hash.replace("#", "");


    // PÁGINA SHOPEE

    if (pagina === "shopee") {

        exibirProdutos("shopee");

        document.title = "Shopee | Garimpo Mix";


    // PÁGINA MERCADO LIVRE

    } else if (pagina === "mercado-livre") {

        exibirProdutos("mercado-livre");

        document.title = "Mercado Livre | Garimpo Mix";


    // PÁGINA PRINCIPAL

    } else {

        exibirProdutos("inicio");

        document.title = "Garimpo Mix";

    }

}


// DETECTA A TROCA DE PÁGINA

window.addEventListener("hashchange", navegar);


// RETORNA AO TOPO AO CLICAR NO LOGOTIPO

document.querySelectorAll('a[href="#inicio"]')
    .forEach(logo => {

        logo.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth"
            });

        });

    });


// CONTROLE DA ANIMAÇÃO

const video = document.getElementById("banner-video");
const controle = document.getElementById("controle-video");

function atualizarControle() {

    controle.innerHTML = video.paused
        ? '<i class="fa-solid fa-play"></i>'
        : '<i class="fa-solid fa-pause"></i>';

    controle.setAttribute(
        "aria-label",
        video.paused ? "Reproduzir animação" : "Pausar animação"
    );

}

controle.addEventListener("click", async () => {

    if (video.paused) {
        try {
            await video.play();
        } catch (erro) {
            console.warn("Não foi possível reproduzir o vídeo.");
        }
    } else {
        video.pause();
    }

});

video.addEventListener("play", atualizarControle);
video.addEventListener("pause", atualizarControle);

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.autoplay = false;
    video.pause();
}

atualizarControle();


// INICIA A PÁGINA

navegar();

// Consentimento de cookies e Google Analytics

document.addEventListener("DOMContentLoaded", function () {

  const analyticsID = "G-7CKMCJKW0S";

  const banner = document.getElementById("cookie-banner");
  const accept = document.getElementById("accept-cookies");
  const reject = document.getElementById("reject-cookies");
  const settings = document.getElementById("cookie-settings");

  let analyticsLoaded = false;

  function loadAnalytics() {

    if (analyticsLoaded) return;

    analyticsLoaded = true;

    window["ga-disable-" + analyticsID] = false;

    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    gtag("js", new Date());
    gtag("config", analyticsID);

    const script = document.createElement("script");

    script.async = true;

    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      analyticsID;

    document.head.appendChild(script);
  }

  const consent = localStorage.getItem("cookieConsent");

  if (consent === "accepted") {
    loadAnalytics();
  } else if (consent !== "rejected") {
    banner.hidden = false;
  }

  accept.addEventListener("click", function () {

    localStorage.setItem("cookieConsent", "accepted");

    banner.hidden = true;

    loadAnalytics();
  });

  reject.addEventListener("click", function () {

    localStorage.setItem("cookieConsent", "rejected");

    window["ga-disable-" + analyticsID] = true;

    document.cookie.split(";").forEach(function (cookie) {

      const name = cookie.split("=")[0].trim();

      if (name === "_ga" || name.startsWith("_ga_")) {

        document.cookie =
          name + "=; Max-Age=0; path=/";

        document.cookie =
          name + "=; Max-Age=0; path=/; domain=" +
          location.hostname;
      }
    });

    banner.hidden = true;

    if (analyticsLoaded) {
      location.reload();
    }
  });

  settings.addEventListener("click", function () {
    banner.hidden = false;
  });

});