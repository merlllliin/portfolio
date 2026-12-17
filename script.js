// Small, beginner-friendly interactions for the portfolio.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close the mobile menu after choosing a section.
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Reveal cards as they enter the screen. The fallback supports older browsers.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

// Mark the navigation link for the section currently in view.
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  }
}), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Rotate short phrases in the hero to add a gentle typing effect.
const phrases = ['learning by building', 'curious about code', 'growing every day'];
const typed = document.querySelector('#typed');
let phraseIndex = 0;
setInterval(() => {
  phraseIndex = (phraseIndex + 1) % phrases.length;
  typed.textContent = phrases[phraseIndex];
}, 2400);

// Remember the visitor's theme choice on this device.
const themeButton = document.querySelector('.theme-toggle');
if (localStorage.getItem('portfolio-theme') === 'light') document.body.classList.add('light');
themeButton.textContent = document.body.classList.contains('light') ? '☾' : '☼';
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  themeButton.textContent = isLight ? '☾' : '☼';
});

// Show the back-to-top control after scrolling down.
const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 450));
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Simple certificate preview dialog. Replace the sample message with your proof.
const certificateDialog = document.querySelector('.certificate-dialog');
document.querySelectorAll('.cert-view').forEach(button => button.addEventListener('click', () => {
  certificateDialog.querySelector('.dialog-content').textContent = button.dataset.certificate;
  certificateDialog.showModal();
}));
certificateDialog.querySelector('.dialog-close').addEventListener('click', () => certificateDialog.close());
certificateDialog.addEventListener('click', event => {
  if (event.target === certificateDialog) certificateDialog.close();
});

// Validate locally and create a mail draft; no message is sent by this page.
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const note = document.querySelector('#form-note');
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const subject = form.elements.subject.value.trim();
  const message = form.elements.message.value.trim();
  const recipient = 'YOUR.EMAIL@example.com'; // Replace with your email address.
  if (recipient.includes('YOUR.EMAIL')) {
    note.textContent = `Thanks, ${name}. The form is valid, but its owner needs to add an email address before it can open a draft.`;
    return;
  }
  const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
  note.textContent = 'Opening your email app with a draft. Nothing is sent automatically.';
  window.location.href = mailto;
});

document.querySelector('#year').textContent = new Date().getFullYear();
