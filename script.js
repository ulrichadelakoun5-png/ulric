const sections = document.querySelectorAll('main section, .hero-content');
const navLinks = document.querySelectorAll('.site-nav a');
const animatedTextElement = document.getElementById('animated-text');

const animatedMessages = [
  "Je propose la maintenance informatique, la réparation et l'optimisation de postes et serveurs.",
  "J'assure le support technique, l'installation de réseaux, les sauvegardes et la configuration des systèmes.",
  "Je conçois des sites web, des produits digitaux et des ressources utiles pour améliorer votre visibilité.",
];
let currentMessageIndex = 0;
let currentCharIndex = 0;

function typeText() {
  if (!animatedTextElement) {
    return;
  }

  const message = animatedMessages[currentMessageIndex];
  animatedTextElement.textContent = message.slice(0, currentCharIndex + 1);
  currentCharIndex += 1;

  if (currentCharIndex === message.length) {
    setTimeout(() => {
      currentCharIndex = 0;
      currentMessageIndex = (currentMessageIndex + 1) % animatedMessages.length;
      animatedTextElement.textContent = '';
      setTimeout(typeText, 500);
    }, 2200);
  } else {
    setTimeout(typeText, 60);
  }
}

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < windowHeight - 80) {
      section.classList.add('visible');
    }
  });
}

function smoothAnchors() {
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function highlightCurrentSection() {
  const scrollPosition = window.scrollY + 120;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const id = section.id;
    if (id) {
      const link = document.querySelector(`.site-nav a[href='#${id}']`);
      if (link) {
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    }
  });
}

window.addEventListener('scroll', () => {
  revealOnScroll();
  highlightCurrentSection();
});

window.addEventListener('load', () => {
  revealOnScroll();
  smoothAnchors();
  highlightCurrentSection();
  typeText();
});
