// ===== THEME TOGGLE =====
const themeToggleBtn = document.querySelector('.js-theme-toggle');
const themeIcon = themeToggleBtn.querySelector('.theme-toggle__icon');
const html = document.documentElement;

const savedTheme = localStorage.getItem('luxe-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☽' : '☀';

themeToggleBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'dark' ? '☽' : '☀';
  localStorage.setItem('luxe-theme', next);
});

// ===== FILTER CARDS =====
const filterBtns = document.querySelectorAll('.js-filter');
const cards = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

// ===== FAQ ACCORDION =====
const accordionBtns = document.querySelectorAll('.js-accordion-btn');

accordionBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.accordion__item');
    const isOpen = item.classList.contains('is-open');

    // Close all
    document.querySelectorAll('.accordion__item').forEach(i => {
      i.classList.remove('is-open');
    });

    // Open clicked if it was closed
    if (!isOpen) {
      item.classList.add('is-open');
    }
  });
});

// ===== CHARACTER COUNTER =====
const textarea = document.querySelector('.js-textarea');
const counterDisplay = document.querySelector('.js-counter');
const counterStatus = document.querySelector('.js-counter-status');
const MAX = 200;

textarea.addEventListener('input', () => {
  const len = textarea.value.length;
  counterDisplay.textContent = `${len} / ${MAX}`;

  counterDisplay.classList.remove('is-warning', 'is-danger');
  counterStatus.textContent = '';

  if (len >= MAX) {
    counterDisplay.classList.add('is-danger');
    counterStatus.textContent = 'Limit reached';
  } else if (len >= MAX * 0.8) {
    counterDisplay.classList.add('is-warning');
    counterStatus.textContent = 'Almost there';
  }
});

// ===== TOAST NOTIFICATION =====
const subscribeBtn = document.querySelector('.js-subscribe');
const toast = document.querySelector('.js-toast');
let toastTimer = null;

subscribeBtn.addEventListener('click', () => {
  clearTimeout(toastTimer);
  toast.textContent = '✦ You\'re in the circle. Welcome.';
  toast.classList.add('is-visible');

  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3500);
});