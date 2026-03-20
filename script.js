// script.js — Gatopedia 🐾

// ── Navbar: toggle hamburguesa ──
const toggle   = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => navLinks.classList.toggle('nav-open'));

document.querySelectorAll('.nav-links a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('nav-open'))
);

// ── Navbar: fondo al hacer scroll ──
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('navbar--scroll', window.scrollY > 50);
});

// ── Formulario ──
const form       = document.getElementById('contactForm');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = '¡Enviado! ✓';
  btn.style.background = '#3a8c60';
  btn.style.borderColor = '#3a8c60';
  btn.style.color = '#fff';
  btn.disabled = true;
  successMsg.classList.remove('oculto');
});

// ── Scroll reveal ──
const io = new IntersectionObserver(
  entries => entries.forEach(en => {
    if (en.isIntersecting) en.target.classList.add('visible');
  }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));