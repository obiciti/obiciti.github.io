/* ==========================================================================
   MAIN INTERACTIONS (Vanilla JS - Zero Dependencies)
   - Mobile Navigation Toggle
   - Subtle Scroll Reveal
   - Copy to Clipboard for Prompts / Folder Structures / Operators
   - Image Lightbox for Evidence & Screenshots
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initMobileNav();
  initScrollReveal();
  initCopyButtons();
  initLightbox();
});

/* 0. Scroll Reading Progress Bar */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = percent + '%';
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* 1. Mobile Navigation */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.textContent = isOpen ? 'Đóng ✕' : 'Menu ☰';
  });
}

/* 2. Subtle Scroll Reveal */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Subtle stagger delay for sibling cards inside grids
  document.querySelectorAll('.grid-2, .grid-3, .attachment-list').forEach((group) => {
    const items = group.querySelectorAll('.reveal');
    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
    });
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* 3. Copy to Clipboard for Code / Prompt / Search Query Boxes */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const box = btn.closest('.code-box');
      const pre = box ? box.querySelector('pre') : null;
      if (!pre) return;

      const originalText = btn.textContent;
      try {
        await navigator.clipboard.writeText(pre.innerText.trim());
        btn.textContent = 'Đã sao chép ✓';
      } catch {
        // Fallback for local file:// environments if clipboard permission varies
        const textarea = document.createElement('textarea');
        textarea.value = pre.innerText.trim();
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        btn.textContent = 'Đã sao chép ✓';
      }

      setTimeout(() => {
        btn.textContent = originalText;
      }, 1800);
    });
  });
}

/* 4. Lightbox for Images inside .media-slot or [data-lightbox] */
function initLightbox() {
  const triggers = document.querySelectorAll('img.slot-image, [data-lightbox]');
  if (!triggers.length) return;

  const modal = document.createElement('div');
  modal.className = 'lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="lightbox__content">
      <button class="lightbox__close" aria-label="Đóng ảnh phóng to">✕</button>
      <img class="lightbox__img" src="" alt="" />
      <p class="lightbox__caption"></p>
    </div>
  `;
  document.body.appendChild(modal);

  const modalImg = modal.querySelector('.lightbox__img');
  const modalCaption = modal.querySelector('.lightbox__caption');
  const closeBtn = modal.querySelector('.lightbox__close');

  const closeModal = () => {
    modal.classList.remove('is-active');
    modalImg.src = '';
  };

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('src') || el.getAttribute('data-lightbox');
      if (!src) return;
      const caption = el.getAttribute('alt') || el.getAttribute('data-caption') || '';
      modalImg.src = src;
      modalImg.alt = caption;
      modalCaption.textContent = caption;
      modal.classList.add('is-active');
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });
}
