(() => {
  'use strict';

  const COMPOUNDS = window.CHEM_COMPOUNDS || [];
  const LEVELS = window.CHEM_LEVELS || {};
  const PAIR_TIPS = window.CHEM_PAIR_TIPS || {};
  const BY_ID = Object.fromEntries(COMPOUNDS.map((c) => [c.id, c]));

  const STORAGE_KEY = 'chem_trivial_state_v1';
  const APP_URL = 'https://minitoryhaku-svg.github.io/chimtrivial/';

  // Persistent state
  let store = loadStore();

  // Session state
  let activeTab = 'train';
  let selectedLevel = 'school'; // 'school' | 'ege' | 'advanced' | 'all'
  let selectedMode = 'f2n';     // 'f2n' | 'n2f' | 'mixed'
  let selectedLength = '10';    // '10' | '20' | 'all'

  let quiz = {
    active: false,
    isFixMode: false,
    queue: [],        // array of { item, direction, previousWrongId? }
    index: 0,
    correct: 0,
    streak: 0,
    maxStreak: 0,
    answered: false,
    currentOptions: [],
    roundMistakes: [] // array of { item, chosen, direction, reasonHtml }
  };

  let refFilterLevel = 'all';
  let refFilterCategory = 'all';
  let refSearchQuery = '';
  let refHideNames = false;
  let lastFilteredReference = COMPOUNDS.slice();
  let deferredInstallPrompt = null;

  // DOM Elements
  const $ = (id) => document.getElementById(id);

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw || raw.length > 200000) return defaultStore();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return defaultStore();
      const safeTheme = ['system', 'light', 'dark'].includes(parsed.theme) ? parsed.theme : 'system';
      const mastered = {};
      if (parsed.mastered && typeof parsed.mastered === 'object') {
        for (const [k, v] of Object.entries(parsed.mastered)) {
          if (v === true && BY_ID[k]) mastered[k] = true;
        }
      }
      const mistakes = {};
      if (parsed.mistakes && typeof parsed.mistakes === 'object') {
        for (const [k, v] of Object.entries(parsed.mistakes)) {
          if (BY_ID[k] && v && typeof v === 'object') {
            mistakes[k] = {
              wrongId: BY_ID[v.wrongId] ? v.wrongId : null,
              direction: v.direction === 'n2f' ? 'n2f' : 'f2n',
              count: Number.isFinite(v.count) ? Math.max(1, Math.min(999, Math.trunc(v.count))) : 1,
              updatedAt: Number.isFinite(v.updatedAt) ? v.updatedAt : Date.now()
            };
          }
        }
      }
      return { theme: safeTheme, mastered, mistakes };
    } catch {
      return defaultStore();
    }
  }

  function defaultStore() {
    return {
      theme: 'system',
      mastered: {},
      mistakes: {}
    };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore quota errors
    }
  }

  // Format chemical formulas cleanly with subscripts (skip leading coefficients like 3HCl, 0,5H2O, 10H2O, nSO3)
  function formatFormula(raw) {
    if (!raw) return '';
    return raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
  }

  // Format inline chemical formulas & ion charges inside Russian prose notes
  function formatProse(raw) {
    let text = escapeHtml(raw);
    // Ion charges like Fe2+, Fe3+, Cr3+, CO3^2-, Na+, K+, NH4+
    text = text.replace(/\b(Fe|Cr|Cu|Ca|Ba|Mg|Zn|Al|Pb)(\d+[+-])/g, '$1<sup>$2</sup>');
    text = text.replace(/\b(Na|K|Ag|H|Cl|F|Br|I)([+-])(?![A-Za-z0-9])/g, '$1<sup>$2</sup>');
    text = text.replace(/\b(NH)(4)(\+)/g, '$1<sub>$2</sub><sup>$3</sup>');
    text = text.replace(/\b(CO)(3)(2-)/g, '$1<sub>$2</sub><sup>2−</sup>');
    // Standard chemical subscripts (only after Latin element symbol or ')' / ']')
    text = text.replace(/([A-Za-z\)\]])(\d+)(?!\s*[\+\-])/g, '$1<sub>$2</sub>');
    return text;
  }

  function pluralCompounds(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'соединение';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'соединения';
    return 'соединений';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Build smart detailed explanation comparing the right compound with the chosen wrong one
  function buildErrorExplanation(correctItem, wrongItem, direction) {
    const pairKey = `${correctItem.id}|${wrongItem.id}`;
    const customTip = PAIR_TIPS[pairKey];

    let whyWrongHtml = '';
    if (customTip) {
      whyWrongHtml = escapeHtml(customTip);
    } else if (direction === 'f2n') {
      whyWrongHtml = `Ты выбрал(а) <strong>«${escapeHtml(wrongItem.name)}»</strong> — но у этого вещества формула <strong class="formula">${formatFormula(wrongItem.formula)}</strong> (${escapeHtml(wrongItem.systematic)}). А в вопросе дана формула <strong class="formula">${formatFormula(correctItem.formula)}</strong>.`;
    } else {
      whyWrongHtml = `Формула <strong class="formula">${formatFormula(wrongItem.formula)}</strong> — это <strong>${escapeHtml(wrongItem.name)}</strong> (${escapeHtml(wrongItem.systematic)}). А для названия «${escapeHtml(correctItem.name)}» нужна формула <strong class="formula">${formatFormula(correctItem.formula)}</strong>.`;
    }

    const rightSummaryHtml = `<strong class="formula">${formatFormula(correctItem.formula)}</strong> — <strong>${escapeHtml(correctItem.name)}</strong> (${formatProse(correctItem.systematic)}). ${formatProse(correctItem.note)}`;

    return {
      whyWrongHtml,
      rightSummaryHtml
    };
  }

  // Hint for "Fix Mistakes" mode BEFORE the user chooses again (explains why previous choice was wrong without spoiling the exact answer label)
  function buildPreFixHint(item, prevWrongItem, direction) {
    if (!prevWrongItem) {
      return `В прошлый раз здесь была ошибка. Подсказка: ${formatProse(item.systematic)} (${escapeHtml(item.category.toLowerCase())}). Попробуй выбрать верный вариант снова!`;
    }

    if (direction === 'f2n') {
      return `В прошлый раз ты выбрал(а) <strong>«${escapeHtml(prevWrongItem.name)}»</strong>, но это не подходит — у «${escapeHtml(prevWrongItem.name)}» формула <strong class="formula">${formatFormula(prevWrongItem.formula)}</strong> (${formatProse(prevWrongItem.systematic)}). Посмотри на формулу ниже: это <strong>${formatProse(item.systematic)}</strong>.`;
    }

    return `В прошлый раз ты выбрал(а) <strong class="formula">${formatFormula(prevWrongItem.formula)}</strong>, но эта формула относится к соединению <strong>«${escapeHtml(prevWrongItem.name)}»</strong> (${formatProse(prevWrongItem.systematic)}). Вспомни формулу для: <strong>${formatProse(item.systematic)}</strong>.`;
  }

  // Pick 2 smart distractors (confusables first, then same category/level)
  function pickOptions(targetItem) {
    const distractors = [];
    const seen = new Set([targetItem.id]);

    const confusables = shuffle(targetItem.confusables || []);
    for (const id of confusables) {
      const candidate = BY_ID[id];
      if (candidate && !seen.has(candidate.id)) {
        seen.add(candidate.id);
        distractors.push(candidate);
        if (distractors.length === 2) break;
      }
    }

    if (distractors.length < 2) {
      const sameCategory = shuffle(
        COMPOUNDS.filter((c) => !seen.has(c.id) && c.category === targetItem.category)
      );
      for (const c of sameCategory) {
        seen.add(c.id);
        distractors.push(c);
        if (distractors.length === 2) break;
      }
    }

    if (distractors.length < 2) {
      const rest = shuffle(COMPOUNDS.filter((c) => !seen.has(c.id)));
      for (const c of rest) {
        seen.add(c.id);
        distractors.push(c);
        if (distractors.length === 2) break;
      }
    }

    return shuffle([targetItem, ...distractors]);
  }

  // ==================== THEME (AUTO SYSTEM BY DEFAULT) ====================
  const systemThemeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  const THEME_ICONS = {
    system: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>',
    dark: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'
  };

  function applyTheme() {
    const root = document.documentElement;
    const btn = $('theme-btn');
    const icon = $('theme-icon');

    if (store.theme === 'system') {
      root.removeAttribute('data-theme');
      if (icon) icon.innerHTML = THEME_ICONS.system;
      btn.title = 'Тема: как в системе';
      btn.setAttribute('aria-label', 'Тема: как в системе');
    } else if (store.theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (icon) icon.innerHTML = THEME_ICONS.dark;
      btn.title = 'Тема: тёмная';
      btn.setAttribute('aria-label', 'Тема: тёмная');
    } else {
      root.setAttribute('data-theme', 'light');
      if (icon) icon.innerHTML = THEME_ICONS.light;
      btn.title = 'Тема: светлая';
      btn.setAttribute('aria-label', 'Тема: светлая');
    }
  }

  function toggleTheme() {
    const order = ['system', 'light', 'dark'];
    const nextIdx = (order.indexOf(store.theme) + 1) % order.length;
    store.theme = order[nextIdx];
    saveStore();
    applyTheme();
  }

  if (systemThemeMedia && systemThemeMedia.addEventListener) {
    systemThemeMedia.addEventListener('change', () => {
      if (store.theme === 'system') applyTheme();
    });
  }

  // ==================== NAVIGATION ====================
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.tab-panel').forEach((el) => {
      el.classList.toggle('active', el.id === `tab-${tab}`);
    });
    document.querySelectorAll('.nav-btn, .mob-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    if (tab === 'train' && !quiz.active) {
      showTrainSubView('setup');
      renderSetup();
    } else if (tab === 'mistakes') {
      renderMistakesTab();
    } else if (tab === 'reference') {
      renderReference();
    }
  }

  function showTrainSubView(viewName) {
    $('view-setup').classList.toggle('hidden', viewName !== 'setup');
    $('view-quiz').classList.toggle('hidden', viewName !== 'quiz');
    $('view-results').classList.toggle('hidden', viewName !== 'results');
  }

  function updateMistakeBadges() {
    const count = Object.keys(store.mistakes).filter((id) => BY_ID[id]).length;
    const desktopBadge = $('nav-mistakes-badge-desktop');
    const mobileBadge = $('nav-mistakes-badge-mobile');

    if (count > 0) {
      desktopBadge.textContent = count;
      desktopBadge.classList.remove('hidden');
      mobileBadge.textContent = count;
      mobileBadge.classList.remove('hidden');
    } else {
      desktopBadge.classList.add('hidden');
      mobileBadge.classList.add('hidden');
    }

    const quickBtn = $('quick-mistakes-btn');
    if (count > 0) {
      $('quick-mistakes-count').textContent = count;
      quickBtn.classList.remove('hidden');
    } else {
      quickBtn.classList.add('hidden');
    }
  }

  // ==================== SETUP SCREEN ====================
  function renderSetup() {
    const totalCount = COMPOUNDS.length;
    const masteredCount = COMPOUNDS.filter((c) => store.mastered[c.id]).length;
    $('overall-mastered').textContent = `${masteredCount} / ${totalCount}`;

    const levelList = [
      LEVELS.school,
      LEVELS.ege,
      LEVELS.advanced,
      {
        id: 'all',
        title: 'Все уровни',
        badge: `${totalCount}`,
        description: 'Полный набор из школьной программы, ЕГЭ/ОГЭ и углублённой химии.'
      }
    ].filter(Boolean);

    const grid = $('level-grid');
    grid.innerHTML = '';

    levelList.forEach((lvl) => {
      const items = lvl.id === 'all' ? COMPOUNDS : COMPOUNDS.filter((c) => c.level === lvl.id);
      const done = items.filter((c) => store.mastered[c.id]).length;
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `level-card${selectedLevel === lvl.id ? ' selected' : ''}`;
      card.innerHTML = `
        <div class="level-card-top">
          <span class="level-card-title">${escapeHtml(lvl.title)}</span>
          <span class="level-radio" aria-hidden="true"></span>
        </div>
        <div class="level-card-desc">${escapeHtml(lvl.description)}</div>
        <div class="level-foot">
          <div class="mini-track"><div class="mini-fill" style="width:${pct}%"></div></div>
          <span class="mini-pct">${done}/${items.length}</span>
        </div>
      `;
      card.addEventListener('click', () => {
        selectedLevel = lvl.id;
        renderSetup();
      });
      grid.appendChild(card);
    });

    updateMistakeBadges();
  }

  // ==================== QUIZ ENGINE ====================
  function getDirectionForQuestion() {
    if (selectedMode === 'mixed') {
      return Math.random() < 0.5 ? 'f2n' : 'n2f';
    }
    return selectedMode;
  }

  function startStandardQuiz() {
    let pool = selectedLevel === 'all'
      ? COMPOUNDS.slice()
      : COMPOUNDS.filter((c) => c.level === selectedLevel);

    // Prioritize items with recorded mistakes, then unmastered, then mastered
    const withErrors = shuffle(pool.filter((c) => store.mistakes[c.id]));
    const unmastered = shuffle(pool.filter((c) => !store.mistakes[c.id] && !store.mastered[c.id]));
    const mastered = shuffle(pool.filter((c) => !store.mistakes[c.id] && store.mastered[c.id]));
    const ordered = [...withErrors, ...unmastered, ...mastered];

    const limit = selectedLength === 'all' ? ordered.length : Math.min(Number(selectedLength), ordered.length);
    const chosenItems = shuffle(ordered.slice(0, limit));

    quiz = {
      active: true,
      isFixMode: false,
      queue: chosenItems.map((item) => ({
        item,
        direction: getDirectionForQuestion(),
        previousWrongId: null
      })),
      index: 0,
      correct: 0,
      streak: 0,
      maxStreak: 0,
      answered: false,
      currentOptions: [],
      roundMistakes: []
    };

    switchTab('train');
    showTrainSubView('quiz');
    renderQuizQuestion();
  }

  function startFixMistakesQuiz(specificItems) {
    let entries = [];
    if (Array.isArray(specificItems) && specificItems.length > 0) {
      entries = specificItems.map((m) => ({
        item: m.item,
        direction: m.direction || 'f2n',
        previousWrongId: m.chosen ? m.chosen.id : null
      }));
    } else {
      entries = Object.entries(store.mistakes)
        .filter(([id]) => BY_ID[id])
        .map(([id, meta]) => ({
          item: BY_ID[id],
          direction: meta.direction || 'f2n',
          previousWrongId: meta.wrongId || null
        }));
    }

    if (entries.length === 0) {
      switchTab('mistakes');
      return;
    }

    quiz = {
      active: true,
      isFixMode: true,
      queue: shuffle(entries),
      index: 0,
      correct: 0,
      streak: 0,
      maxStreak: 0,
      answered: false,
      currentOptions: [],
      roundMistakes: []
    };

    switchTab('train');
    showTrainSubView('quiz');
    renderQuizQuestion();
  }

  function startCustomListQuiz(itemsList, labelText) {
    if (!itemsList || itemsList.length === 0) return;
    quiz = {
      active: true,
      isFixMode: false,
      customLabel: labelText || null,
      queue: shuffle(itemsList).map((item) => ({
        item,
        direction: getDirectionForQuestion(),
        previousWrongId: null
      })),
      index: 0,
      correct: 0,
      streak: 0,
      maxStreak: 0,
      answered: false,
      currentOptions: [],
      roundMistakes: []
    };

    switchTab('train');
    showTrainSubView('quiz');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const entry = quiz.queue[quiz.index];
    if (!entry) {
      finishQuiz();
      return;
    }

    quiz.answered = false;
    const { item, direction, previousWrongId } = entry;
    const total = quiz.queue.length;

    const pillText = quiz.isFixMode
      ? 'Исправление ошибок'
      : quiz.customLabel
        ? quiz.customLabel
        : selectedLevel === 'all'
          ? 'Все уровни'
          : (LEVELS[selectedLevel]?.shortTitle || 'Тест');

    $('quiz-mode-pill').textContent = pillText;
    $('quiz-progress-text').textContent = `${quiz.index + 1} / ${total}`;
    const streakWrap = $('quiz-streak-wrap');
    if (streakWrap) {
      streakWrap.classList.toggle('hidden', quiz.streak < 2);
      $('quiz-streak-text').textContent = String(quiz.streak);
    }
    $('quiz-progress-bar').style.width = `${Math.round((quiz.index / total) * 100)}%`;

    // Fix-mistakes hint box
    const fixCard = $('fix-context-card');
    if (quiz.isFixMode) {
      const prevWrong = previousWrongId ? BY_ID[previousWrongId] : null;
      $('fix-context-body').innerHTML = buildPreFixHint(item, prevWrong, direction);
      fixCard.classList.remove('hidden');
    } else {
      fixCard.classList.add('hidden');
    }

    const promptVal = $('prompt-value');
    if (direction === 'f2n') {
      $('prompt-subtitle').textContent = 'Выберите тривиальное название';
      promptVal.classList.add('formula');
      promptVal.innerHTML = formatFormula(item.formula);
    } else {
      $('prompt-subtitle').textContent = 'Выберите химическую формулу';
      promptVal.classList.remove('formula');
      promptVal.textContent = item.name;
    }

    // Subtle template entrance animation on new question
    const promptCard = $('prompt-card');
    if (promptCard) {
      promptCard.classList.remove('is-entering');
      void promptCard.offsetWidth;
      promptCard.classList.add('is-entering');
    }

    // Build 3 options (in fix mode, try to include previous wrong option so the user genuinely distinguishes them!)
    let options = pickOptions(item);
    if (quiz.isFixMode && previousWrongId && BY_ID[previousWrongId] && !options.some((o) => o.id === previousWrongId)) {
      const others = options.filter((o) => o.id !== item.id);
      options = shuffle([item, BY_ID[previousWrongId], others[0]]);
    }
    quiz.currentOptions = options;

    const listEl = $('options-list');
    listEl.innerHTML = '';

    options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.id = opt.id;
      const contentHtml = direction === 'f2n'
        ? escapeHtml(opt.name)
        : `<span class="formula">${formatFormula(opt.formula)}</span>`;

      btn.innerHTML = `
        <span class="option-num">${i + 1}</span>
        <span class="option-label">${contentHtml}</span>
      `;
      btn.addEventListener('click', () => handleAnswer(opt.id));
      listEl.appendChild(btn);
    });

    const fb = $('feedback-card');
    fb.classList.add('hidden');
    fb.classList.remove('is-correct', 'is-wrong');
  }

  function handleAnswer(chosenId) {
    if (quiz.answered) return;
    quiz.answered = true;

    const entry = quiz.queue[quiz.index];
    const { item, direction } = entry;
    const chosenItem = BY_ID[chosenId];
    const isCorrect = chosenId === item.id;

    // Style buttons
    Array.from($('options-list').children).forEach((btn) => {
      btn.disabled = true;
      const id = btn.dataset.id;
      if (id === item.id) {
        btn.classList.add('correct');
      } else if (id === chosenId) {
        btn.classList.add('wrong', 'is-shaking');
      } else {
        btn.classList.add('muted');
      }
    });

    const fb = $('feedback-card');
    const fbHeader = $('feedback-header');
    const fbBody = $('feedback-body');

    if (isCorrect) {
      quiz.correct++;
      quiz.streak++;
      if (quiz.streak > quiz.maxStreak) quiz.maxStreak = quiz.streak;

      store.mastered[item.id] = true;
      if (quiz.isFixMode && store.mistakes[item.id]) {
        delete store.mistakes[item.id];
      }
      saveStore();
      updateMistakeBadges();

      fb.classList.add('is-correct');
      fbHeader.textContent = quiz.isFixMode ? 'Ошибка исправлена' : 'Верно';
      fbBody.innerHTML = `
        <div class="explain-row">
          <strong class="formula">${formatFormula(item.formula)}</strong> — <strong>${escapeHtml(item.name)}</strong> (${formatProse(item.systematic)}). ${formatProse(item.note)}
        </div>
      `;
    } else {
      quiz.streak = 0;
      const explanation = buildErrorExplanation(item, chosenItem, direction);

      // Save to persistent mistakes
      const prevCount = store.mistakes[item.id]?.count || 0;
      store.mistakes[item.id] = {
        wrongId: chosenItem.id,
        direction,
        count: prevCount + 1,
        updatedAt: Date.now()
      };
      delete store.mastered[item.id];
      saveStore();
      updateMistakeBadges();

      // Track for post-round breakdown
      if (!quiz.roundMistakes.some((m) => m.item.id === item.id)) {
        quiz.roundMistakes.push({
          item,
          chosen: chosenItem,
          direction,
          explanation
        });
      }

      // In Fix Mode, re-queue the missed item at the end so the user keeps practicing until fixed!
      if (quiz.isFixMode) {
        quiz.queue.push({
          item,
          direction,
          previousWrongId: chosenItem.id
        });
      }

      fb.classList.add('is-wrong');
      fbHeader.textContent = 'Нет, это ошибка';
      fbBody.innerHTML = `
        <div class="explain-row">
          <div class="explain-title">Почему выбранный ответ не подходит</div>
          <div>${explanation.whyWrongHtml}</div>
        </div>
        <div class="explain-row">
          <div class="explain-title">Правильный ответ</div>
          <div>${explanation.rightSummaryHtml}</div>
        </div>
      `;
    }

    const streakWrap = $('quiz-streak-wrap');
    if (streakWrap) {
      streakWrap.classList.toggle('hidden', quiz.streak < 2);
      $('quiz-streak-text').textContent = String(quiz.streak);
    }
    const isLast = quiz.index === quiz.queue.length - 1;
    $('next-question-btn').textContent = isLast ? 'Итоги' : 'Дальше';
    fb.classList.remove('hidden', 'is-entering');
    void fb.offsetWidth;
    fb.classList.add('is-entering');
  }

  function nextQuestion() {
    if (!quiz.answered) return;
    if (quiz.index < quiz.queue.length - 1) {
      quiz.index++;
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    quiz.active = false;
    $('quiz-progress-bar').style.width = '100%';
    showTrainSubView('results');

    const total = quiz.queue.length;
    const accuracy = total ? Math.round((quiz.correct / total) * 100) : 100;
    const errCount = quiz.roundMistakes.length;

    $('result-badge').textContent = quiz.isFixMode ? 'Работа над ошибками завершена' : 'Тест завершён';
    $('result-score').textContent = `${quiz.correct} / ${total}`;
    $('result-accuracy').textContent = `${accuracy}%`;
    $('result-streak').textContent = String(quiz.maxStreak);
    $('result-errors-count').textContent = String(errCount);

    if (quiz.isFixMode) {
      $('result-message').textContent = 'Все ошибки из этого списка разобраны и исправлены. Отличная работа!';
    } else if (errCount === 0) {
      $('result-message').textContent = 'Идеально — ни одной ошибки! Можно переходить к следующему уровню сложности.';
    } else if (accuracy >= 70) {
      $('result-message').textContent = `Хороший результат! Осталось дожать ${errCount} ${pluralErrors(errCount)} — посмотри разбор ниже и пройди исправление.`;
    } else {
      $('result-message').textContent = 'Не переживай — именно на разборе ошибок тривиальные названия запоминаются быстрее всего. Нажми «Исправить ошибки».';
    }

    const fixBtn = $('fix-round-mistakes-btn');
    const mistakesSection = $('result-mistakes-section');
    const mistakesList = $('result-mistakes-list');

    if (errCount > 0 && !quiz.isFixMode) {
      fixBtn.textContent = `Исправить ошибки (${errCount})`;
      fixBtn.classList.remove('hidden');
      mistakesSection.classList.remove('hidden');
      mistakesList.innerHTML = '';

      quiz.roundMistakes.forEach((m) => {
        mistakesList.appendChild(createMistakeCard(m.item, m.chosen, m.direction, m.explanation));
      });
    } else {
      fixBtn.classList.add('hidden');
      mistakesSection.classList.add('hidden');
    }

    updateMistakeBadges();
  }

  function pluralErrors(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'ошибку';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'ошибки';
    return 'ошибок';
  }

  function createMistakeCard(item, chosenItem, direction, explanationObj, onFixSingle) {
    const exp = explanationObj || (chosenItem ? buildErrorExplanation(item, chosenItem, direction) : null);
    const card = document.createElement('div');
    card.className = 'mistake-item-card';

    const chosenText = chosenItem
      ? (direction === 'f2n' ? escapeHtml(chosenItem.name) : `<span class="formula">${formatFormula(chosenItem.formula)}</span>`)
      : '—';
    const rightText = direction === 'f2n'
      ? escapeHtml(item.name)
      : `<span class="formula">${formatFormula(item.formula)}</span>`;

    card.innerHTML = `
      <div class="mistake-item-top">
        <div class="mistake-formula formula">${formatFormula(item.formula)} · ${escapeHtml(item.name)}</div>
        <span class="mistake-level">${escapeHtml(LEVELS[item.level]?.shortTitle || '')}</span>
      </div>
      <div class="mistake-compare">
        <span class="tag-wrong">Выбрано: ${chosenText}</span>
        <span class="tag-right">Верно: ${rightText}</span>
      </div>
      ${exp ? `<div class="muted-note" style="color:var(--text)">${exp.whyWrongHtml}</div>` : ''}
      <div class="muted-note">${formatProse(item.systematic)}. ${formatProse(item.note)}</div>
    `;

    if (onFixSingle) {
      const btnRow = document.createElement('div');
      btnRow.style.marginTop = '2px';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary btn-sm';
      btn.textContent = 'Повторить эту формулу';
      btn.addEventListener('click', onFixSingle);
      btnRow.appendChild(btn);
      card.appendChild(btnRow);
    }

    return card;
  }

  // ==================== MISTAKES TAB ====================
  function renderMistakesTab() {
    const entries = Object.entries(store.mistakes)
      .filter(([id]) => BY_ID[id])
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));

    const emptyEl = $('mistakes-empty');
    const listEl = $('mistakes-cards-list');
    const startAllBtn = $('start-fix-all-btn');
    const clearBtn = $('clear-mistakes-btn');

    listEl.innerHTML = '';

    if (entries.length === 0) {
      emptyEl.classList.remove('hidden');
      startAllBtn.classList.add('hidden');
      clearBtn.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    startAllBtn.textContent = `Исправить все (${entries.length})`;
    startAllBtn.classList.remove('hidden');
    clearBtn.classList.remove('hidden');

    entries.forEach(([id, meta]) => {
      const item = BY_ID[id];
      const chosenItem = meta.wrongId ? BY_ID[meta.wrongId] : null;
      const dir = meta.direction || 'f2n';
      const card = createMistakeCard(item, chosenItem, dir, null, () => {
        startFixMistakesQuiz([{ item, chosen: chosenItem, direction: dir }]);
      });
      listEl.appendChild(card);
    });
  }

  // ==================== REFERENCE TAB ====================
  function renderCategoryChips() {
    const cats = ['all', ...Array.from(new Set(COMPOUNDS.map((c) => c.category)))];
    const container = $('ref-cat-filters');
    container.innerHTML = '';
    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip${refFilterCategory === cat ? ' active' : ''}`;
      btn.textContent = cat === 'all' ? 'Все классы' : cat;
      btn.addEventListener('click', () => {
        refFilterCategory = cat;
        renderCategoryChips();
        renderReference();
      });
      container.appendChild(btn);
    });
  }

  function renderReference() {
    const q = refSearchQuery.trim().toLowerCase();
    const filtered = COMPOUNDS.filter((c) => {
      if (refFilterLevel !== 'all' && c.level !== refFilterLevel) return false;
      if (refFilterCategory !== 'all' && c.category !== refFilterCategory) return false;
      if (!q) return true;
      const hay = `${c.formula} ${c.name} ${c.systematic} ${c.note} ${c.category}`.toLowerCase();
      return hay.includes(q);
    });

    lastFilteredReference = filtered;
    $('ref-count').textContent = filtered.length === COMPOUNDS.length
      ? `Все ${filtered.length} ${pluralCompounds(filtered.length)}`
      : `Найдено: ${filtered.length} из ${COMPOUNDS.length}`;
    const startAllRefBtn = $('ref-start-all-btn');
    if (startAllRefBtn) {
      startAllRefBtn.disabled = filtered.length === 0;
      startAllRefBtn.textContent = filtered.length === COMPOUNDS.length
        ? `Пройти тест по всем (${filtered.length})`
        : `Тест по выбранным (${filtered.length})`;
    }

    const listEl = $('ref-list');
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="card muted-text">Ничего не найдено — попробуй другой запрос.</div>';
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement('div');
      card.className = `ref-card${refHideNames ? ' is-hidden-mode' : ''}`;

      let statusHtml = '';
      if (store.mistakes[item.id]) {
        statusHtml = '<span class="ref-status is-err">Ошибка</span>';
      } else if (store.mastered[item.id]) {
        statusHtml = '<span class="ref-status is-done">Изучено</span>';
      } else {
        statusHtml = `<span class="ref-status">${escapeHtml(LEVELS[item.level]?.shortTitle || '')}</span>`;
      }

      card.innerHTML = `
        <div class="ref-card-top">
          <div class="ref-formula formula">${formatFormula(item.formula)}</div>
          ${statusHtml}
        </div>
        <div class="ref-name ref-secret">${escapeHtml(item.name)}</div>
        <div class="ref-sys ref-secret">${formatProse(item.systematic)} · ${escapeHtml(item.category)}</div>
        <div class="ref-note ref-secret">${formatProse(item.note)}</div>
        ${refHideNames ? '<div class="ref-reveal-hint">Нажмите, чтобы проверить себя</div>' : ''}
      `;

      if (refHideNames) {
        card.addEventListener('click', () => {
          card.classList.toggle('revealed');
          const hint = card.querySelector('.ref-reveal-hint');
          if (hint) {
            hint.textContent = card.classList.contains('revealed')
              ? 'Скрыть обратно'
              : 'Нажмите, чтобы проверить себя';
          }
        });
      }

      listEl.appendChild(card);
    });
  }

  async function shareQuizResult() {
    const total = quiz.queue.length;
    const accuracy = total ? Math.round((quiz.correct / total) * 100) : 100;
    const topic = quiz.isFixMode
      ? 'Исправление ошибок'
      : quiz.customLabel
        ? quiz.customLabel
        : selectedLevel === 'all'
          ? 'Все уровни'
          : (LEVELS[selectedLevel]?.title || 'Тренажёр');

    const text = `Мой результат в ХимТривиал: ${quiz.correct} из ${total} (${accuracy}%) — ${topic}. Попробуй пройти без ошибок:`;
    const btn = $('share-result-btn');
    const label = btn ? btn.querySelector('span') : null;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'ХимТривиал', text, url: APP_URL });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${text} ${APP_URL}`);
      if (label) {
        const orig = label.textContent;
        label.textContent = 'Скопировано';
        setTimeout(() => { label.textContent = orig; }, 2000);
      }
    } catch {
      window.prompt('Скопируйте результат:', `${text} ${APP_URL}`);
    }
  }

  // ==================== PWA INSTALL & SW ====================
  function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      let reloadedForSw = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloadedForSw) return;
        reloadedForSw = true;
        location.reload();
      });
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        reg.update().catch(() => {});
      }).catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $('trigger-native-install').classList.remove('hidden');
    });

    $('install-btn').addEventListener('click', () => {
      const ua = navigator.userAgent || '';
      const isIOS = /iPhone|iPad|iPod/i.test(ua);
      const isInApp = /Telegram|Instagram|FBAN|FBAV|WhatsApp|CriOS/i.test(ua);
      const tip = $('ios-inapp-tip');
      if (tip) tip.classList.toggle('hidden', !(isIOS && isInApp));
      $('install-modal').classList.remove('hidden');
    });

    $('close-install-modal').addEventListener('click', () => {
      $('install-modal').classList.add('hidden');
    });

    $('install-modal').addEventListener('click', (e) => {
      if (e.target === $('install-modal')) $('install-modal').classList.add('hidden');
    });

    $('trigger-native-install').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      $('trigger-native-install').classList.add('hidden');
      $('install-modal').classList.add('hidden');
    });
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    $('theme-btn').addEventListener('click', toggleTheme);

    $('brand-home-btn').addEventListener('click', () => {
      quiz.active = false;
      switchTab('train');
      showTrainSubView('setup');
      renderSetup();
    });

    document.querySelectorAll('.nav-btn, .mob-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.tab !== 'train') quiz.active = false;
        switchTab(btn.dataset.tab);
      });
    });

    // Mode buttons
    $('mode-group').querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMode = btn.dataset.mode;
        $('mode-group').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    // Length buttons
    $('length-group').querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedLength = btn.dataset.length;
        $('length-group').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    $('start-quiz-btn').addEventListener('click', startStandardQuiz);
    $('quick-mistakes-btn').addEventListener('click', () => startFixMistakesQuiz());
    $('exit-quiz-btn').addEventListener('click', () => {
      quiz.active = false;
      showTrainSubView('setup');
      renderSetup();
    });
    $('next-question-btn').addEventListener('click', nextQuestion);

    $('fix-round-mistakes-btn').addEventListener('click', () => {
      startFixMistakesQuiz(quiz.roundMistakes);
    });
    $('share-result-btn').addEventListener('click', shareQuizResult);
    $('retry-same-btn').addEventListener('click', () => {
      if (quiz.isFixMode) startFixMistakesQuiz();
      else startStandardQuiz();
    });
    $('back-to-setup-btn').addEventListener('click', () => {
      showTrainSubView('setup');
      renderSetup();
    });

    // Mistakes tab buttons
    $('start-fix-all-btn').addEventListener('click', () => startFixMistakesQuiz());
    $('go-train-from-empty-btn').addEventListener('click', () => switchTab('train'));
    $('clear-mistakes-btn').addEventListener('click', () => {
      if (confirm('Очистить весь список сохранённых ошибок?')) {
        store.mistakes = {};
        saveStore();
        updateMistakeBadges();
        renderMistakesTab();
      }
    });

    // Reference filters & actions
    $('ref-start-all-btn').addEventListener('click', () => {
      const label = lastFilteredReference.length === COMPOUNDS.length
        ? `Все (${COMPOUNDS.length})`
        : `Выбранные (${lastFilteredReference.length})`;
      startCustomListQuiz(lastFilteredReference, label);
    });

    $('ref-toggle-blur-btn').addEventListener('click', () => {
      refHideNames = !refHideNames;
      $('ref-toggle-blur-btn').textContent = refHideNames
        ? 'Показать названия'
        : 'Скрыть названия';
      renderReference();
    });

    $('ref-search').addEventListener('input', (e) => {
      refSearchQuery = e.target.value;
      renderReference();
    });

    $('ref-level-filters').querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        refFilterLevel = chip.dataset.refLevel;
        $('ref-level-filters').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderReference();
      });
    });

    // Contact & About modal
    $('contact-btn').addEventListener('click', () => {
      $('contact-modal').classList.remove('hidden');
    });

    $('close-contact-modal').addEventListener('click', () => {
      $('contact-modal').classList.add('hidden');
    });

    $('contact-modal').addEventListener('click', (e) => {
      if (e.target === $('contact-modal')) $('contact-modal').classList.add('hidden');
    });

    // Reset progress
    function handleResetProgress() {
      if (confirm('Сбросить весь изученный прогресс и список ошибок?')) {
        store.mastered = {};
        store.mistakes = {};
        saveStore();
        updateMistakeBadges();
        renderSetup();
        if (activeTab === 'mistakes') renderMistakesTab();
        if (activeTab === 'reference') renderReference();
        $('contact-modal').classList.add('hidden');
      }
    }

    $('reset-progress-btn').addEventListener('click', handleResetProgress);
    $('reset-progress-modal-btn').addEventListener('click', handleResetProgress);

    document.addEventListener('contextmenu', (e) => {
      if (quiz.active) e.preventDefault();
    });

    document.addEventListener('copy', (e) => {
      if (quiz.active) e.preventDefault();
    });

    // Desktop keyboard shortcuts (1, 2, 3, Enter/Space)
    document.addEventListener('keydown', (e) => {
      if (!quiz.active || activeTab !== 'train') return;
      if ((e.ctrlKey || e.metaKey) && ['c', 'u', 's', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        return;
      }
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

      if (!quiz.answered && ['1', '2', '3'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (quiz.currentOptions[idx]) {
          handleAnswer(quiz.currentOptions[idx].id);
        }
      } else if (quiz.answered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        nextQuestion();
      }
    });
  }

  // ==================== INIT ====================
  applyTheme();
  bindEvents();
  setupPWA();
  renderCategoryChips();
  renderSetup();

  // Support Android launcher shortcuts (?tab=mistakes / ?tab=reference)
  const initialTab = new URLSearchParams(location.search).get('tab');
  if (initialTab === 'mistakes' || initialTab === 'reference') {
    switchTab(initialTab);
  }
})();
