const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('.theme-toggle');
const hasPendingTransition = sessionStorage.getItem('mak-didaw-transition') === '1';
sessionStorage.removeItem('mak-didaw-transition');

function revealCurrentPage() {
  if (hasPendingTransition) {
    const enterOverlay = document.createElement('div');
    enterOverlay.className = 'page-transition-overlay page-enter';
    enterOverlay.setAttribute('aria-hidden', 'true');
    enterOverlay.innerHTML = '<div class="transition-content"><strong>MAK Didaw</strong><span>Selamat datang</span></div>';
    document.body.appendChild(enterOverlay);
    window.setTimeout(() => enterOverlay.remove(), 950);
  }
  document.body.classList.remove('page-loading');
}

revealCurrentPage();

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

// GSAP + ScrollTrigger untuk animasi konten ketika masuk viewport.
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  const heroItems = document.querySelectorAll('.hero h1, .hero .eyebrow, .hero p, .hero .button, .hero .image-placeholder, .page-header h1, .page-header p');
  if (heroItems.length) {
    gsap.from(heroItems, {
      opacity: 0,
      y: 28,
      duration: .8,
      stagger: .1,
      ease: 'power3.out',
      clearProps: 'transform'
    });
  }

  gsap.utils.toArray('.section').forEach((section) => {
    gsap.from(section, {
      opacity: 0,
      y: 45,
      duration: .8,
      ease: 'power2.out',
      scrollTrigger: { trigger: section, start: 'top 86%', once: true }
    });
  });

  gsap.utils.toArray('.card').forEach((card, index) => {
    gsap.from(card, {
      opacity: 0,
      y: 24,
      duration: .65,
      delay: (index % 3) * .08,
      ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 90%', once: true }
    });
  });

  if (document.querySelector('.principal-photo')) {
    gsap.from('.principal-photo', {
      opacity: 0,
      x: 45,
      duration: .9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.principal-photo', start: 'top 82%', once: true }
    });
  }
}

// Memilih variasi transisi secara acak saat berpindah halaman.
function navigateWithTransition(href) {
  const effects = ['liquid', 'blur', 'slide', 'split', 'zoom', 'fold'];
  const effect = effects[Math.floor(Math.random() * effects.length)];
  const overlay = document.createElement('div');
  overlay.className = `page-transition-overlay ${effect}`;
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = '<div class="transition-content"><strong>MAK Didaw</strong><span>Menyiapkan halaman...</span></div>';
  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    overlay.classList.add('is-active');
  });

  sessionStorage.setItem('mak-didaw-transition', '1');
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 1100;
  window.setTimeout(() => {
    window.location.href = href;
  }, delay);
}

document.querySelectorAll('a[href]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    const isInternalPage = href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:');
    const isNewTab = link.target === '_blank';

    if (!isInternalPage || isNewTab) return;

    event.preventDefault();
    navigateWithTransition(href);
  });
});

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
