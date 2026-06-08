const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#primary-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navMenu.classList.toggle('is-open');
  });
}

const form = document.querySelector('.contact-form');
const statusMessage = document.querySelector('#form-status');

if (form && statusMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      statusMessage.textContent = 'Please fill all required fields correctly.';
      form.reportValidity();
      return;
    }

    statusMessage.textContent = 'Thank you! Your message has been prepared successfully.';
    form.reset();
  });
}
