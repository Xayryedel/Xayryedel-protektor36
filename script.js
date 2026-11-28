document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger?.addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });
  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  // Header hide on scroll down, show on scroll up
  const header = document.getElementById('header');
  let lastScroll = 0;
  const threshold = 80;

  window.addEventListener('scroll', () => {
    const current = window.pageYOffset || document.documentElement.scrollTop;

    if (current <= threshold) {
      header.classList.remove('is-hidden');
    } else if (current > lastScroll) {
      header.classList.add('is-hidden');
      nav?.classList.remove('is-open');
    } else {
      header.classList.remove('is-hidden');
    }

    lastScroll = current <= 0 ? 0 : current;
  }, { passive: true });

  // Form
  const form = document.getElementById('contactForm');
  const message = document.getElementById('formMessage');
  const submitBtn = document.getElementById('submitBtn');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitBtn.disabled) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка…';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        message.hidden = false;
        message.className = 'form__message success';
        message.textContent = 'Заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.';
        form.reset();
      } else {
        throw new Error('Ошибка отправки');
      }
    } catch {
      message.hidden = false;
      message.className = 'form__message error';
      message.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Оставить заявку';
    }
  });
});

// Scroll reveal (progressive enhancement)
document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.glass-panel, .section-title, .about__gallery, .note');
  if (!('IntersectionObserver' in window)) return;
  targets.forEach(el => el.classList.add('reveal'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  targets.forEach(el => observer.observe(el));
});
