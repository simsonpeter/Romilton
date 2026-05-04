/* ============================================
   Romilton — Main Application Script
   ============================================ */

(function () {
  'use strict';

  // ---- DOM Elements ----
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const bookGrid = document.getElementById('bookGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const readerModal = document.getElementById('readerModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const readerContent = document.getElementById('readerContent');
  const modalClose = document.getElementById('modalClose');
  const modalDownload = document.getElementById('modalDownload');
  const prevPage = document.getElementById('prevPage');
  const nextPage = document.getElementById('nextPage');
  const pageInfo = document.getElementById('pageInfo');
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');

  let currentBook = null;
  let currentPage = 0;

  // ---- Cover Color Schemes ----
  const coverGradients = {
    '#6d4930': 'linear-gradient(135deg, #6d4930, #8b5e3c, #5a3a25)',
    '#4a5568': 'linear-gradient(135deg, #4a5568, #718096, #2d3748)',
    '#2d5016': 'linear-gradient(135deg, #2d5016, #48742a, #1a3a0d)',
    '#44337a': 'linear-gradient(135deg, #44337a, #6b46c1, #322659)',
    '#9b2c2c': 'linear-gradient(135deg, #9b2c2c, #c53030, #742a2a)',
    '#1a365d': 'linear-gradient(135deg, #1a365d, #2a4a7f, #0f2440)',
    '#744210': 'linear-gradient(135deg, #744210, #975a16, #553108)',
    '#285e61': 'linear-gradient(135deg, #285e61, #38807a, #1a4547)',
  };

  // ---- Initialize ----
  function init() {
    renderBooks(BOOKS_DATA);
    setupNavbar();
    setupFilters();
    setupModal();
    setupContactForm();
    setupScrollAnimations();
    animateStats();
    setCurrentYear();
  }

  // ---- Render Books ----
  function renderBooks(books) {
    bookGrid.innerHTML = '';

    if (books.length === 0) {
      bookGrid.innerHTML = '<p style="text-align:center;grid-column:1/-1;color:var(--color-text-muted);padding:60px 0;">No books found in this category.</p>';
      return;
    }

    books.forEach((book, index) => {
      const card = document.createElement('div');
      card.className = 'book-card fade-up';
      card.style.transitionDelay = `${index * 0.08}s`;

      const gradient = coverGradients[book.coverColor] || `linear-gradient(135deg, ${book.coverColor}, ${book.coverColor}dd)`;

      card.innerHTML = `
        <div class="book-cover" style="background: ${gradient}">
          <div class="book-cover-inner">
            <div class="book-cover-pattern"></div>
            <span class="book-cover-cross">✝</span>
            <div class="book-cover-title">${book.title}</div>
            <div class="book-cover-author">Romilton</div>
          </div>
        </div>
        <div class="book-info">
          <div class="book-category">${formatCategory(book.category)}</div>
          <h3 class="book-title">${book.titleEn}</h3>
          <p class="book-description">${book.descriptionEn}</p>
          <div class="book-actions">
            <button class="book-btn book-btn-primary" data-action="read" data-id="${book.id}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              Read
            </button>
            <button class="book-btn" data-action="download" data-id="${book.id}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download
            </button>
          </div>
        </div>
      `;

      bookGrid.appendChild(card);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.classList.add('visible');
        });
      });
    });
  }

  // ---- Category Formatting ----
  function formatCategory(cat) {
    const labels = {
      devotional: 'Devotional',
      'bible-study': 'Bible Study',
      inspirational: 'Inspirational',
      theology: 'Theology',
    };
    return labels[cat] || cat;
  }

  // ---- Navbar ----
  function setupNavbar() {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // ---- Filter ----
  function setupFilters() {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;
        const filtered =
          category === 'all'
            ? BOOKS_DATA
            : BOOKS_DATA.filter((b) => b.category === category);

        renderBooks(filtered);
      });
    });
  }

  // ---- Modal / Reader ----
  function setupModal() {
    document.addEventListener('click', (e) => {
      const readBtn = e.target.closest('[data-action="read"]');
      const downloadBtn = e.target.closest('[data-action="download"]');

      if (readBtn) {
        const bookId = parseInt(readBtn.dataset.id);
        openReader(bookId);
      }

      if (downloadBtn) {
        const bookId = parseInt(downloadBtn.dataset.id);
        downloadBook(bookId);
      }
    });

    modalClose.addEventListener('click', closeReader);
    readerModal.addEventListener('click', (e) => {
      if (e.target === readerModal) closeReader();
    });

    modalDownload.addEventListener('click', () => {
      if (currentBook) downloadBook(currentBook.id);
    });

    prevPage.addEventListener('click', () => navigatePage(-1));
    nextPage.addEventListener('click', () => navigatePage(1));

    document.addEventListener('keydown', (e) => {
      if (!readerModal.classList.contains('active')) return;
      if (e.key === 'Escape') closeReader();
      if (e.key === 'ArrowLeft') navigatePage(-1);
      if (e.key === 'ArrowRight') navigatePage(1);
    });
  }

  function openReader(bookId) {
    currentBook = BOOKS_DATA.find((b) => b.id === bookId);
    if (!currentBook) return;

    currentPage = 0;
    modalTitle.textContent = `${currentBook.title} — ${currentBook.titleEn}`;
    renderPage();
    readerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeReader() {
    readerModal.classList.remove('active');
    document.body.style.overflow = '';
    currentBook = null;
  }

  function renderPage() {
    if (!currentBook) return;

    const chapter = currentBook.content[currentPage];
    readerContent.innerHTML = `
      <h3>${chapter.title}</h3>
      ${chapter.text
        .split('\n\n')
        .map((p) => `<p>${p}</p>`)
        .join('')}
    `;

    const totalPages = currentBook.content.length;
    pageInfo.textContent = `Chapter ${currentPage + 1} of ${totalPages}`;
    prevPage.disabled = currentPage === 0;
    nextPage.disabled = currentPage >= totalPages - 1;

    modalBody.scrollTop = 0;
  }

  function navigatePage(direction) {
    if (!currentBook) return;
    const newPage = currentPage + direction;
    if (newPage < 0 || newPage >= currentBook.content.length) return;
    currentPage = newPage;
    renderPage();
  }

  // ---- Download ----
  function downloadBook(bookId) {
    const book = BOOKS_DATA.find((b) => b.id === bookId);
    if (!book) return;

    let textContent = `${book.title}\n${book.titleEn}\n`;
    textContent += `${'═'.repeat(50)}\n`;
    textContent += `Author: Pastor Romilton\n`;
    textContent += `Category: ${formatCategory(book.category)}\n`;
    textContent += `Pages: ${book.pages}\n`;
    textContent += `Year: ${book.year}\n`;
    textContent += `${'═'.repeat(50)}\n\n`;

    book.content.forEach((chapter) => {
      textContent += `${'─'.repeat(40)}\n`;
      textContent += `${chapter.title}\n`;
      textContent += `${'─'.repeat(40)}\n\n`;
      textContent += `${chapter.text}\n\n`;
    });

    textContent += `\n${'═'.repeat(50)}\n`;
    textContent += `© Pastor Romilton. All rights reserved.\n`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${book.titleEn.replace(/\s+/g, '_')}_Romilton.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(`Downloading "${book.titleEn}"...`);
  }

  // ---- Contact Form ----
  function setupContactForm() {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you! Your message has been sent.');
      contactForm.reset();
    });
  }

  // ---- Toast ----
  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // ---- Scroll Animations ----
  function setupScrollAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document
      .querySelectorAll(
        '.about-content, .about-image-wrapper, .section-header, .contact-info, .contact-form, .verse-quote'
      )
      .forEach((el) => {
        el.classList.add('fade-up');
        observer.observe(el);
      });
  }

  // ---- Animate Stats ----
  function animateStats() {
    const statsData = [
      { id: 'bookCount', target: 8, suffix: '+' },
      { id: 'readerCount', target: 5000, suffix: '+' },
      { id: 'yearCount', target: 15, suffix: '+' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            statsData.forEach(({ id, target, suffix }) => {
              const el = document.getElementById(id);
              animateNumber(el, target, suffix);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) observer.observe(statsSection);
  }

  function animateNumber(el, target, suffix) {
    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      if (target >= 1000) {
        el.textContent = Math.floor(current).toLocaleString() + suffix;
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, interval);
  }

  // ---- Current Year ----
  function setCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // ---- Run ----
  document.addEventListener('DOMContentLoaded', init);
})();
