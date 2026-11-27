
// ============================================================
// BioTermo - Lógica principal do jogo educacional de Ciências
// ============================================================

// Banco de palavras dividido em 3 níveis de dificuldade (aumenta aos poucos!)
const BANCO_PALAVRAS = {
  facil: [
    {
      palavra: "TERRA",
      tema: "PLANETAS",
      dica: "É o terceiro planeta a partir do Sol e o único onde conhecemos vida.",
      explicacao: "A Terra tem água líquida e uma atmosfera rica em oxigênio que protege os seres vivos."
    },
    {
      palavra: "MARTE",
      tema: "PLANETAS",
      dica: "Conhecido como o Planeta Vermelho por causa do ferro enferrujado em seu solo.",
      explicacao: "Marte é o quarto planeta do Sistema Solar e tem calotas polares de gelo."
    },
    {
      palavra: "PULMAO",
      tema: "CORPO HUMANO",
      dica: "Órgão esponjoso responsável por colocar oxigênio no sangue quando respiramos.",
      explicacao: "Temos dois pulmões protegidos pelas costelas; eles absorvem oxigênio e eliminam gás carbônico."
    },
    {
      palavra: "FAUNA",
      tema: "ECOLOGIA E ANIMAIS",
      dica: "Conjunto de todos os animais que vivem em uma região ou ambiente.",
      explicacao: "Enquanto a flora representa as plantas, a fauna reúne todas as espécies de animais de um lugar."
    },
    {
      palavra: "FLORA",
      tema: "ECOLOGIA E ANIMAIS",
      dica: "Conjunto de todas as plantas, árvores e flores de um ecossistema.",
      explicacao: "A flora produz oxigênio pela fotossíntese e serve de alimento e abrigo para os animais."
    },
    {
      palavra: "VENUS",
      tema: "PLANETAS",
      dica: "Segundo planeta do Sistema Solar e o mais quente de todos por causa do efeito estufa.",
      explicacao: "Vênus tem nuvens espessas que prendem o calor do Sol, deixando sua superfície superquente."
    }
  ],
  medio: [
    {
      palavra: "FIGADO",
      tema: "CORPO HUMANO",
      dica: "Maior glândula do corpo humano; ajuda na digestão de gorduras e filtra toxinas.",
      explicacao: "O fígado produz a bile para digerir gorduras e limpa substâncias tóxicas do sangue."
    },
    {
      palavra: "SATURNO",
      tema: "PLANETAS",
      dica: "Gigante gasoso famoso por seus grandes e brilhantes anéis de gelo e rocha.",
      explicacao: "Saturno é o sexto planeta a partir do Sol e é tão leve que flutuaria em uma piscina gigante."
    },
    {
      palavra: "URANO",
      tema: "PLANETAS",
      dica: "Gigante de gelo azul-esverdeado que gira praticamente deitado em sua órbita.",
      explicacao: "Urano é o sétimo planeta do Sistema Solar e tem gás metano na atmosfera, que dá sua cor azulada."
    },
    {
      palavra: "BIOMA",
      tema: "ECOLOGIA E ANIMAIS",
      dica: "Grande conjunto de ecossistemas com clima e seres vivos parecidos, como o Cerrado.",
      explicacao: "O Brasil possui seis grandes biomas: Amazônia, Cerrado, Mata Atlântica, Caatinga, Pampa e Pantanal."
    },
    {
      palavra: "HABITAT",
      tema: "ECOLOGIA E ANIMAIS",
      dica: "É o endereço natural onde uma espécie vive, encontra alimento e se reproduz.",
      explicacao: "Cada ser vivo é adaptado ao seu habitat, como o rio para o peixe ou a floresta para o macaco."
    },
    {
      palavra: "NEURONIO",
      tema: "CORPO HUMANO",
      dica: "Célula do sistema nervoso que transmite mensagens elétricas pelo corpo.",
      explicacao: "Os neurônios formam o cérebro e os nervos, enviando sinais rápidos que controlam movimentos e sentidos."
    }
  ],
  dificil: [
    {
      palavra: "JUPITER",
      tema: "PLANETAS",
      dica: "O maior planeta do Sistema Solar; tem uma tempestade gigante chamada Grande Mancha Vermelha.",
      explicacao: "Júpiter é um gigante gasoso tão grande que caberiam mais de mil planetas Terra dentro dele."
    },
    {
      palavra: "NETUNO",
      tema: "PLANETAS",
      dica: "O planeta mais distante do Sol, conhecido por ter os ventos mais fortes do Sistema Solar.",
      explicacao: "Netuno é um gigante de gelo azul-escuro onde os ventos passam de 2.000 km por hora."
    },
    {
      palavra: "CORACAO",
      tema: "CORPO HUMANO",
      dica: "Órgão muscular que funciona como uma bomba, empurrando o sangue para todo o corpo.",
      explicacao: "O coração bate milhares de vezes por dia para levar oxigênio e nutrientes a todas as células."
    },
    {
      palavra: "ESTOMAGO",
      tema: "CORPO HUMANO",
      dica: "Órgão do sistema digestório que mistura os alimentos com suco gástrico ácido.",
      explicacao: "No estômago, os ácidos e enzimas quebram as proteínas dos alimentos antes de irem para o intestino."
    },
    {
      palavra: "PREDADOR",
      tema: "ECOLOGIA E ANIMAIS",
      dica: "Animal que caça e se alimenta de outros animais na cadeia alimentar.",
      explicacao: "Os predadores ajudam a controlar a população de presas e mantêm o equilíbrio do ecossistema."
    },
    {
      palavra: "HERBIVORO",
      tema: "ECOLOGIA E ANIMAIS",
      dica: "Animal que se alimenta exclusivamente de plantas, folhas, frutos ou raízes.",
      explicacao: "Animais herbívoros, como a capivara e o boi, são consumidores primários na cadeia alimentar."
    }
  ]
};

// Configurações gerais do jogo
const TOTAL_RODADAS = 6;
const MAX_TENTATIVAS = 6;
const PONTOS_POR_RODADA = 100;

// Layout do teclado virtual (sem acentos, pois as palavras são normalizadas para facilitar)
const LINHAS_TECLADO = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENVIAR", "Z", "X", "C", "V", "B", "N", "M", "APAGAR"]
];

// Variáveis de estado da partida
let listaRodadas = [];
let rodadaAtual = 0;
let tentativaAtual = 0;
let palpiteAtual = "";
let pontos = 0;
let acertos = 0;
let rodadaEncerrada = false;
let tempoInicioPartida = Date.now();
let estadoTeclas = {};

// Elementos da tela (HTML)
const elTextoRodada = document.getElementById("texto-rodada");
const elTextoPontos = document.getElementById("texto-pontos");
const elEtiquetaTema = document.getElementById("etiqueta-tema");
const elTextoDica = document.getElementById("texto-dica");
const elGradePalavras = document.getElementById("grade-palavras");
const elTecladoVirtual = document.getElementById("teclado-virtual");
const elCaixaFeedback = document.getElementById("caixa-feedback");
const elMensagemFeedback = document.getElementById("mensagem-feedback");
const elBtnProxima = document.getElementById("btn-proxima");
const elTelaJogo = document.getElementById("tela-jogo");
const elTelaFinal = document.getElementById("tela-final");
const elResumoFinal = document.getElementById("resumo-final");
const elPontosFinais = document.getElementById("pontos-finais");
const elAcertosFinais = document.getElementById("acertos-finais");
const elBtnJogarNovamente = document.getElementById("btn-jogar-novamente");
const elBtnTema = document.getElementById("btn-tema");
const elBtnTelaCheia = document.getElementById("btn-tela-cheia");

// Embaralha uma lista de itens de forma aleatória
function embaralharLista(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Monta as 6 rodadas com dificuldade crescente: 2 fáceis, 2 médias e 2 difíceis
function sortearPalavrasDaPartida() {
  const faceis = embaralharLista(BANCO_PALAVRAS.facil).slice(0, 2);
  const medias = embaralharLista(BANCO_PALAVRAS.medio).slice(0, 2);
  const dificeis = embaralharLista(BANCO_PALAVRAS.dificil).slice(0, 2);
  return [...faceis, ...medias, ...dificeis];
}

// Inicia ou reinicia uma partida completa (permite jogar várias vezes seguidas!)
function iniciarNovaPartida() {
  listaRodadas = sortearPalavrasDaPartida();
  rodadaAtual = 0;
  pontos = 0;
  acertos = 0;
  tempoInicioPartida = Date.now();

  elTelaFinal.classList.add("oculto");
  elTelaJogo.classList.remove("oculto");

  carregarRodada();
  notificarRedimensionamento();
}

// Prepara a tela para a palavra da rodada atual
function carregarRodada() {
  const dadosRodada = listaRodadas[rodadaAtual];
  const tamanhoPalavra = dadosRodada.palavra.length;

  tentativaAtual = 0;
  palpiteAtual = "";
  rodadaEncerrada = false;
  estadoTeclas = {};

  // Atualiza textos do cabeçalho e dica
  elTextoRodada.textContent = `${rodadaAtual + 1}/${TOTAL_RODADAS}`;
  elTextoPontos.textContent = pontos;
  elEtiquetaTema.textContent = `TEMA: ${dadosRodada.tema} (${tamanhoPalavra} LETRAS)`;
  elTextoDica.textContent = dadosRodada.dica;

  // Esconde a caixa de explicação da rodada anterior
  elCaixaFeedback.classList.add("oculto");
  elCaixaFeedback.classList.remove("erro");

  desenharGrade(tamanhoPalavra);
  desenharTeclado();
  notificarRedimensionamento();
}

// Cria os quadradinhos vazios na grade de acordo com o tamanho da palavra
function desenharGrade(tamanhoPalavra) {
  elGradePalavras.innerHTML = "";

  for (let linha = 0; linha < MAX_TENTATIVAS; linha++) {
    const divLinha = document.createElement("div");
    divLinha.className = "linha-tentativa";
    divLinha.dataset.linha = linha;

    for (let coluna = 0; coluna < tamanhoPalavra; coluna++) {
      const celula = document.createElement("div");
      celula.className = "celula-letra";
      celula.dataset.linha = linha;
      celula.dataset.coluna = coluna;
      divLinha.appendChild(celula);
    }

    elGradePalavras.appendChild(divLinha);
  }
}

// Cria os botões do teclado virtual na tela
function desenharTeclado() {
  elTecladoVirtual.innerHTML = "";

  LINHAS_TECLADO.forEach((linha) => {
    const divLinha = document.createElement("div");
    divLinha.className = "linha-teclado";

    linha.forEach((tecla) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "tecla";
      botao.dataset.tecla = tecla;

      if (tecla === "ENVIAR" || tecla === "APAGAR") {
        botao.classList.add("tecla-acao");
        botao.textContent = tecla === "APAGAR" ? "⌫" : "ENTER";
        botao.setAttribute("aria-label", tecla === "APAGAR" ? "Apagar letra" : "Confirmar palavra");
      } else {
        botao.textContent = tecla;
      }

      botao.addEventListener("click", () => processarEntrada(tecla));
      divLinha.appendChild(botao);
    });

    elTecladoVirtual.appendChild(divLinha);
  });
}

// Atualiza as letras digitadas na linha atual da grade
function atualizarLinhaAtual() {
  const tamanhoPalavra = listaRodadas[rodadaAtual].palavra.length;
  const linhaElemento = elGradePalavras.querySelector(`.linha-tentativa[data-linha="${tentativaAtual}"]`);
  if (!linhaElemento) return;

  const celulas = linhaElemento.querySelectorAll(".celula-letra");
  celulas.forEach((celula, indice) => {
    const letra = palpiteAtual[indice] || "";
    celula.textContent = letra;
    if (letra) {
      celula.classList.add("preenchida");
    } else {
      celula.classList.remove("preenchida");
    }
  });
}

// Recebe uma ação do teclado físico ou virtual
function processarEntrada(comando) {
  if (rodadaEncerrada) return;

  const tamanhoPalavra = listaRodadas[rodadaAtual].palavra.length;

  if (comando === "APAGAR") {
    if (palpiteAtual.length > 0) {
      palpiteAtual = palpiteAtual.slice(0, -1);
      atualizarLinhaAtual();
    }
    return;
  }

  if (comando === "ENVIAR") {
    if (palpiteAtual.length === tamanhoPalavra) {
      verificarPalpite();
    } else {
      avisoRapido(`Complete as ${tamanhoPalavra} letras antes de enviar!`);
    }
    return;
  }

  // Adiciona letra se ainda couber na palavra
  if (/^[A-Z]$/.test(comando) && palpiteAtual.length < tamanhoPalavra) {
    palpiteAtual += comando;
    atualizarLinhaAtual();
  }
}

// Mostra um aviso curto caso o jogador aperte ENTER antes de completar a palavra
function avisoRapido(texto) {
  const dicaOriginal = listaRodadas[rodadaAtual].dica;
  elTextoDica.textContent = `⚠️ ${texto}`;
  setTimeout(() => {
    if (!rodadaEncerrada) {
      elTextoDica.textContent = dicaOriginal;
    }
  }, 1600);
}

// Compara o palpite do jogador com a palavra secreta e aplica as cores (Azul, Roxo, Cinza)
function verificarPalpite() {
  const dadosRodada = listaRodadas[rodadaAtual];
  const palavraSecreta = dadosRodada.palavra;
  const tamanho = palavraSecreta.length;

  const resultadoCores = new Array(tamanho).fill("ausente");
  const letrasRestantes = palavraSecreta.split("");

  // 1º passo: verifica letras na posição exata (AZUL -> "certa")
  for (let i = 0; i < tamanho; i++) {
    if (palpiteAtual[i] === palavraSecreta[i]) {
      resultadoCores[i] = "certa";
      letrasRestantes[i] = null;
    }
  }

  // 2º passo: verifica letras que existem na palavra, mas em outro lugar (ROXO -> "lugar-errado")
  for (let i = 0; i < tamanho; i++) {
    if (resultadoCores[i] === "certa") continue;

    const indiceEncontrado = letrasRestantes.indexOf(palpiteAtual[i]);
    if (indiceEncontrado !== -1) {
      resultadoCores[i] = "lugar-errado";
      letrasRestantes[indiceEncontrado] = null;
    }
  }

  // Pinta as células da grade e atualiza as cores do teclado
  const linhaElemento = elGradePalavras.querySelector(`.linha-tentativa[data-linha="${tentativaAtual}"]`);
  const celulas = linhaElemento.querySelectorAll(".celula-letra");

  for (let i = 0; i < tamanho; i++) {
    const status = resultadoCores[i];
    const letra = palpiteAtual[i];

    celulas[i].classList.remove("preenchida");
    celulas[i].classList.add(status);
    atualizarCorTecla(letra, status);
  }

  // Verifica se o jogador acertou ou se acabaram as 6 tentativas
  if (palpiteAtual === palavraSecreta) {
    finalizarRodada(true);
  } else {
    tentativaAtual++;
    palpiteAtual = "";

    if (tentativaAtual >= MAX_TENTATIVAS) {
      finalizarRodada(false);
    }
  }
}

// Atualiza a cor do botão no teclado virtual (mantendo sempre a melhor dica já descoberta)
function atualizarCorTecla(letra, novoStatus) {
  const prioridade = { "certa": 3, "lugar-errado": 2, "ausente": 1 };
  const statusAtual = estadoTeclas[letra];

  if (!statusAtual || prioridade[novoStatus] > prioridade[statusAtual]) {
    estadoTeclas[letra] = novoStatus;
    const botao = elTecladoVirtual.querySelector(`.tecla[data-tecla="${letra}"]`);
    if (botao) {
      botao.classList.remove("certa", "lugar-errado", "ausente");
      botao.classList.add(novoStatus);
    }
  }
}

// Encerra a rodada atual, calcula pontos e mostra a explicação de Ciências
function finalizarRodada(acertou) {
  rodadaEncerrada = true;
  const dadosRodada = listaRodadas[rodadaAtual];

  if (acertou) {
    acertos++;
    // Quem acerta em menos tentativas ganha mais pontos (de 50 a 100 pontos)
    const pontosGanhos = Math.max(50, PONTOS_POR_RODADA - tentativaAtual * 10);
    pontos += pontosGanhos;
    elTextoPontos.textContent = pontos;

    elCaixaFeedback.classList.remove("erro");
    elMensagemFeedback.innerHTML = `🎉 <strong>Muito bem! (+${pontosGanhos} pts)</strong> Você descobriu <strong>${dadosRodada.palavra}</strong>!<br>${dadosRodada.explicacao}`;
  } else {
    elCaixaFeedback.classList.add("erro");
    elMensagemFeedback.innerHTML = `🧪 <strong>Fim das tentativas!</strong> A palavra era <strong>${dadosRodada.palavra}</strong>.<br>${dadosRodada.explicacao}`;
  }

  elBtnProxima.textContent = rodadaAtual + 1 < TOTAL_RODADAS ? "Próxima Palavra ➔" : "Ver Resultado Final 🏆";
  elCaixaFeedback.classList.remove("oculto");
  notificarRedimensionamento();
}

// Avança para a próxima palavra ou encerra a partida
function irParaProximaRodada() {
  rodadaAtual++;
  if (rodadaAtual < TOTAL_RODADAS) {
    carregarRodada();
  } else {
    encerrarPartida();
  }
}

// Mostra a tela final e envia o resultado para o portal
function encerrarPartida() {
  elTelaJogo.classList.add("oculto");
  elTelaFinal.classList.remove("oculto");

  const maximoPontos = TOTAL_RODADAS * PONTOS_POR_RODADA;
  const tempoTotalMs = Date.now() - tempoInicioPartida;

  elPontosFinais.textContent = `${pontos} / ${maximoPontos}`;
  elAcertosFinais.textContent = `${acertos} de ${TOTAL_RODADAS}`;

  if (acertos === TOTAL_RODADAS) {
    elResumoFinal.textContent = "Incrível! Você gabaritou o laboratório de Ciências!";
  } else if (acertos >= 4) {
    elResumoFinal.textContent = "Mandou muito bem na revisão de Ciências! Quer tentar bater seu recorde?";
  } else {
    elResumoFinal.textContent = "Bom treino! Cada rodada ajuda a fixar melhor o conteúdo para a prova.";
  }

  // Envia mensagem de conclusão conforme o contrato do portal
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoTotalMs,
      detail: { jogo: "biotermo" }
    },
    "*"
  );

  notificarRedimensionamento();
}

// Alterna entre tema claro e tema escuro
function aplicarTema(temaEscuro) {
  if (temaEscuro) {
    document.body.classList.add("tema-escuro");
  } else {
    document.body.classList.remove("tema-escuro");
  }
  notificarRedimensionamento();
}

// Alterna modo tela cheia
function alternarTelaCheia() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

// Informa a altura atual da página para o portal ajustar o quadro do jogo
function notificarRedimensionamento() {
  const alturaDocumento = document.documentElement.scrollHeight;
  window.parent.postMessage(
    {
      type: "vrgame:resize",
      height: alturaDocumento
    },
    "*"
  );
}

// ============================================================
// Eventos de teclado físico, botões e mensagens do portal
// ============================================================

document.addEventListener("keydown", (evento) => {
  if (evento.ctrlKey || evento.metaKey || evento.altKey) return;

  const tecla = evento.key;
  if (tecla === "Backspace") {
    evento.preventDefault();
    processarEntrada("APAGAR");
  } else if (tecla === "Enter") {
    evento.preventDefault();
    if (rodadaEncerrada && !elTelaFinal.classList.contains("oculto")) {
      iniciarNovaPartida();
    } else if (rodadaEncerrada) {
      irParaProximaRodada();
    } else {
      processarEntrada("ENVIAR");
    }
  } else if (/^[a-zA-ZçÇ]$/.test(tecla)) {
    // Converte Ç para C caso o jogador digite no teclado físico
    const letraNormalizada = tecla.toUpperCase() === "Ç" ? "C" : tecla.toUpperCase();
    processarEntrada(letraNormalizada);
  }
});

elBtnProxima.addEventListener("click", irParaProximaRodada);
elBtnJogarNovamente.addEventListener("click", iniciarNovaPartida);
elBtnTema.addEventListener("click", () => {
  const estaEscuro = document.body.classList.contains("tema-escuro");
  aplicarTema(!estaEscuro);
});
elBtnTelaCheia.addEventListener("click", alternarTelaCheia);

// Escuta comandos vindos do portal (tema e tela cheia)
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    const modoEscuro = dados.theme === "dark" || dados.dark === true;
    aplicarTema(modoEscuro);
  } else if (dados.type === "vrgame:fullscreen") {
    alternarTelaCheia();
  }
});

window.addEventListener("resize", notificarRedimensionamento);

// Inicializa o jogo ao carregar a página
window.addEventListener("DOMContentLoaded", () => {
  iniciarNovaPartida();
  // Avisa o portal que o jogo está pronto
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarRedimensionamento();
});