const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('.theme-toggle');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

const savedTheme = localStorage.getItem('mak-didaw-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');

function updateThemeButton() {
  if (!themeToggle) return;
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? 'Gunakan mode terang' : 'Gunakan mode gelap');
  themeToggle.title = isDark ? 'Mode terang' : 'Mode gelap';
}

updateThemeButton();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('mak-didaw-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeButton();
  });
}

const registrationForm = document.querySelector('#registration-form');
if (registrationForm) {
  registrationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#form-message').textContent = '[ISI PESAN BERHASIL PENDAFTARAN]';
    registrationForm.reset();
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#contact-message-status').textContent = '[ISI PESAN BERHASIL KONTAK]';
    contactForm.reset();
  });
}
