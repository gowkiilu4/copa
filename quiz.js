const perguntas = [
  { 
    texto: "A Copa do Mundo de 2026 é a primeira a ser sediada conjuntamente por três países: EUA, México e Canadá.", 
    resposta: true,
    imagem: "../assets/bandeiras/sede euacanadamexico.png"
  },
  { 
    texto: "O número total de seleções participantes na Copa de 2026 foi expandido para 48 equipes.", 
    resposta: true,
    imagem: "../assets/home/bandeiras canada EUA.avif"
  },
  { 
    texto: "A grande final da Copa do Mundo de 2026 será realizada na cidade de Cidade do México, no Estádio Azteca.", 
    resposta: false,
    imagem: "../assets/home/varias bandeiras.avif"
  },
  { 
    texto: "Esta é a primeira vez na história que o Canadá sedia partidas de uma Copa do Mundo Masculina da FIFA.", 
    resposta: true,
    imagem: "../assets/bandeiras/bandeira canada.avif"
  },
  { 
    texto: "O formato do torneio em 2026 conta com grupos compostos por apenas 3 seleções cada.", 
    resposta: false,
    imagem: "../assets/home/futebol.avif"
  },
  { 
    texto: "Por serem países-sede, EUA, México e Canadá garantiram classificação automática para o torneio.",
    resposta: true,
    imagem: "../assets/bandeiras/eua-mexico-canada.png"
  },
  { 
    texto: "O mascote oficial escolhido para a Copa do Mundo de 2026 se chama 'Weard'.",    
    resposta: true,
    imagem: "../assets/mascotes/mascotes 2026.avif"
  },
  { 
    texto: "Devido ao aumento de seleções, a Copa de 2026 terá um total de 104 partidas disputadas.", 
    resposta: true,
    imagem: "../assets/estadio/aztecaestadio.jpg"
  },
  { 
    texto: "A Itália não conseguiu se classificar para as eliminatórias e ficou de fora da Copa do Mundo de 2026.", 
    resposta: false,
    imagem: "../assets/bandeiras/bandeira italia.avif"
  },
  { 
    texto: "A partir da fase de mata-mata da Copa de 2026, teremos uma nova etapa antes das oitavas: a fase de dezesseis-avos de final.", 
    resposta: true,
    imagem: "../assets/home/troféu.avif" // 
  }
];

let indiceAtual = 0;
let pontuacao = 0;

function iniciarQuiz() {
  document.getElementById("tela-inicial").classList.add("escondido");
  document.getElementById("tela-quiz").classList.remove("escondido");
  indiceAtual = 0;
  pontuacao = 0;
  mostrarPergunta();
}

function mostrarPergunta() {
  if (indiceAtual < perguntas.length) {
    document.getElementById("progresso-txt").innerText = `Pergunta ${indiceAtual + 1} de ${perguntas.length}`;
    document.getElementById("pergunta-texto").innerText = perguntas[indiceAtual].texto;
    
    // === A LINHA MÁGICA QUE ESTAVA FALTANDO ENTRA AQUI: ===
    document.getElementById("pergunta-imagem").src = perguntas[indiceAtual].imagem;
    
  } else {
    mostrarResultado();
  }
}

function responder(respostaUsuario) {
  const respostaCorreta = perguntas[indiceAtual].resposta;
  
  if (respostaUsuario === respostaCorreta) {
    pontuacao++;
  }
  
  indiceAtual++;
  mostrarPergunta();
}

function mostrarResultado() {
  document.getElementById("tela-quiz").classList.add("escondido");
  document.getElementById("tela-resultado").classList.remove("escondido");
  
  document.getElementById("resultado-txt").innerText = `Você acertou ${pontuacao} de ${perguntas.length}!`;
  
  let feedback = "";
  if (pontuacao === 10) feedback = "Excelente! Você é um verdadeiro especialista na Copa de 2026! 🏆";
  else if (pontuacao >= 7) feedback = "Muito bom! Seus conhecimentos estão afiados! ⚽";
  else if (pontuacao >= 5) feedback = "Na média! Dá para melhorar até a Copa começar. 👀";
  else feedback = "Precisa estudar mais sobre o torneio! Tente novamente. 📕";
  
  document.getElementById("feedback-txt").innerText = feedback;
}

function reiniciarQuiz() {
  document.getElementById("tela-resultado").classList.add("escondido");
  document.getElementById("tela-inicial").classList.remove("escondido");
}