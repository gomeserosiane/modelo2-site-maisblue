// Seleciona os elementos principais do menu mobile.
const menuToggle = document.querySelector('#menuToggle');
const navContent = document.querySelector('#navContent');
const navLinks = document.querySelectorAll('.nav-links a');

// Abre e fecha o menu no mobile, atualizando também o atributo de acessibilidade.
menuToggle.addEventListener('click', () => {
  const isOpen = navContent.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Fecha o menu após clicar em qualquer link interno.
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navContent.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Simula o envio do formulário para evitar recarregamento da página no modelo estático.
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Solicitação recebida! Em um projeto real, esse formulário pode ser conectado ao WhatsApp, e-mail ou API.');
  contactForm.reset();
});
