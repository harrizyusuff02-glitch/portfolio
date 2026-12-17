const body = document.body;
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');

themeButton.addEventListener('click', () => {
  const isDark = body.classList.toggle('dark');
  themeButton.setAttribute('aria-pressed', String(isDark));
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  themeButton.setAttribute('aria-pressed', 'true');
}

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.addEventListener('click', (event) => {
  if (!event.target.matches('a')) return;
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});

const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.main-nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -45%' });

if (!body.classList.contains('portfolio-page')) {
  sections.forEach((section) => observer.observe(section));
}

const projectSlides = [...document.querySelectorAll('.project-slide')];
const projectDots = [...document.querySelectorAll('.gallery-dots button')];
const previousProject = document.querySelector('.gallery-prev');
const nextProject = document.querySelector('.gallery-next');
let currentProject = 0;

function showProject(index) {
  currentProject = (index + projectSlides.length) % projectSlides.length;
  projectSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === currentProject);
  });
  projectDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === currentProject;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-selected', String(isActive));
  });
}

previousProject?.addEventListener('click', () => showProject(currentProject - 1));
nextProject?.addEventListener('click', () => showProject(currentProject + 1));
projectDots.forEach((dot) => {
  dot.addEventListener('click', () => showProject(Number(dot.dataset.go)));
});

const messageToggle = document.querySelector('.message-toggle');
const contactForm = document.querySelector('.contact-form');

messageToggle?.addEventListener('click', () => {
  const willOpen = contactForm.hasAttribute('hidden');
  contactForm.toggleAttribute('hidden', !willOpen);
  messageToggle.setAttribute('aria-expanded', String(willOpen));
  if (willOpen) contactForm.querySelector('input')?.focus();
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = contactForm.querySelector('.form-status');
  status.textContent = 'Form ready — connect an email service to receive messages.';
});
