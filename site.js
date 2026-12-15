document.addEventListener('DOMContentLoaded', () => {
  const toggles = document.querySelectorAll('[data-lang-toggle]');
  let lang = document.documentElement.lang === 'en' ? 'en' : 'ja';
  toggles.forEach((button) => {
    button.textContent = lang === 'ja' ? 'EN' : '日本語';
    button.addEventListener('click', () => {
      lang = lang === 'ja' ? 'en' : 'ja';
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-ja]').forEach((element) => {
        element.textContent = element.dataset[lang];
      });
      toggles.forEach((item) => {
        item.textContent = lang === 'ja' ? 'EN' : '日本語';
      });
    });
  });

  const menuButton = document.querySelector('.hamb');
  const mobileMenu = document.querySelector('.mobilemenu');
  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const confirmation = form.querySelector('.success');
      if (confirmation) confirmation.style.display = 'block';
      form.reset();
    });
  });

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const topButton = document.querySelector('.to-top');
  if (topButton) {
    const updateTopButton = () => {
      topButton.classList.toggle('visible', window.scrollY > 320);
    };
    window.addEventListener('scroll', updateTopButton, { passive: true });
    updateTopButton();
    topButton.addEventListener('click', () => {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      window.scrollTo({ top: 0, behavior });
    });
  }
});
