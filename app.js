/* =============================================
   المودة لنقل العفش — AL-MAWADA MOVING
   Core JavaScript — Minimal & Fast
   ============================================= */

(function () {
  'use strict';

  // ---- Configuration ----
  const CONFIG = {
    phone: '60408032',
    whatsapp: '96560408032',
    whatsappMessage: 'مرحباً، أريد الاستفسار عن خدمات نقل العفش في شركة المودة',
    companyName: 'شركة المودة',
    animationThreshold: 0.15,
  };

  // ---- Utility: GTM DataLayer Push & Google Ads Conversion Tracking ----
  function trackEvent(eventName, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...params,
    });

    // Trigger Google Ads Conversion on Call, WhatsApp, or Form Submit
    if (['click_call', 'click_whatsapp', 'form_submit', 'quote_request'].includes(eventName)) {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          'send_to': 'AW-18369474075/Wd9xCIu-kdwcEJvcn7dE',
          'value': 1.0,
          'currency': 'EGP'
        });
      }
    }
  }

  // ---- DOM Ready ----
  document.addEventListener('DOMContentLoaded', function () {
    initAnnouncementBar();
    initStickyHeader();
    initMobileMenu();
    initFAQAccordion();
    initScrollAnimations();
    initCounterAnimation();
    initTestimonialCarousel();
    initGalleryLightbox();
    initLeadForms();
    initSmoothScroll();
    initBackToTop();
    initClickTracking();
  });

  // ---- Announcement Bar ----
  function initAnnouncementBar() {
    const closeBtn = document.querySelector('.announcement-close');
    const bar = document.querySelector('.announcement-bar');
    const header = document.querySelector('.header');

    if (!closeBtn || !bar) return;

    closeBtn.addEventListener('click', function () {
      bar.style.transform = 'translateY(-100%)';
      bar.style.opacity = '0';
      setTimeout(() => {
        bar.style.display = 'none';
        if (header) header.classList.remove('has-announcement');
      }, 300);
    });
  }

  // ---- Sticky Header ----
  function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;
    const scrollThreshold = 50;

    function handleScroll() {
      const currentScroll = window.pageYOffset;

      if (currentScroll > scrollThreshold) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }

      // Hide announcement bar on scroll
      const bar = document.querySelector('.announcement-bar');
      if (bar && currentScroll > scrollThreshold) {
        header.classList.remove('has-announcement');
      } else if (bar && bar.style.display !== 'none') {
        header.classList.add('has-announcement');
      }

      lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
  }

  // ---- Mobile Menu ----
  function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener('click', function () {
      menuBtn.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close on escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        menuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ---- FAQ Accordion ----
  function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      const question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', function () {
        const isActive = item.classList.contains('active');

        // Close all others
        faqItems.forEach(function (otherItem) {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const answer = otherItem.querySelector('.faq-answer');
            if (answer) answer.style.maxHeight = '0';
          }
        });

        // Toggle current
        item.classList.toggle('active');
        const answer = item.querySelector('.faq-answer');
        if (answer) {
          if (!isActive) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
          } else {
            answer.style.maxHeight = '0';
          }
        }
      });
    });
  }

  // ---- Scroll Animations ----
  function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all elements
      elements.forEach(function (el) {
        el.classList.add('animated');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: CONFIG.animationThreshold,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---- Counter Animation ----
  function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(function (counter) {
        counter.textContent = counter.getAttribute('data-counter');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-counter'), 10);
    const suffix = element.getAttribute('data-suffix') || '';
    const prefix = element.getAttribute('data-prefix') || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      element.textContent = prefix + current.toLocaleString('ar-EG') + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ---- Testimonial Carousel ----
  function initTestimonialCarousel() {
    const wrapper = document.querySelector('.testimonials-wrapper');
    if (!wrapper) return;

    const track = wrapper.querySelector('.testimonials-track');
    const prevBtn = wrapper.querySelector('.testimonial-prev');
    const nextBtn = wrapper.querySelector('.testimonial-next');
    const dots = wrapper.querySelectorAll('.testimonials-dots .dot');
    const cards = wrapper.querySelectorAll('.testimonial-card');

    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    let cardsPerView = getCardsPerView();
    const maxIndex = Math.max(0, cards.length - cardsPerView);

    function getCardsPerView() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function updateCarousel() {
      const cardWidth = cards[0].offsetWidth;
      const gap = parseInt(getComputedStyle(track).gap) || 24;
      const offset = currentIndex * (cardWidth + gap);
      track.style.transform = `translateX(${offset}px)`; // RTL: positive for right-to-left

      // Update dots
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        currentIndex = Math.max(0, currentIndex - 1);
        updateCarousel();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        currentIndex = Math.min(maxIndex, currentIndex + 1);
        updateCarousel();
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        currentIndex = Math.min(i, maxIndex);
        updateCarousel();
      });
    });

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff < 0) {
          // Swiped right (RTL: next)
          currentIndex = Math.min(maxIndex, currentIndex + 1);
        } else {
          // Swiped left (RTL: prev)
          currentIndex = Math.max(0, currentIndex - 1);
        }
        updateCarousel();
      }
    }, { passive: true });

    // Resize handler
    window.addEventListener('resize', function () {
      cardsPerView = getCardsPerView();
      currentIndex = Math.min(currentIndex, Math.max(0, cards.length - cardsPerView));
      updateCarousel();
    });

    // Auto-play
    let autoplayInterval = setInterval(function () {
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateCarousel();
    }, 5000);

    wrapper.addEventListener('mouseenter', function () {
      clearInterval(autoplayInterval);
    });

    wrapper.addEventListener('mouseleave', function () {
      autoplayInterval = setInterval(function () {
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateCarousel();
      }, 5000);
    });
  }

  // ---- Gallery Lightbox ----
  function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.querySelector('.lightbox');

    if (!galleryItems.length || !lightbox) return;

    const lightboxImg = lightbox.querySelector('img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const img = item.querySelector('img');
        if (img && lightboxImg) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // ---- Lead Forms ----
  function initLeadForms() {
    const forms = document.querySelectorAll('.lead-form form');

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameInput = form.querySelector('[name="name"]');
        const phoneInput = form.querySelector('[name="phone"]');
        const messageInput = form.querySelector('[name="message"]');

        // Basic validation
        let isValid = true;

        if (nameInput && !nameInput.value.trim()) {
          shakeInput(nameInput);
          isValid = false;
        }

        if (phoneInput && !phoneInput.value.trim()) {
          shakeInput(phoneInput);
          isValid = false;
        }

        if (!isValid) return;

        // Track event
        trackEvent('form_submit', {
          form_name: form.getAttribute('data-form-name') || 'quote_request',
          name: nameInput ? nameInput.value : '',
          phone: phoneInput ? phoneInput.value : '',
        });

        trackEvent('quote_request', {
          source: form.getAttribute('data-form-name') || 'general',
        });

        // Show success
        const formContent = form.closest('.lead-form').querySelector('.form-content');
        const formSuccess = form.closest('.lead-form').querySelector('.form-success');

        if (formContent && formSuccess) {
          formContent.style.display = 'none';
          formSuccess.classList.add('active');
          formSuccess.style.display = 'block';
        } else {
          // Fallback: Build WhatsApp message
          const name = nameInput ? nameInput.value : '';
          const phone = phoneInput ? phoneInput.value : '';
          const msg = messageInput ? messageInput.value : '';

          const whatsappMsg = encodeURIComponent(
            `مرحباً، أريد طلب عرض سعر لنقل العفش\nالاسم: ${name}\nالهاتف: ${phone}${msg ? '\nتفاصيل: ' + msg : ''}`
          );

          window.open(`https://wa.me/${CONFIG.whatsapp}?text=${whatsappMsg}`, '_blank');
        }

        form.reset();
      });
    });
  }

  function shakeInput(input) {
    input.style.borderColor = '#ef4444';
    input.style.animation = 'shake 0.5s ease';
    setTimeout(function () {
      input.style.borderColor = '';
      input.style.animation = '';
    }, 500);
  }

  // Add shake animation
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  // ---- Smooth Scroll ----
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          });
        }
      });
    });
  }

  // ---- Back to Top ----
  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  // ---- Click Tracking ----
  function initClickTracking() {
    // Track call clicks
    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
      link.addEventListener('click', function () {
        trackEvent('click_call', {
          phone: this.href.replace('tel:', ''),
          location: this.getAttribute('data-location') || 'general',
        });
      });
    });

    // Track WhatsApp clicks
    document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]').forEach(function (link) {
      link.addEventListener('click', function () {
        trackEvent('click_whatsapp', {
          location: this.getAttribute('data-location') || 'general',
        });
      });
    });

    // Track CTA button clicks
    document.querySelectorAll('[data-track]').forEach(function (el) {
      el.addEventListener('click', function () {
        trackEvent(this.getAttribute('data-track'), {
          label: this.textContent.trim(),
          location: this.getAttribute('data-location') || 'general',
        });
      });
    });
  }
})();
