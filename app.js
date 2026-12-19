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
              <span class="reveal-shift">${escapeHtml(assignment.shift)}</span>
            </div>
            ${teammatesHtml}
          </section>
        `;
      })
      .join('');

    const titleGrades = assignments.map((a) => `${a.grade} (${a.shift})`).join(' · ');
    const subtitleText =
      assignments.length > 1 ? 'Este año tenés dos turnos asignados:' : 'Este año te toca:';

    document.title = `${displayName} — ${titleGrades}`;

    revealView.innerHTML = `
      <article
        class="reveal-card"
        style="--grade-color: ${teacher.color}; --grade-accent: ${teacher.accentBg};"
      >
        <div class="reveal-badge-icon" aria-hidden="true">🎓</div>
        <h1 class="reveal-name">¡Hola, ${escapeHtml(displayName)}!</h1>
        <p class="reveal-subtitle">${subtitleText}</p>
        <div class="reveal-assignments-list">
          ${assignmentsHtml}
        </div>
        <p class="reveal-wish">¡Te deseamos un excelente ciclo lectivo!</p>
      </article>
    `;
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
