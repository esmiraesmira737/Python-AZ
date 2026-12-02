/**
 * PyAz Akademiya — Əsas Tətbiq Məntiqi
 */
(function () {
  const STORAGE_KEY = 'pyaz_akademiya_state_v1';

  const defaultState = {
    theme: 'light',
    route: 'dashboard',
    activeLessonByModule: {
      'modul-1': 'm1-l1',
      'modul-2': 'm2-l1',
      'modul-3': 'm3-l1',
      'modul-4': 'm4-l1'
    },
    completedLessons: [],
    quizAnswers: {}, // { [questionId]: { selected, isCorrect } }
    solvedSituations: []
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        activeLessonByModule: {
          ...defaultState.activeLessonByModule,
          ...(parsed.activeLessonByModule || {})
        }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage əlçatan deyilsə, səssiz davam et
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // Mövzu (Dark / Light)
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  }

  // =========================================================================
  // Tərəqqi (Progress) Hesablanması
  // =========================================================================
  function getTotalLessonsCount() {
    return window.CURRICULUM_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
  }

  function updateProgressUI() {
    const totalLessons = getTotalLessonsCount();
    const totalQuiz = window.QUIZ_QUESTIONS.length;
    const totalSit = window.SITUATION_TASKS.length;
    const totalUnits = totalLessons + totalQuiz + totalSit;

    const doneLessons = state.completedLessons.length;
    const doneQuiz = Object.values(state.quizAnswers).filter((a) => a.isCorrect).length;
    const doneSit = state.solvedSituations.length;
    const doneUnits = doneLessons + doneQuiz + doneSit;

    const pct = totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;

    const textEl = document.getElementById('globalProgressText');
    const fillEl = document.getElementById('globalProgressFill');
    if (textEl) textEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';

    // Modul status işarələri
    window.CURRICULUM_MODULES.forEach((mod) => {
      const el = document.querySelector(`[data-status-for="${mod.id}"]`);
      if (!el) return;
      const allDone = mod.lessons.every((l) => state.completedLessons.includes(l.id));
      el.textContent = allDone ? '✓' : '';
    });
  }

  // =========================================================================
  // Sürətli Kod Meydançası (Drawer)
  // =========================================================================
  const drawer = document.getElementById('playgroundDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCode = document.getElementById('drawerCodeInput');
  const drawerStdin = document.getElementById('drawerStdinInput');
  const drawerConsole = document.getElementById('drawerConsoleOutput');

  function openPlaygroundDrawer(code, stdin = '', autoRun = false) {
    if (typeof code === 'string') {
      drawerCode.value = code;
      drawerStdin.value = stdin || '';
      drawerConsole.textContent = 'Kodu icra etmək üçün "▶ İcra Et" düyməsini sıxın...';
      drawerConsole.className = 'console-output';
    }
    drawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    if (autoRun) {
      runDrawerCode();
    }
  }

  function closePlaygroundDrawer() {
    drawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
  }

  async function runCodeIntoConsole(code, stdin, consoleEl) {
    consoleEl.className = 'console-output';
    consoleEl.textContent = 'İcra olunur...';
    const res = await window.PyRunner.run(code, stdin);

    if (res.ok) {
      consoleEl.textContent = res.output || '(Proqram heç nə çap etmədi)';
    } else {
      consoleEl.innerHTML =
        (res.output ? escapeHtml(res.output) + '\n' : '') +
        `<span class="console-error">${escapeHtml(res.error)}</span>` +
        (res.hint ? `<div class="console-hint">💡 ${escapeHtml(res.hint)}</div>` : '');
    }
  }

  function runDrawerCode() {
    runCodeIntoConsole(drawerCode.value, drawerStdin.value, drawerConsole);
  }

  // =========================================================================
  // Naviqasiya və Marşrutlaşdırma
  // =========================================================================
  function navigate(route) {
    state.route = route;
    saveState();

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === route);
    });

    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');

    renderRoute();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setBreadcrumb(text) {
    const el = document.getElementById('topbarBreadcrumb');
    if (el) el.textContent = text;
  }

  function renderRoute() {
    const main = document.getElementById('mainContent');
    const r = state.route;

    if (r === 'dashboard') {
      setBreadcrumb('Ana Səhifə');
      renderDashboard(main);
    } else if (r === 'playground') {
      setBreadcrumb('İnteraktiv Kod Meydançası');
      renderFullPlayground(main);
    } else if (r === 'cheatsheet') {
      setBreadcrumb('Yaddaş Vərəqi');
      renderCheatSheet(main);
    } else if (r === 'quiz') {
      setBreadcrumb('DİM Test Tapşırıqları');
      renderQuiz(main);
    } else if (r === 'situations') {
      setBreadcrumb('DİM Situasiya Məsələləri');
      renderSituations(main);
    } else if (r.startsWith('modul-')) {
      const mod = window.CURRICULUM_MODULES.find((m) => m.id === r);
      if (mod) {
        setBreadcrumb(mod.title);
        renderModule(main, mod);
      } else {
        renderDashboard(main);
      }
    } else {
      renderDashboard(main);
    }

    updateProgressUI();
  }

  // =========================================================================
  // 1. Ana Səhifə (Dashboard)
  // =========================================================================
  function renderDashboard(container) {
    const totalLessons = getTotalLessonsCount();
    const doneLessons = state.completedLessons.length;
    const correctQuiz = Object.values(state.quizAnswers).filter((a) => a.isCorrect).length;
    const solvedSit = state.solvedSituations.length;

    container.innerHTML = `
      <div class="page-header">
        <div class="page-badge">🇦🇿 11-ci Sinif İnformatika &amp; DİM Abituriyent Hazırlığı</div>
        <h1 class="page-title">Python Proqramlaşdırma Akademiyasına Xoş Gəlmisiniz</h1>
        <p class="page-desc">
          Azərbaycan məktəb dərsliyi və Dövlət İmtahan Mərkəzinin (DİM) qəbul proqramına tam uyğun nəzəriyyə,
          brauzerdaxili Python icra mühiti, dəyişən izləmə cədvəlləri və situasiya məsələləri.
        </p>
      </div>

      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-value">${doneLessons} / ${totalLessons}</div>
          <div class="stat-label">Tamamlanan Dərslər</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${correctQuiz} / ${window.QUIZ_QUESTIONS.length}</div>
          <div class="stat-label">Düzgün DİM Testləri</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${solvedSit} / ${window.SITUATION_TASKS.length}</div>
          <div class="stat-label">Həll Edilən Situasiyalar</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">100%</div>
          <div class="stat-label">Brauzer İcra Dəstəyi</div>
        </div>
      </div>

      <h2 style="margin: 0 0 14px; font-size: 20px;">Tədris Modulları</h2>
      <div class="grid-2">
        ${window.CURRICULUM_MODULES.map((mod) => {
          const completedInMod = mod.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
          const allDone = completedInMod === mod.lessons.length;
          return `
            <div class="card module-card" data-nav="${mod.id}">
              <div>
                <div class="module-card-top">
                  <span class="pill ${allDone ? 'pill-success' : ''}">Modul ${mod.number}</span>
                  <span class="muted-text">${completedInMod} / ${mod.lessons.length} dərs</span>
                </div>
                <h3 class="card-title">${escapeHtml(mod.shortTitle)}</h3>
                <p class="muted-text" style="font-size: 13.5px; line-height: 1.5;">${escapeHtml(mod.description)}</p>
              </div>
              <div style="margin-top: 16px;">
                <button class="btn btn-outline btn-sm">Dərslərə Keç →</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <h2 style="margin: 24px 0 14px; font-size: 20px;">İmtahan Hazırlığı və Alətlər</h2>
      <div class="grid-3">
        <div class="card module-card" data-nav="quiz">
          <div>
            <div class="module-card-top"><span class="pill pill-warning">28 Sual</span></div>
            <h3 class="card-title">📝 DİM Test Tapşırıqları</h3>
            <p class="muted-text">Kodun çıxışını tapma, xəta aşkarlama və dövrlərin izlənməsi.</p>
          </div>
          <div style="margin-top: 14px;"><button class="btn btn-primary btn-sm">Testə Başla</button></div>
        </div>

        <div class="card module-card" data-nav="situations">
          <div>
            <div class="module-card-top"><span class="pill">5 Situasiya</span></div>
            <h3 class="card-title">🧩 Situasiya Məsələləri</h3>
            <p class="muted-text">3 alt-suallı real DİM situasiyaları və avtomatik kod yoxlayıcı.</p>
          </div>
          <div style="margin-top: 14px;"><button class="btn btn-primary btn-sm">Məsələlərə Bax</button></div>
        </div>

        <div class="card module-card" data-nav="cheatsheet">
          <div>
            <div class="module-card-top"><span class="pill pill-success">Sürətli Təkrar</span></div>
            <h3 class="card-title">📋 Yaddaş Vərəqi</h3>
            <p class="muted-text">Bütün sətir, siyahı metodları, funksiyalar və escape simvolları.</p>
          </div>
          <div style="margin-top: 14px;"><button class="btn btn-outline btn-sm">Cədvəli Aç</button></div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-nav]').forEach((card) => {
      card.addEventListener('click', () => navigate(card.dataset.nav));
    });
  }

  // =========================================================================
  // 2. Modullar və Dərslər
  // =========================================================================
  function renderModule(container, mod) {
    const activeLessonId = state.activeLessonByModule[mod.id] || mod.lessons[0].id;
    const lesson = mod.lessons.find((l) => l.id === activeLessonId) || mod.lessons[0];
    const isCompleted = state.completedLessons.includes(lesson.id);

    container.innerHTML = `
      <div class="page-header">
        <div class="page-badge">Modul ${mod.number}</div>
        <h1 class="page-title">${escapeHtml(mod.title)}</h1>
        <p class="page-desc">${escapeHtml(mod.description)}</p>
      </div>

      <div class="lesson-tabs">
        ${mod.lessons.map((l, idx) => {
          const done = state.completedLessons.includes(l.id);
          return `
            <button class="tab-btn ${l.id === lesson.id ? 'active' : ''}" data-lesson-id="${l.id}">
              ${done ? '✓ ' : ''}${escapeHtml(l.title)}
            </button>
          `;
        }).join('')}
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
          <div>
            <h2 style="margin:0 0 4px; font-size:21px;">${escapeHtml(lesson.title)}</h2>
            <p class="muted-text">${escapeHtml(lesson.summary)}</p>
          </div>
          <button class="btn ${isCompleted ? 'btn-success' : 'btn-outline'} btn-sm" id="toggleLessonDoneBtn">
            ${isCompleted ? '✓ Dərs Tamamlanıb' : 'Tamamlandı Kimi İşarələ'}
          </button>
        </div>

        <div class="lesson-body">
          ${lesson.blocks.map((block, bIdx) => renderBlock(block, bIdx)).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-lesson-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeLessonByModule[mod.id] = btn.dataset.lessonId;
        saveState();
        renderModule(container, mod);
      });
    });

    document.getElementById('toggleLessonDoneBtn').addEventListener('click', () => {
      if (state.completedLessons.includes(lesson.id)) {
        state.completedLessons = state.completedLessons.filter((id) => id !== lesson.id);
      } else {
        state.completedLessons.push(lesson.id);
      }
      saveState();
      updateProgressUI();
      renderModule(container, mod);
    });

    container.querySelectorAll('.run-example-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.blockIndex);
        const block = lesson.blocks[idx];
        openPlaygroundDrawer(block.code, block.stdin || '', true);
      });
    });
  }

  function renderBlock(block, bIdx) {
    if (block.type === 'text') {
      return `<div class="lesson-text">${block.html}</div>`;
    }
    if (block.type === 'callout') {
      return `<div class="callout ${block.variant || ''}">${block.html}</div>`;
    }
    if (block.type === 'table') {
      return `
        <div class="table-wrap">
          <table>
            <thead><tr>${block.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>
              ${block.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
    if (block.type === 'trace') {
      return `
        <div style="margin: 16px 0;">
          <div style="font-weight:700; font-size:14px; margin-bottom:6px;">📊 ${escapeHtml(block.title)}</div>
          <div class="table-wrap">
            <table class="trace-table">
              <thead><tr>${block.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>
                ${block.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (block.type === 'svg') {
      return `
        <div style="margin: 16px 0;">
          <div class="flowchart-box">${block.svg}</div>
          ${block.caption ? `<p class="muted-text" style="text-align:center;">${escapeHtml(block.caption)}</p>` : ''}
        </div>
      `;
    }
    if (block.type === 'code') {
      return `
        <div class="code-example">
          <div class="code-example-header">
            <span>🐍 ${escapeHtml(block.title || 'Python Nümunəsi')}</span>
            <button class="btn btn-primary btn-xs run-example-btn" data-block-index="${bIdx}">▶ Meydançada Sına</button>
          </div>
          <pre><code>${escapeHtml(block.code)}</code></pre>
        </div>
      `;
    }
    return '';
  }

  // =========================================================================
  // 3. Tam Ekran Kod Meydançası
  // =========================================================================
  function renderFullPlayground(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-badge">💻 Real-vaxt Python İcra Mühiti</div>
        <h1 class="page-title">İnteraktiv Python Kod Meydançası</h1>
        <p class="page-desc">Heç bir proqram yükləmədən Python kodlarınızı yazın, <code>input()</code> dəyərlərini verin və nəticəni dərhal yoxlayın.</p>
      </div>

      <div class="playground-box">
        <div class="editor-toolbar">
          <span class="editor-lang-tag">Python 3 — Baş Redaktor</span>
          <div class="editor-actions">
            <button class="btn btn-ghost btn-xs" id="fullPgSampleBtn">Nümunə Yüklə</button>
            <button class="btn btn-ghost btn-xs" id="fullPgClearBtn">Təmizlə</button>
            <button class="btn btn-primary btn-sm" id="fullPgRunBtn">▶ Kodu İcra Et</button>
          </div>
        </div>
        <textarea id="fullPgCode" class="code-textarea" style="min-height: 280px;" spellcheck="false"># Salam! Burada istənilən Python kodunu yaza bilərsiniz.
ad = input("Adınız: ")
bal = int(input("Hədəf balınız: "))
print(f"Uğurlar, {ad}! Hədəfiniz: {bal} bal.")
</textarea>
        <div class="stdin-box">
          <label for="fullPgStdin">Giriş verilənləri (<code>input()</code> üçün, hər sətirdə bir dəyər):</label>
          <textarea id="fullPgStdin" class="stdin-textarea" rows="3">Nigar
680</textarea>
        </div>
        <div class="console-box">
          <div class="console-header">
            <span>Konsol Çıxışı</span>
            <button class="btn-link" id="fullPgClearConsoleBtn">Təmizlə</button>
          </div>
          <pre id="fullPgConsole" class="console-output">Kodu icra etmək üçün "▶ Kodu İcra Et" düyməsini sıxın...</pre>
        </div>
      </div>
    `;

    const codeEl = document.getElementById('fullPgCode');
    const stdinEl = document.getElementById('fullPgStdin');
    const consoleEl = document.getElementById('fullPgConsole');

    document.getElementById('fullPgRunBtn').addEventListener('click', () => {
      runCodeIntoConsole(codeEl.value, stdinEl.value, consoleEl);
    });
    document.getElementById('fullPgClearBtn').addEventListener('click', () => {
      codeEl.value = '';
    });
    document.getElementById('fullPgClearConsoleBtn').addEventListener('click', () => {
      consoleEl.textContent = '';
    });
    document.getElementById('fullPgSampleBtn').addEventListener('click', () => {
      codeEl.value = `def sade_yoxla(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nfor eded in range(10, 31):\n    if sade_yoxla(eded):\n        print(eded, end=" ")`;
      stdinEl.value = '';
      runCodeIntoConsole(codeEl.value, '', consoleEl);
    });
  }

  // =========================================================================
  // 4. DİM Test Tapşırıqları (Quiz Engine)
  // =========================================================================
  let quizTopicFilter = 'Hamısı';

  function renderQuiz(container) {
    const topics = ['Hamısı', ...new Set(window.QUIZ_QUESTIONS.map((q) => q.topic))];
    const filtered = quizTopicFilter === 'Hamısı'
      ? window.QUIZ_QUESTIONS
      : window.QUIZ_QUESTIONS.filter((q) => q.topic === quizTopicFilter);

    const answeredCount = Object.keys(state.quizAnswers).length;
    const correctCount = Object.values(state.quizAnswers).filter((a) => a.isCorrect).length;

    container.innerHTML = `
      <div class="page-header" style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px;">
        <div>
          <div class="page-badge">📝 DİM Qəbul Standartları (${window.QUIZ_QUESTIONS.length} Sual)</div>
          <h1 class="page-title">İnteraktiv Test Tapşırıqları</h1>
          <p class="page-desc">Kodun icra nəticəsini təyin edin, xətaları tapın və hər sualdan sonra addım-addım izləmə izahını görün.</p>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="pill pill-success">Nəticə: ${correctCount} / ${answeredCount} düz</span>
          <button class="btn btn-outline btn-xs" id="resetQuizBtn">Testi Sıfırla</button>
        </div>
      </div>

      <div class="filter-chips">
        ${topics.map((t) => `<button class="chip ${t === quizTopicFilter ? 'active' : ''}" data-qtopic="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}
      </div>

      <div id="quizList">
        ${filtered.map((q) => renderQuizCard(q)).join('')}
      </div>
    `;

    container.querySelectorAll('[data-qtopic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizTopicFilter = btn.dataset.qtopic;
        renderQuiz(container);
      });
    });

    document.getElementById('resetQuizBtn').addEventListener('click', () => {
      state.quizAnswers = {};
      saveState();
      updateProgressUI();
      renderQuiz(container);
    });

    // MCQ klikləri
    container.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = Number(btn.dataset.qid);
        const optIdx = Number(btn.dataset.optidx);
        const q = window.QUIZ_QUESTIONS.find((item) => item.id === qId);
        if (!q) return;
        state.quizAnswers[qId] = {
          selected: optIdx,
          isCorrect: optIdx === q.correctIndex
        };
        saveState();
        updateProgressUI();
        renderQuiz(container);
      });
    });

    // Açıq sual yoxlama
    container.querySelectorAll('.open-check-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = Number(btn.dataset.qid);
        const q = window.QUIZ_QUESTIONS.find((item) => item.id === qId);
        const input = document.getElementById('openInput_' + qId);
        if (!q || !input) return;
        const val = input.value.trim();
        if (!val) return;
        state.quizAnswers[qId] = {
          selected: val,
          isCorrect: val === q.answer
        };
        saveState();
        updateProgressUI();
        renderQuiz(container);
      });
    });
  }

  function renderQuizCard(q) {
    const saved = state.quizAnswers[q.id];
    const hasAnswered = Boolean(saved);

    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="pill">Sual #${q.id} • ${escapeHtml(q.topic)}</span>
          ${hasAnswered
            ? `<span class="pill ${saved.isCorrect ? 'pill-success' : 'pill-warning'}">${saved.isCorrect ? '✓ Doğru' : '✕ Yanlış'}</span>`
            : `<span class="muted-text">${q.type === 'mcq' ? 'Qapalı sual' : 'Açıq sual'}</span>`
          }
        </div>
        <p style="font-weight:600; margin:0 0 10px;">${escapeHtml(q.question)}</p>
        ${q.code ? `<div class="code-example"><pre><code>${escapeHtml(q.code)}</code></pre></div>` : ''}

        ${q.type === 'mcq' ? `
          <div style="margin-top:10px;">
            ${q.options.map((opt, idx) => {
              let cls = 'quiz-option';
              if (hasAnswered) {
                if (idx === q.correctIndex) cls += ' correct';
                else if (idx === saved.selected) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-qid="${q.id}" data-optidx="${idx}" ${hasAnswered ? 'disabled' : ''}>
                  <strong>${String.fromCharCode(65 + idx)})</strong>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="open-answer-row">
            <input type="text" id="openInput_${q.id}" class="text-input" placeholder="Cavabınızı daxil edin..." value="${hasAnswered ? escapeHtml(saved.selected) : ''}" ${hasAnswered ? 'disabled' : ''} />
            <button class="btn btn-primary btn-sm open-check-btn" data-qid="${q.id}" ${hasAnswered ? 'disabled' : ''}>Yoxla</button>
          </div>
          ${hasAnswered && !saved.isCorrect ? `<p style="margin:8px 0 0; font-size:13px; color:var(--success); font-weight:600;">Doğru cavab: <code>${escapeHtml(q.answer)}</code></p>` : ''}
        `}

        ${hasAnswered ? `
          <div class="callout ${saved.isCorrect ? 'success' : 'warning'}" style="margin-top:12px;">
            <strong>İzah:</strong> ${escapeHtml(q.explanation)}
          </div>
        ` : ''}
      </div>
    `;
  }

  // =========================================================================
  // 5. Situasiya Məsələləri
  // =========================================================================
  function renderSituations(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-badge">🧩 DİM Situasiya Məsələləri</div>
        <h1 class="page-title">Çoxmərhələli Situasiya Tapşırıqları</h1>
        <p class="page-desc">Hər situasiya real məsələ konteksti, 3 əlaqəli alt-sual, avtomatik kod yoxlayıcı və izahlı həll ilə təchiz olunub.</p>
      </div>

      ${window.SITUATION_TASKS.map((sit) => {
        const isSolved = state.solvedSituations.includes(sit.id);
        return `
          <div class="card" id="card_${sit.id}">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <h2 style="margin:0; font-size:19px;">${escapeHtml(sit.title)}</h2>
              <span class="pill ${isSolved ? 'pill-success' : ''}" id="badge_${sit.id}">
                ${isSolved ? '✓ Testlərdən keçib' : 'Həll gözlənilir'}
              </span>
            </div>

            <div class="callout">${sit.context}</div>

            ${sit.subquestions.map((sq, i) => `
              <div style="margin: 12px 0; padding-left: 12px; border-left: 2px solid var(--border-strong);">
                <div style="font-weight:700; font-size:13.5px; color:var(--accent-text);">${escapeHtml(sq.label)}</div>
                <p style="margin:4px 0;">${sq.prompt}</p>
                ${sq.codeSnippet ? `<div class="code-example"><pre><code>${escapeHtml(sq.codeSnippet)}</code></pre></div>` : ''}
                ${sq.answerHint ? `<details style="font-size:13px; color:var(--text-secondary); cursor:pointer;"><summary>Qısa cavaba bax</summary><p style="margin:6px 0 0;">${escapeHtml(sq.answerHint)}</p></details>` : ''}
              </div>
            `).join('')}

            <div class="playground-box" style="margin-top:16px;">
              <div class="editor-toolbar">
                <span class="editor-lang-tag">Funksiya Redaktoru: ${escapeHtml(sit.functionName)}()</span>
                <div class="editor-actions">
                  <button class="btn btn-ghost btn-xs toggle-sol-btn" data-sitid="${sit.id}">İzahlı Həllə Bax</button>
                  <button class="btn btn-primary btn-xs test-sit-btn" data-sitid="${sit.id}">▶ Həlli Yoxla</button>
                </div>
              </div>
              <textarea id="sitCode_${sit.id}" class="code-textarea" style="min-height:170px;" spellcheck="false">${escapeHtml(sit.starterCode)}</textarea>
              <div class="console-box">
                <div class="console-header"><span>Avtomatik Test Nəticələri</span></div>
                <pre id="sitConsole_${sit.id}" class="console-output" style="min-height:70px;">Funksiyanı yazıb "▶ Həlli Yoxla" düyməsini sıxın...</pre>
              </div>
            </div>

            <div id="sitSol_${sit.id}" style="display:none; margin-top:14px;">
              <div class="callout success">
                <strong>İzahlı Həll:</strong> ${escapeHtml(sit.solutionExplanation)}
              </div>
              <div class="code-example">
                <div class="code-example-header"><span>Nümunə Həll Kodu</span></div>
                <pre><code>${escapeHtml(sit.solutionCode)}</code></pre>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    `;

    container.querySelectorAll('.toggle-sol-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sol = document.getElementById('sitSol_' + btn.dataset.sitid);
        if (!sol) return;
        const visible = sol.style.display !== 'none';
        sol.style.display = visible ? 'none' : 'block';
        btn.textContent = visible ? 'İzahlı Həllə Bax' : 'Həlli Gizlət';
      });
    });

    container.querySelectorAll('.test-sit-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const sit = window.SITUATION_TASKS.find((s) => s.id === btn.dataset.sitid);
        if (!sit) return;
        const codeEl = document.getElementById('sitCode_' + sit.id);
        const consoleEl = document.getElementById('sitConsole_' + sit.id);
        consoleEl.textContent = 'Testlər yoxlanılır...';

        const testRunnerLines = sit.testCases.map((tc, idx) =>
          `res_${idx} = repr(${tc.call})\n` +
          `exp_${idx} = repr(${tc.expected})\n` +
          `print("TEST_${idx}:" + ("OK" if str(${tc.call}) == ${JSON.stringify(tc.expected)} else "FAIL:" + str(${tc.call})))`
        ).join('\n');

        const fullCode = codeEl.value + '\n\n' + testRunnerLines;
        const res = await window.PyRunner.run(fullCode, '');

        if (!res.ok) {
          consoleEl.innerHTML = `<span class="console-error">${escapeHtml(res.error)}</span>` +
            (res.hint ? `<div class="console-hint">💡 ${escapeHtml(res.hint)}</div>` : '');
          return;
        }

        const lines = res.output.split(/\r?\n/);
        let passedAll = true;
        const report = sit.testCases.map((tc, idx) => {
          const line = lines.find((l) => l.startsWith(`TEST_${idx}:`)) || '';
          const status = line.replace(`TEST_${idx}:`, '');
          if (status === 'OK') {
            return `✅ Test ${idx + 1}: ${tc.call} == ${tc.expected}`;
          }
          passedAll = false;
          const got = status.replace('FAIL:', '');
          return `❌ Test ${idx + 1}: ${tc.call} → Gözlənilən: ${tc.expected}, Alınan: ${got || 'None'}`;
        });

        consoleEl.textContent = report.join('\n');

        if (passedAll && !state.solvedSituations.includes(sit.id)) {
          state.solvedSituations.push(sit.id);
          saveState();
          updateProgressUI();
          const badge = document.getElementById('badge_' + sit.id);
          if (badge) {
            badge.className = 'pill pill-success';
            badge.textContent = '✓ Testlərdən keçib';
          }
        }
      });
    });
  }

  // =========================================================================
  // 6. Yaddaş Vərəqi (Cheat-Sheet)
  // =========================================================================
  let cheatCat = 'hamisi';
  let cheatQuery = '';

  function renderCheatSheet(container) {
    const categories = [
      { id: 'hamisi', label: 'Hamısı' },
      { id: 'setir', label: 'Sətir Metodları' },
      { id: 'siyahi', label: 'Siyahı Metodları' },
      { id: 'funksiya', label: 'Daxili Funksiyalar' },
      { id: 'escape', label: 'Escape və Operatorlar' }
    ];

    container.innerHTML = `
      <div class="page-header">
        <div class="page-badge">📋 İmtahanqabağı Sürətli Təkrar</div>
        <h1 class="page-title">Python Yaddaş Vərəqi</h1>
        <p class="page-desc">Axtarış edin, kateqoriyaya görə süzün və istənilən metodu bir kliklə kod meydançasında sınayın.</p>
      </div>

      <div class="search-bar">
        <input type="text" id="cheatSearchInput" class="text-input" placeholder="Metod və ya funksiya axtar (məs: split, sqrt, \\n)..." value="${escapeHtml(cheatQuery)}" />
      </div>

      <div class="filter-chips">
        ${categories.map((c) => `<button class="chip ${c.id === cheatCat ? 'active' : ''}" data-ccat="${c.id}">${c.label}</button>`).join('')}
      </div>

      <div class="card" style="padding:0; overflow:hidden;">
        <div class="table-wrap" style="margin:0; border:none;">
          <table>
            <thead>
              <tr>
                <th>Ad / Sintaksis</th>
                <th>Təyinatı</th>
                <th style="width:110px;">Sınaq</th>
              </tr>
            </thead>
            <tbody id="cheatTableBody"></tbody>
          </table>
        </div>
      </div>
    `;

    function updateTable() {
      const q = cheatQuery.toLowerCase();
      const items = window.CHEATSHEET_ITEMS.filter((item) => {
        const catOk = cheatCat === 'hamisi' || item.cat === cheatCat;
        const textOk = !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
        return catOk && textOk;
      });

      const tbody = document.getElementById('cheatTableBody');
      if (items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center; padding:24px;" class="muted-text">Axtarışa uyğun nəticə tapılmadı.</td></tr>`;
        return;
      }

      tbody.innerHTML = items.map((item, idx) => `
        <tr>
          <td><code class="inline-code">${escapeHtml(item.name)}</code></td>
          <td>${escapeHtml(item.desc)}</td>
          <td><button class="btn btn-outline btn-xs cheat-run-btn" data-item-name="${escapeHtml(item.name)}">▶ Sına</button></td>
        </tr>
      `).join('');

      tbody.querySelectorAll('.cheat-run-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = window.CHEATSHEET_ITEMS.find((i) => i.name === btn.dataset.itemName);
          if (found) openPlaygroundDrawer(found.example, '', true);
        });
      });
    }

    document.getElementById('cheatSearchInput').addEventListener('input', (e) => {
      cheatQuery = e.target.value;
      updateTable();
    });

    container.querySelectorAll('[data-ccat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cheatCat = btn.dataset.ccat;
        renderCheatSheet(container);
      });
    });

    updateTable();
  }

  // =========================================================================
  // Başlanğıc Hadisələr
  // =========================================================================
  function initApp() {
    applyTheme();

    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);

    document.querySelectorAll('.nav-item, .brand').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (el.dataset.route) navigate(el.dataset.route);
      });
    });

    // Mobil menyu
    const sidebar = document.getElementById('sidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    document.getElementById('openSidebarBtn').addEventListener('click', () => {
      sidebar.classList.add('open');
      sidebarBackdrop.classList.add('open');
    });
    document.getElementById('closeSidebarBtn').addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarBackdrop.classList.remove('open');
    });
    sidebarBackdrop.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarBackdrop.classList.remove('open');
    });

    // Drawer hadisələri
    document.getElementById('quickPlaygroundBtn').addEventListener('click', () => {
      if (!drawerCode.value.trim()) {
        openPlaygroundDrawer('print("Salam, Abituriyent!")', '', false);
      } else {
        openPlaygroundDrawer();
      }
    });
    document.getElementById('closeDrawerBtn').addEventListener('click', closePlaygroundDrawer);
    drawerBackdrop.addEventListener('click', closePlaygroundDrawer);
    document.getElementById('drawerRunBtn').addEventListener('click', runDrawerCode);
    document.getElementById('drawerClearBtn').addEventListener('click', () => {
      drawerCode.value = '';
    });
    document.getElementById('drawerClearConsoleBtn').addEventListener('click', () => {
      drawerConsole.textContent = '';
    });

    navigate(state.route || 'dashboard');

    // Python mühitini arxa planda başlat
    window.PyRunner.init().catch(() => {});
  }

  document.addEventListener('DOMContentLoaded', initApp);
})();
