// Função para o Carrossel
function iniciarCarrossel() {
    const todosCarrosseis = document.querySelectorAll('.grupo-slides');

    todosCarrosseis.forEach(container => {
        const slides = container.querySelectorAll('.grupo-slide');
        let indexAtual = 0;

        setInterval(() => {
            slides[indexAtual].classList.remove('active');
            indexAtual = (indexAtual + 1) % slides.length;
            slides[indexAtual].classList.add('active');
        }, 3000);
    });
}


function animarStats() {
    const nums = document.querySelectorAll('.stat-num');
    nums.forEach(num => {
        const target = +num.innerText;
        let count = 0;
        const speed = target / 50;
        
        const updateCount = () => {
            count += speed;
            if (count < target) {
                num.innerText = Math.floor(count);
                setTimeout(updateCount, 40);
            } else {
                num.innerText = target;
            }
        };
        updateCount();
    });
}

window.onload = () => {
    iniciarCarrossel();
    animarStats();
};