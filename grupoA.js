
function mudarAba(event, idPais) {
  
    const secoes = document.querySelectorAll('.pais-secao');
    secoes.forEach(secao => {
        secao.style.display = 'none';
    });

  
    const botoes = document.querySelectorAll('.btn-aba');
    botoes.forEach(botao => {
        botao.classList.remove('ativa');
    });

 o
    const secaoAlvo = document.getElementById(idPais);
    if (secaoAlvo) {
        secaoAlvo.style.display = 'block';
    }

  
    event.currentTarget.classList.add('ativa');
}