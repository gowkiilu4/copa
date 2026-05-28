function mudarAba(event, idPais) {
    // 1. Esconde todas as seções de países
    const secoes = document.querySelectorAll('.pais-secao');
    secoes.forEach(secao => {
        secao.style.display = 'none';
    });

    // 2. Remove a classe 'ativa' de todos os botões
    const botoes = document.querySelectorAll('.btn-aba');
    botoes.forEach(botao => {
        botao.classList.remove('ativa');
    });

    // 3. Mostra a seção do país clicado
    const secaoAlvo = document.getElementById(idPais);
    if (secaoAlvo) {
        secaoAlvo.style.display = 'block';
    }

    // 4. Adiciona a classe 'ativa' ao botão que foi clicado
    event.currentTarget.classList.add('ativa');
}