// Menu mobile + link ativo
(function () {
  const burger = document.querySelector('[data-burger]');
  const panel = document.querySelector('[data-mobile]');
  if (burger && panel) {
    burger.addEventListener('click', () => panel.classList.toggle('open'));
  }

  // Destaca link ativo
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('[data-nav]').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === path) a.classList.add('active');
  });

  // Ajuste: se abrir index sem nome ("/"), marca Home
  if (path === '' || path === '/') {
    const home = document.querySelector('[data-home]');
    if (home) home.classList.add('active');
  }
})();
