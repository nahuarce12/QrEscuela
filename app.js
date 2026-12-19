(() => {
  const teachers = window.TEACHERS_DATA || [];
  const STORAGE_KEY_URL = 'qrlucia_base_url';
  const STORAGE_KEY_SURPRISE = 'qrlucia_surprise_mode';

  const params = new URLSearchParams(window.location.search);
  const teacherId = params.get('t');

  const adminView = document.getElementById('admin-view');
  const revealView = document.getElementById('reveal-view');

  if (teacherId !== null) {
    renderRevealView(teacherId.trim());
  } else {
    renderAdminView();
  }

  /**
   * Builds the unique URL for a given teacher ID.
   */
  function buildTeacherUrl(baseUrl, id) {
    const cleanBase = baseUrl.trim() || getDefaultBaseUrl();
    try {
      const url = new URL(cleanBase);
      url.searchParams.set('t', id);
      return url.toString();
    } catch {
      const sep = cleanBase.includes('?') ? '&' : '?';
      return `${cleanBase}${sep}t=${encodeURIComponent(id)}`;
    }
  }

  function getDefaultBaseUrl() {
    if (window.location.protocol === 'file:') {
      return 'https://tu-escuela.netlify.app/';
    }
    return `${window.location.origin}${window.location.pathname}`;
  }

  function generateQrSvg(text) {
    const qr = qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
  }

  /**
   * Returns the list of { grade, level, shift, color, accentBg } assignments for a teacher.
   */
  function getAssignments(teacher) {
    if (Array.isArray(teacher.assignments) && teacher.assignments.length > 0) {
      return teacher.assignments;
    }
    return [
      {
        grade: teacher.grade,
        shortGrade: teacher.shortGrade,
        level: teacher.level,
        shift: teacher.shift,
        color: teacher.color,
        accentBg: teacher.accentBg,
      },
    ];
  }

  /**
   * Renders the teacher's mobile reveal screen when scanning a QR code.
   */
  function renderRevealView(id) {
    adminView.hidden = true;
    revealView.hidden = false;

    const teacher = teachers.find((item) => item.id === id);

    if (!teacher) {
      revealView.innerHTML = `
        <article class="reveal-card reveal-card--error">
          <p class="reveal-eyebrow">Código no reconocido</p>
          <h1>Ups, no encontramos este QR</h1>
          <p class="reveal-message">
            Verificá que el enlace esté completo o consultá con la dirección de la escuela.
          </p>
        </article>
      `;
      return;
    }

    const displayName = teacher.displayLabel || teacher.name;
    const assignments = getAssignments(teacher);

    const assignmentsHtml = assignments
      .map((assignment) => {
        const teammates = teachers.filter(
          (item) =>
            item.id !== teacher.id &&
            getAssignments(item).some(
              (other) =>
                other.grade === assignment.grade && other.shift === assignment.shift
            )
        );

        const teammatesHtml =
          teammates.length > 0
            ? `
              <div class="reveal-team">
                <p class="reveal-team-label">Tu equipo de ${escapeHtml(assignment.grade)} (${escapeHtml(assignment.shift)})</p>
                <ul class="reveal-team-list">
                  ${teammates
                    .map((mate) => `<li>${escapeHtml(mate.displayLabel || mate.name)}</li>`)
                    .join('')}
                </ul>
              </div>
            `
            : '';

        return `
          <section
            class="reveal-assignment"
            style="--grade-color: ${assignment.color}; --grade-accent: ${assignment.accentBg};"
          >
            <p class="reveal-assignment-level">${escapeHtml(assignment.level)} · ${escapeHtml(assignment.shift)}</p>
            <div class="reveal-grade-box">
              <span class="reveal-grade">${escapeHtml(assignment.grade)}</span>
            </div>
            ${teammatesHtml}
          </section>
        `;
      })
      .join('');

    const titleGrades = assignments.map((a) => `${a.grade} (${a.shift})`).join(' · ');
    const subtitleText =
      assignments.length > 1 ? 'Este año tenés dos turnos asignados:' : 'Este año te toca:';
    const eyebrowText =
      assignments.length === 1
        ? `${assignments[0].level} · ${assignments[0].shift}`
        : `${teacher.level} · ${teacher.shift}`;

    document.title = `¡Sorpresa para ${displayName}!`;

    revealView.innerHTML = `
      <div class="confetti-layer" id="confetti-layer" aria-hidden="true"></div>
      <article
        class="reveal-card is-locked"
        style="--grade-color: ${teacher.color}; --grade-accent: ${teacher.accentBg};"
      >
        <div class="reveal-cover" id="reveal-cover">
          <div class="reveal-gift-wrap" aria-hidden="true">
            <span class="reveal-sparkle reveal-sparkle--1">✨</span>
            <span class="reveal-sparkle reveal-sparkle--2">⭐</span>
            <span class="reveal-sparkle reveal-sparkle--3">✨</span>
            <div class="reveal-gift-icon">🎁</div>
          </div>
          <p class="reveal-eyebrow">${escapeHtml(eyebrowText)}</p>
          <h1 class="reveal-name">¡Hola, ${escapeHtml(displayName)}!</h1>
          <p class="reveal-subtitle">¿Lista para descubrir qué grado te toca este año?</p>
          <button type="button" id="reveal-trigger-btn" class="btn btn-reveal">
            ¡Descubrir mi grado!
          </button>
        </div>

        <div class="reveal-content" id="reveal-content" hidden>
          <div class="reveal-badge-icon" aria-hidden="true">🎉</div>
          <h1 class="reveal-name">¡Hola, ${escapeHtml(displayName)}!</h1>
          <p class="reveal-subtitle">${subtitleText}</p>
          <div class="reveal-assignments-list">
            ${assignmentsHtml}
          </div>
          <p class="reveal-wish">¡Te deseamos un excelente ciclo lectivo!</p>
        </div>
      </article>
    `;

    const cardEl = revealView.querySelector('.reveal-card');
    const coverEl = document.getElementById('reveal-cover');
    const contentEl = document.getElementById('reveal-content');
    const triggerBtn = document.getElementById('reveal-trigger-btn');
    const confettiLayer = document.getElementById('confetti-layer');

    triggerBtn.addEventListener('click', () => {
      triggerBtn.disabled = true;
      document.title = `${displayName} — ${titleGrades}`;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        coverEl.hidden = true;
        contentEl.hidden = false;
        cardEl.classList.remove('is-locked');
        cardEl.classList.add('is-revealed');
        return;
      }

      coverEl.classList.add('is-opening');

      setTimeout(() => {
        coverEl.hidden = true;
        contentEl.hidden = false;
        cardEl.classList.remove('is-locked');
        cardEl.classList.add('is-revealed');
        launchConfetti(confettiLayer, teacher.color);
      }, 280);
    });
  }

  /**
   * Spawns a lightweight CSS-animated confetti burst for the grade reveal.
   */
  function launchConfetti(container, primaryColor) {
    if (!container) return;
    container.innerHTML = '';

    const palette = [primaryColor, '#f59e0b', '#e07a5f', '#3d8b7d', '#3b7dd8', '#ec4899', '#fbbf24'];
    const count = 48;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';

      const color = palette[i % palette.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const distance = 90 + Math.random() * 190;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - (80 + Math.random() * 110);
      const rot = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 480);
      const delay = Math.random() * 0.12;
      const duration = 1.15 + Math.random() * 0.65;
      const size = 7 + Math.random() * 7;

      piece.style.setProperty('--c-color', color);
      piece.style.setProperty('--c-tx', `${tx.toFixed(1)}px`);
      piece.style.setProperty('--c-ty', `${ty.toFixed(1)}px`);
      piece.style.setProperty('--c-rot', `${rot.toFixed(0)}deg`);
      piece.style.setProperty('--c-delay', `${delay.toFixed(2)}s`);
      piece.style.setProperty('--c-dur', `${duration.toFixed(2)}s`);
      piece.style.width = `${size.toFixed(1)}px`;
      piece.style.height = `${(size * (Math.random() > 0.4 ? 0.55 : 1)).toFixed(1)}px`;
      if (Math.random() > 0.7) {
        piece.style.borderRadius = '50%';
      }

      container.appendChild(piece);
    }

    setTimeout(() => {
      container.innerHTML = '';
    }, 2300);
  }

  /**
   * Renders the organizer view with URL configuration, filters, and printable QR cards.
   */
  function renderAdminView() {
    revealView.hidden = true;
    adminView.hidden = false;

    const baseUrlInput = document.getElementById('base-url-input');
    const resetUrlBtn = document.getElementById('reset-url-btn');
    const fileProtocolWarning = document.getElementById('file-warning');
    const searchInput = document.getElementById('search-input');
    const shiftFilter = document.getElementById('shift-filter');
    const gradeFilter = document.getElementById('grade-filter');
    const surpriseToggle = document.getElementById('surprise-toggle');
    const printBtn = document.getElementById('print-btn');
    const qrGrid = document.getElementById('qr-grid');
    const countBadge = document.getElementById('teacher-count');

    if (window.location.protocol === 'file:') {
      fileProtocolWarning.hidden = false;
    }

    const savedUrl = localStorage.getItem(STORAGE_KEY_URL);
    baseUrlInput.value = savedUrl || getDefaultBaseUrl();

    const savedSurprise = localStorage.getItem(STORAGE_KEY_SURPRISE);
    surpriseToggle.checked = savedSurprise === null ? true : savedSurprise === 'true';

    populateGradeFilter(gradeFilter);

    function updateCards() {
      const currentBaseUrl = baseUrlInput.value.trim() || getDefaultBaseUrl();
      const query = searchInput.value.trim().toLowerCase();
      const selectedShift = shiftFilter.value;
      const selectedGrade = gradeFilter.value;
      const surpriseMode = surpriseToggle.checked;

      qrGrid.classList.toggle('is-surprise-mode', surpriseMode);

      const filtered = teachers.filter((teacher) => {
        const assignments = getAssignments(teacher);
        const matchesShift =
          selectedShift === 'all' ||
          assignments.some((assignment) => assignment.shift === selectedShift);
        const matchesGrade =
          selectedGrade === 'all' ||
          assignments.some((assignment) => assignment.grade === selectedGrade);
        const assignmentText = assignments
          .map((a) => `${a.grade} ${a.shift} ${a.level}`)
          .join(' ');
        const searchable = `${teacher.name} ${teacher.displayLabel || ''} ${assignmentText}`.toLowerCase();
        const matchesQuery = !query || searchable.includes(query);
        return matchesShift && matchesGrade && matchesQuery;
      });

      countBadge.textContent = `${filtered.length} de ${teachers.length} docentes`;

      if (filtered.length === 0) {
        qrGrid.innerHTML = `
          <p class="empty-state">No hay docentes que coincidan con tu búsqueda.</p>
        `;
        return;
      }

      qrGrid.innerHTML = '';

      for (const teacher of filtered) {
        const targetUrl = buildTeacherUrl(currentBaseUrl, teacher.id);
        const svgMarkup = generateQrSvg(targetUrl);
        const displayName = teacher.displayLabel || teacher.name;

        const card = document.createElement('article');
        card.className = 'qr-card';
        card.style.setProperty('--grade-color', teacher.color);
        card.style.setProperty('--grade-accent', teacher.accentBg);

        card.innerHTML = `
          <div class="qr-svg-wrap" aria-label="Código QR para ${escapeHtml(displayName)}">
            ${svgMarkup}
          </div>
          <hgroup class="qr-header">
            <h3>${escapeHtml(displayName)}</h3>
            <p class="qr-shift-label">${escapeHtml(teacher.shift)}</p>
            <p class="qr-grade-label">${escapeHtml(teacher.grade)} · ${escapeHtml(teacher.level)}</p>
          </hgroup>
          <p class="qr-hint">Escaneá este QR para descubrir tu grado</p>
          <footer class="qr-actions">
            <a class="btn btn-secondary" href="?t=${encodeURIComponent(teacher.id)}" target="_blank" rel="noopener">
              Probar
            </a>
            <button type="button" class="btn btn-secondary" data-action="copy">
              Copiar link
            </button>
            <button type="button" class="btn btn-primary" data-action="download">
              Descargar SVG
            </button>
          </footer>
        `;

        const copyBtn = card.querySelector('[data-action="copy"]');
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(targetUrl);
            copyBtn.textContent = '¡Copiado!';
            setTimeout(() => {
              copyBtn.textContent = 'Copiar link';
            }, 1600);
          } catch {
            window.prompt('Copiá este enlace:', targetUrl);
          }
        });

        const downloadBtn = card.querySelector('[data-action="download"]');
        downloadBtn.addEventListener('click', () => {
          downloadSvg(svgMarkup, `qr-${teacher.id}.svg`);
        });

        qrGrid.appendChild(card);
      }
    }

    baseUrlInput.addEventListener('input', () => {
      localStorage.setItem(STORAGE_KEY_URL, baseUrlInput.value);
      updateCards();
    });

    resetUrlBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY_URL);
      baseUrlInput.value = getDefaultBaseUrl();
      updateCards();
    });

    searchInput.addEventListener('input', updateCards);
    shiftFilter.addEventListener('change', updateCards);
    gradeFilter.addEventListener('change', updateCards);

    surpriseToggle.addEventListener('change', () => {
      localStorage.setItem(STORAGE_KEY_SURPRISE, String(surpriseToggle.checked));
      updateCards();
    });

    printBtn.addEventListener('click', () => {
      window.print();
    });

    updateCards();
  }

  function populateGradeFilter(selectEl) {
    const seen = new Set();
    for (const teacher of teachers) {
      for (const assignment of getAssignments(teacher)) {
        if (!seen.has(assignment.grade)) {
          seen.add(assignment.grade);
          const option = document.createElement('option');
          option.value = assignment.grade;
          option.textContent = `${assignment.grade} (${assignment.level})`;
          selectEl.appendChild(option);
        }
      }
    }
  }

  function downloadSvg(svgMarkup, filename) {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
