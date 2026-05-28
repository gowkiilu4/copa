window.onscroll = function() {

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("barraProgresso").style.width = scrolled + "%";

    // (Revelar)
    const blocos = document.querySelectorAll('.revelar');
    blocos.forEach(bloco => {
        const posicao = bloco.getBoundingClientRect().top;
        const alturaJanela = window.innerHeight;
        if (posicao < alturaJanela - 100) {
            bloco.classList.add('ativo');
        }
    });

    const btn = document.getElementById("btnTopo");
    if (winScroll > 400) {
        btn.style.display = "inline-block";
    } else {
        btn.style.display = "none";
    }
};

function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}