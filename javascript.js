document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  const ctaButtons = document.querySelectorAll('button.cta-btn[data-target]');
  const detailsElements = document.querySelectorAll('details');
  const closeLibraryBtn = document.getElementById('closeLibraryBtn');
  const pageRefreshBtn = document.getElementById('pageRefreshBtn');
  const searchInput = document.getElementById('booksSearchInput');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  const STAGES_ORDER = ['اول مهني', 'ثاني مهني', 'ثالث مهني'];
  const STAGE_LABELS = {
    'اول مهني': 'المرحلة الأولى',
    'ثاني مهني': 'المرحلة الثانية',
    'ثالث مهني': 'المرحلة الثالثة'
  };
  const DEPARTMENTS_BY_INDEX = ['تجميع وصيانة الحاسوب', 'الامن السيبراني'];

  let currentDept = '';
  let currentStage = null;

  function normalizeArabic(text = '') {
    return String(text)
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function escapeHtml(text = '') {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHttpsUrl(url = '') {
    try {
      const parsed = new URL(String(url).trim(), window.location.origin);
      return parsed.protocol === 'https:' ? parsed.href : '#';
    } catch {
      return '#';
    }
  }

  function formatDepartmentLabel(dept) {
    const norm = normalizeArabic(dept);
    if (norm === normalizeArabic('الأمن السيبراني')) return 'الأمن السيبراني';
    if (norm === normalizeArabic('تجميع وصيانة الحاسوب')) return 'تجميع وصيانة الحاسوب';
    return dept;
  }

  function formatBooksCount(count) {
    if (count === 1) return 'كتاب واحد';
    if (count === 2) return 'كتابان';
    if (count >= 3 && count <= 10) return `${count} كتب`;
    return `${count} كتاب`;
  }

  function enterLibraryMode() {
    document.body.classList.add('library-mode');
    window.scrollTo({ top: 0, behavior: scrollBehavior });
  }

  function exitLibraryMode() {
    document.body.classList.remove('library-mode');
    currentStage = null;
    if (searchInput) searchInput.value = '';
    const libraryBox = document.getElementById('books-library');
    if (libraryBox) libraryBox.style.display = 'none';
    window.scrollTo({ top: 0, behavior: scrollBehavior });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      exitLibraryMode();
      const id = this.getAttribute('href').substring(1);
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
    });
  });

  ctaButtons.forEach((button, index) => {
    button.addEventListener('click', function (e) {
      e.preventDefault();
      const libraryBox = document.getElementById('books-library');
      if (!libraryBox) return;

      if (typeof booksData === 'undefined') {
        libraryBox.style.display = 'block';
        enterLibraryMode();
        const container = document.getElementById('libraryContainer');
        if (container) {
          container.innerHTML = '<p>تعذر تحميل بيانات الكتب (books-data.js). تأكد من وجود الملف وربطه.</p>';
        }
        return;
      }

      const card = button.closest('.card');
      const headingText = card ? card.querySelector('h3')?.textContent || '' : '';
      const targetAttr = button.getAttribute('data-target') || '';
      const combined = `${headingText} ${targetAttr}`;

      if (normalizeArabic(combined).includes('الامن السيبراني') || combined.includes('cyber')) {
        currentDept = 'الامن السيبراني';
      } else if (combined.includes('تجميع وصيانة الحاسوب') || combined.includes('hardware') || combined.includes('pc')) {
        currentDept = 'تجميع وصيانة الحاسوب';
      } else {
        currentDept = DEPARTMENTS_BY_INDEX[index] || 'الامن السيبراني';
      }

      currentStage = null;
      if (searchInput) searchInput.value = '';
      libraryBox.style.display = 'block';
      enterLibraryMode();
      renderBooksView();
    });
  });

  if (closeLibraryBtn) {
    closeLibraryBtn.textContent = '← رجوع للأقسام';
    closeLibraryBtn.addEventListener('click', exitLibraryMode);
  }

  if (pageRefreshBtn) {
    pageRefreshBtn.addEventListener('click', () => {
      pageRefreshBtn.disabled = true;
      pageRefreshBtn.textContent = '↻ جارٍ التحديث...';
      window.location.reload();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (currentStage) renderBooksView();
    });
  }

  detailsElements.forEach(details => {
    details.addEventListener('toggle', function () {
      if (this.open) {
        setTimeout(() => {
          this.scrollIntoView({ behavior: scrollBehavior, block: 'nearest' });
        }, 100);
      }
    });
  });

  function ensureFilterBar(toolbarEl, searchWrapEl) {
    let filterBar = document.getElementById('booksFilterBar');
    if (!filterBar) {
      filterBar = document.createElement('div');
      filterBar.id = 'booksFilterBar';
      filterBar.className = 'library-filter-bar';
      filterBar.innerHTML = `
        <button type="button" class="filter-chip active" data-track="all">الكل</button>
        <span id="booksCountBadge" class="library-count-badge"></span>
      `;
      if (searchWrapEl && searchWrapEl.parentNode) {
        searchWrapEl.insertAdjacentElement('afterend', filterBar);
      } else if (toolbarEl) {
        toolbarEl.appendChild(filterBar);
      }

      filterBar.querySelectorAll('.filter-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          renderBooksView();
        });
      });
    }
    return filterBar;
  }

  function renderBooksView() {
    const container = document.getElementById('libraryContainer');
    const title = document.getElementById('libraryTitle');
    const backBtn = document.getElementById('backToStagesBtn');
    const breadcrumb = document.getElementById('libraryBreadcrumb');
    const searchWrap = document.getElementById('booksSearchWrap');
    const toolbar = document.querySelector('.library-toolbar');

    if (!container || typeof booksData === 'undefined') return;

    const deptLabel = formatDepartmentLabel(currentDept);
    const normalizedDept = normalizeArabic(currentDept);
    const filterBar = ensureFilterBar(toolbar, searchWrap);

    if (!currentStage) {
      if (backBtn) {
        backBtn.style.display = 'none';
        backBtn.onclick = null;
      }
      if (searchWrap) searchWrap.style.display = 'none';
      if (filterBar) filterBar.style.display = 'none';
      if (searchInput) searchInput.value = '';
      if (breadcrumb) breadcrumb.textContent = deptLabel;
      if (title) title.textContent = `كتب قسم ${deptLabel}`;

      container.innerHTML = STAGES_ORDER.map(stage => {
        const count = booksData.filter(
          book => normalizeArabic(book.department) === normalizedDept && book.stage === stage
        ).length;
        const isMinisterial = stage === 'ثالث مهني';
        const stageLabel = STAGE_LABELS[stage] || stage;

        return `
          <button type="button" class="stage-card ${isMinisterial ? 'stage-ministerial' : ''}" data-stage="${escapeHtml(stage)}">
            ${isMinisterial ? '<span class="ministerial-badge">مرحلة وزارية</span>' : ''}
            <span>${escapeHtml(stageLabel)}</span>
            <small>${escapeHtml(formatBooksCount(count))}</small>
          </button>
        `;
      }).join('');

      container.querySelectorAll('.stage-card').forEach(cardBtn => {
        cardBtn.addEventListener('click', () => {
          currentStage = cardBtn.getAttribute('data-stage');
          if (searchInput) searchInput.value = '';
          renderBooksView();
          window.scrollTo({ top: 0, behavior: scrollBehavior });
        });
      });
      return;
    }

    if (backBtn) {
      backBtn.style.display = 'inline-flex';
      backBtn.style.alignItems = 'center';
      backBtn.style.gap = '6px';
      backBtn.innerHTML = '<span aria-hidden="true">→</span> رجوع للمراحل';
      backBtn.onclick = () => {
        currentStage = null;
        if (searchInput) searchInput.value = '';
        renderBooksView();
        window.scrollTo({ top: 0, behavior: scrollBehavior });
      };
    }

    if (searchWrap) searchWrap.style.display = 'block';
    if (filterBar) filterBar.style.display = 'flex';

    const stageBooks = booksData.filter(
      book => normalizeArabic(book.department) === normalizedDept && book.stage === currentStage
    );

    const stageLabel = STAGE_LABELS[currentStage] || currentStage;
    if (searchInput) {
      searchInput.placeholder = `ابحث في كتب ${deptLabel} — ${stageLabel}...`;
    }

    const isMinisterial = currentStage === 'ثالث مهني';
    if (breadcrumb) {
      breadcrumb.textContent = isMinisterial
        ? `${deptLabel} ← ${stageLabel} (وزاري)`
        : `${deptLabel} ← ${stageLabel}`;
    }
    if (title) title.textContent = `${deptLabel} — ${stageLabel}`;

    const query = normalizeArabic(searchInput?.value || '');
    const filtered = stageBooks.filter(book =>
      !query || normalizeArabic(book.title).includes(query)
    );

    const countBadge = document.getElementById('booksCountBadge');
    if (countBadge) {
      countBadge.textContent = `عرض ${filtered.length} من ${stageBooks.length} كتاب`;
    }

    const bannerHtml = isMinisterial
      ? `<div class="ministerial-banner">مناهج ${escapeHtml(stageLabel)} الوزارية لقسم ${escapeHtml(deptLabel)} — راجع التحديثات والأسئلة الوزارية المعتمدة.</div>`
      : '';

    if (!filtered.length) {
      container.innerHTML = `${bannerHtml}<p>لا توجد كتب مطابقة للبحث حالياً.</p>`;
      return;
    }

    container.innerHTML = bannerHtml + filtered.map(book => {
      const rawView = typeof toDriveView === 'function' ? toDriveView(book.url) : book.url;
      const rawDownload = typeof toDriveDownload === 'function' ? toDriveDownload(book.url) : book.url;
      const viewUrl = safeHttpsUrl(rawView);
      const downloadUrl = safeHttpsUrl(rawDownload);

      return `
        <div class="book-card">
          <div class="book-card-head">
            <strong>${escapeHtml(book.title)}</strong>
          </div>
          <div class="book-card-actions">
            <a href="${escapeHtml(viewUrl)}" target="_blank" rel="noopener noreferrer">فتح</a>
            <a href="${escapeHtml(downloadUrl)}" target="_blank" rel="noopener noreferrer">تحميل</a>
          </div>
        </div>
      `;
    }).join('');
  }

  // ===== تفعيل الظهور التدريجي أثناء التمرير =====
  const revealElements = document.querySelectorAll('header, section:not(.hero-banner), .card, details, footer');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  // ===== عداد الأرقام التدريجي =====
  const counters = document.querySelectorAll('.counter');

  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = Number(el.getAttribute('data-target') || 0);
    const suffix = el.getAttribute('data-suffix') || '';

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(update);
  }

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  if (counters.length) {
    counters.forEach(counter => {
      if (isInViewport(counter)) animateCounter(counter);
    });

    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05 });

      counters.forEach(counter => {
        if (counter.dataset.animated !== 'true') {
          counterObserver.observe(counter);
        }
      });
    } else {
      counters.forEach(animateCounter);
    }
  }
});