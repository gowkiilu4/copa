
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-links a');
  const pagina = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pagina) {
      link.classList.add('ativo');
    } else {
      link.classList.remove('ativo');
    }
  });
});
