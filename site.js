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

  document.querySelectorAll('form[data-contact-form]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const success = form.querySelector('[data-form-success]');
      const errorMessage = form.querySelector('[data-form-error]');
      const submitButton = form.querySelector('[type=submit]');
      const isEnglish = document.documentElement.lang === 'en';
      success.hidden = true;
      errorMessage.hidden = true;
      submitButton.disabled = true;

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error('Submission failed');

        success.textContent = isEnglish
          ? 'Thank you. Your inquiry has been sent.'
          : 'お問い合わせを送信しました。ありがとうございます。';
        success.hidden = false;
        form.reset();
      } catch {
        errorMessage.textContent = isEnglish
          ? 'We could not send your inquiry. Please try again or contact us by email or LINE.'
          : '送信できませんでした。もう一度お試しいただくか、メールまたはLINEでご連絡ください。';
        errorMessage.hidden = false;
      } finally {
        submitButton.disabled = false;
      }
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
