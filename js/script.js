// Menu responsivo: inicializa após a leitura do HTML e mantém o estado acessível.
function inicializarMenu() {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#menu-principal');

  if (!menuButton || !navigation) return;

  const fecharMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    navigation.classList.remove('is-open');
  };

  menuButton.addEventListener('click', (event) => {
    event.preventDefault();
    const aberto = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!aberto));
    menuButton.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
    navigation.classList.toggle('is-open', !aberto);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', fecharMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') fecharMenu();
  });

  // Se a tela voltar ao tamanho de computador, não deixa o menu móvel preso aberto.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 700) fecharMenu();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializarMenu);
} else {
  inicializarMenu();
}

const year = document.querySelector('#ano');
if (year) year.textContent = new Date().getFullYear();

// Entrada suave das seções, respeitando a preferência por movimento reduzido.
const revealTargets = document.querySelectorAll(
  '.intro-main, .intro-visual, .section-heading, .service-card, .gallery-item, .care-image, .care-content, .booking-content'
);
revealTargets.forEach((element) => element.classList.add('reveal'));

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

// Galeria com ampliação acessível.
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
const closeLightbox = lightbox?.querySelector('.lightbox-close');

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    const image = item.querySelector('img');
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = image?.alt || 'Imagem ampliada do Ateliê TH Nail Art';
    lightbox.showModal();
  });
});

closeLightbox?.addEventListener('click', () => lightbox.close());
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

// Destaca o item de navegação correspondente à seção visível.
const observedSections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelector('#menu-principal')?.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  observedSections.forEach((section) => sectionObserver.observe(section));
}
