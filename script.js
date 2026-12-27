/**
 * BRL Gestão Empresarial
 * Menu, cabeçalho, animações e formulário de atendimento.
 */

const WHATSAPP_URL = 'https://wa.me/5531986480245';

const header = document.querySelector('header');
const menu = document.querySelector('#menu');
const menuButton = document.querySelector('.burger');
const backToTop = document.querySelector('.up');
const form = document.querySelector('form');

/* Menu mobile */

function setMenu(isOpen) {
  menu.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
}

menuButton.addEventListener('click', () => {
  setMenu(!menu.classList.contains('open'));
});

// Fecha o menu depois que o visitante escolhe um link
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

/* Cabeçalho e botão de voltar ao topo */

function handleScroll() {
  header.classList.toggle('on', window.scrollY > 30);
  backToTop.classList.toggle('on', window.scrollY > 600);
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* Ano do rodapé */

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

/* Entrada suave dos diferenciais */

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  });

  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
}

/* Formulário: valida os campos e abre o WhatsApp com a mensagem pronta */

function isValid(field) {
  const value = field.value.trim();

  if (!value) return false;
  if (field.type === 'email') return /^\S+@\S+\.\S+$/.test(value);
  if (field.type === 'tel') return value.replace(/\D/g, '').length >= 10;

  return true;
}

function handleSubmit(event) {
  event.preventDefault();

  const fields = [...form.querySelectorAll('input, select, textarea')];
  const status = form.querySelector('[role="status"]');

  fields.forEach((field) => field.setAttribute('aria-invalid', !isValid(field)));

  const firstInvalid = fields.find((field) => !isValid(field));

  if (firstInvalid) {
    status.textContent =
      'Preencha os campos destacados. Confira o e-mail e o WhatsApp com DDD.';
    firstInvalid.focus();
    return;
  }

  const lines = fields.map((field) => `${field.name}: ${field.value.trim()}`);
  const message = ['Solicitação de atendimento estratégico', '', ...lines].join('\n');
  const url = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

  // Link reserva, caso o navegador não abra o WhatsApp
  status.innerHTML = 'Se o WhatsApp não abrir, <a>toque aqui</a>.';
  status.querySelector('a').href = url;
  window.location.href = url;
}

// A política de privacidade não tem formulário
if (form) form.addEventListener('submit', handleSubmit);
