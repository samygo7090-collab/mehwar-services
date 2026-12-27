(() => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const serviceButtons = document.querySelectorAll('.service-request-btn');
  const serviceSelect = document.getElementById('client-service');
  const messageInput = document.getElementById('client-message');
  const whatsappLink = document.getElementById('whatsapp-direct-link');
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const yearEl = document.getElementById('current-year');

  const DEMO_WA_NUMBER = '201000000000';

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Header elevation on scroll
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // Mobile menu toggle
  const setMenuState = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuState(false);
      }
    });
  }

  // Update WhatsApp link message based on chosen service
  const updateWhatsappHref = (serviceName) => {
    if (!whatsappLink) return;
    const text = serviceName
      ? `مرحباً، أرغب في طلب خدمة: ${serviceName}`
      : 'مرحباً، أرغب في الاستفسار عن خدمات مِحور';
    whatsappLink.href = `https://wa.me/${DEMO_WA_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  if (serviceSelect) {
    serviceSelect.addEventListener('change', () => {
      updateWhatsappHref(serviceSelect.value);
    });
  }

  // Service card quick request -> scroll to contact and prefill
  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.service || '';
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
        updateWhatsappHref(chosen);
      }
      if (messageInput && !messageInput.value.trim() && chosen) {
        messageInput.value = `أرغب في الاستفسار عن خدمة «${chosen}» ومناقشة التفاصيل والجدول الزمني.`;
      }
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(() => {
        const nameInput = document.getElementById('client-name');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Active nav highlighting
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Inline contact form validation & demo submit feedback
  const setError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  };

  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameVal = (document.getElementById('client-name')?.value || '').trim();
      const contactVal = (document.getElementById('client-contact')?.value || '').trim();
      const serviceVal = (serviceSelect?.value || '').trim();
      const messageVal = (messageInput?.value || '').trim();

      let valid = true;

      setError('error-name', '');
      setError('error-contact', '');
      setError('error-service', '');
      setError('error-message', '');
      feedback.classList.remove('is-visible');

      if (nameVal.length < 2) {
        setError('error-name', 'يرجى إدخال الاسم.');
        valid = false;
      }
      if (contactVal.length < 5) {
        setError('error-contact', 'يرجى إدخال بريد إلكتروني أو رقم تواصل صحيح.');
        valid = false;
      }
      if (!serviceVal) {
        setError('error-service', 'يرجى اختيار الخدمة المطلوبة.');
        valid = false;
      }
      if (messageVal.length < 10) {
        setError('error-message', 'يرجى كتابة نبذة مختصرة لا تقل عن 10 أحرف.');
        valid = false;
      }

      if (!valid) return;

      feedback.textContent = `شكراً لك يا ${nameVal}. تم تسجيل طلبك التجريبي لخدمة «${serviceVal}» بنجاح. عند ربط النموذج ببريدك أو واتساب ستصلك الرسالة مباشرة.`;
      feedback.classList.add('is-visible');
      form.reset();
      updateWhatsappHref('');
    });
  }
})();
