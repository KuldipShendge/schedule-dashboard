(() => {
  'use strict';

  const plan = window.DA_PLAN;
  const { progressKey, freshProgress, localDateKey, parseLocalDate, dateAfter, syncDatePicker } = window.StudyCalendar;
  const questionsKey = 'da30-plan-questions-v1';
  const dayByNumber = new Map(plan.days.map(day => [day.n, day]));
  const weekNumbers = [...new Set(plan.days.map(day => day.week))];
  const introIds = new Set(plan.intro.map(section => section.id));
  const questionIds = new Set(plan.days.flatMap(day => (day.workbook ?? []).map(item => item.id)));
  const workbookLabels = { unstarted: 'Not started', got: 'Got it ✓', practice: 'Needs Practice ⚠' };
  const nextWorkbookStatus = { unstarted: 'got', got: 'practice', practice: 'unstarted' };
  const dayLabels = { pending: 'Pending', 'in-progress': 'In progress', done: 'Done ✓', missed: 'Missed ✗' };
  const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const recorded = value => value !== undefined;

  // The last part of each rubric bundles four Workbook questions under one instruction.
  // Day 29's preceding tasks are worth two marks each, while its Workbook tasks are worth one.
  const assessments = new Map(plan.days.filter(day => day.test).map(day => [
    day.n,
    day.test.map((part, partIndex) => {
      const workbookPart = partIndex === day.test.length - 1;
      const tasks = workbookPart ? day.workbook.slice(0, 4).map(item => item.id) : part.tasks;
      return {
        title: part.part,
        instruction: workbookPart ? part.tasks.join(' ') : '',
        tasks: tasks.map((label, index) => ({
          label,
          key: partIndex + '-' + index,
          points: day.n === 29 && !workbookPart ? 2 : 1
        }))
      };
    })
  ]));

  const dayControls = new Map();
  const weekControls = new Map();
  const introControls = new Map();
  const overviewStatuses = new Map();
  const byId = id => document.getElementById(id);
  const detailsPage = byId('intro');

  function element(tag, className = '', ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  }

  function button(label, className, onClick) {
    const control = element('button', className, label);
    control.type = 'button';
    control.addEventListener('click', onClick);
    return control;
  }

  function minutesLabel(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    if (!hours) return remainder + 'm';
    return hours + 'h' + (remainder ? ' ' + remainder + 'm' : '');
  }

  function percent(checked, total) {
    if (!checked || !total) return 0;
    if (checked === total) return 100;
    return Math.max(0.1, Math.min(99.9, Math.round(checked / total * 1000) / 10));
  }

  function calendarDates(startDate) {
    const start = parseLocalDate(startDate);
    if (!start) return new Map();
    return new Map(plan.days.map(day => [day.n, dateAfter(start, day.n - 1)]));
  }

  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const onlyKeys = (object, keys) => Object.keys(object).every(key => keys.includes(key));
  const isBoolean = value => typeof value === 'boolean';
  const indexIn = (key, length) => /^(0|[1-9]\d*)$/.test(key) && Number(key) < length;
  const validMap = (object, validKey, validValue) => isObject(object)
    && Object.entries(object).every(([key, value]) => validKey(key) && validValue(value));
  const validHours = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;

  function validDay(day, saved) {
    if (!isObject(saved)) return false;
    const topicKeys = new Set((day.handbook ?? []).flatMap((book, group) => book.topics.map((_, i) => group + '-' + i)));
    const scoreKeys = new Set((assessments.get(day.n) ?? []).flatMap(part => part.tasks.map(task => task.key)));
    const workbookKeys = new Set((day.workbook ?? []).map(item => item.id));
    const indexedBooleans = (value, items) => validMap(value, key => indexIn(key, items?.length ?? 0), isBoolean);
    const fields = {
      blocks: value => Array.isArray(value) && value.length <= day.blocks.length && value.every(isBoolean),
      topics: value => validMap(value, key => topicKeys.has(key), isBoolean),
      udemy: value => indexedBooleans(value, day.udemy),
      handbookDone: value => topicKeys.size > 0 && isBoolean(value),
      udemyDone: value => !!day.udemy?.length && isBoolean(value),
      applied: value => indexedBooleans(value, day.applied),
      verified: isBoolean,
      wb: value => validMap(value, key => workbookKeys.has(key), status =>
        typeof status === 'string' && Object.hasOwn(workbookLabels, status)),
      drill: isBoolean,
      selfTest: value => indexedBooleans(value, day.selfTest),
      scores: value => validMap(value, key => scoreKeys.has(key), score => [0, 0.5, 1].includes(score)),
      actualHours: validHours,
      notes: value => typeof value === 'string',
      manual: value => [null, 'done', 'missed'].includes(value)
    };
    return Object.entries(saved).every(([key, value]) => Object.hasOwn(fields, key) && fields[key](value));
  }

  function validProgress(value) {
    if (!isObject(value) || !onlyKeys(value, ['v', 'startDate', 'ui', 'days']) || value.v !== 1) return false;
    if (value.startDate !== '' && !parseLocalDate(value.startDate)) return false;
    const ui = value.ui;
    return isObject(ui)
      && onlyKeys(ui, ['introOpen', 'openDay', 'week'])
      && validMap(ui.introOpen, key => introIds.has(key), isBoolean)
      && (ui.openDay === null || dayByNumber.get(ui.openDay)?.week === ui.week)
      && weekNumbers.includes(ui.week)
      && validMap(value.days, key => dayByNumber.has(Number(key)) && String(Number(key)) === key,
        saved => isObject(saved))
      && Object.entries(value.days).every(([key, saved]) => validDay(dayByNumber.get(Number(key)), saved));
  }

  function validQuestions(value) {
    return isObject(value) && value.version === 1 && isObject(value.questions)
      && Object.keys(value.questions).length > 0
      && validMap(value.questions, key => questionIds.has(key), question => typeof question === 'string' && !!question.trim());
  }

  function readStorage(key, validate) {
    let raw;
    try {
      raw = localStorage.getItem(key);
    } catch {
      byId('storage-warning').hidden = false;
      return null;
    }
    if (raw === null) return null;
    try {
      const data = JSON.parse(raw);
      return validate(data) ? data : null;
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      byId('storage-warning').hidden = false;
      return false;
    }
  }

  let progress = readStorage(progressKey, validProgress) ?? freshProgress();
  let savedStartDate = progress.startDate;
  let questions = detailsPage ? {} : readStorage(questionsKey, validQuestions)?.questions ?? {};
  let notesSaveTimer;

  function syncSavedPreferences({ keepIntro = true, keepStartDate = true } = {}) {
    if (!keepIntro && !keepStartDate) return;
    const saved = readStorage(progressKey, validProgress);
    if (keepIntro && saved) progress.ui.introOpen = saved.ui.introOpen;
    if (keepStartDate && saved) updateSharedStartDate(saved.startDate);
  }

  function saveProgress(options) {
    clearTimeout(notesSaveTimer);
    notesSaveTimer = undefined;
    syncSavedPreferences(options);
    if (writeStorage(progressKey, progress)) savedStartDate = progress.startDate;
  }

  function dayState(n) {
    return progress.days[n] ?? {};
  }

  function editableDay(n) {
    return progress.days[n] ??= {};
  }

  function workbookStatus(n, id) {
    return dayState(n).wb?.[id] ?? 'unstarted';
  }

  function sectionDone(day, field) {
    const state = dayState(day.n);
    if (state[field] !== undefined) return state[field];
    if (field === 'handbookDone') {
      return day.handbook.every((book, group) => book.topics.every((_, index) => state.topics?.[group + '-' + index]));
    }
    return day.udemy.every((_, index) => state.udemy?.[index]);
  }

  function getDayMetrics(day) {
    const state = dayState(day.n);
    let total = 0;
    let checked = 0;
    function count(value) {
      total += 1;
      if (value) checked += 1;
      return Boolean(value);
    }

    if (day.handbook?.length) count(sectionDone(day, 'handbookDone'));
    if (day.udemy?.length) count(sectionDone(day, 'udemyDone'));
    const appliedDone = (day.applied ?? []).map((_, index) => count(state.applied?.[index])).every(Boolean);
    const verified = !day.done || count(state.verified);
    const workbook = { got: 0, practice: 0, unstarted: 0 };
    let requiredWorkbookDone = true;
    for (const item of day.workbook ?? []) {
      const status = workbookStatus(day.n, item.id);
      workbook[status] += 1;
      if (!count(status !== 'unstarted') && !item.stretch) requiredWorkbookDone = false;
    }
    const drillDone = !day.drill || count(state.drill);
    const correct = (day.selfTest ?? []).filter((_, index) => count(state.selfTest?.[index])).length;
    const attempted = (day.selfTest ?? []).some((_, index) => recorded(state.selfTest?.[index]));
    let points = 0;
    let possible = 0;
    const parts = assessments.get(day.n) ?? [];
    const scored = parts.flatMap(part => part.tasks).map(task => {
      const score = state.scores?.[task.key];
      possible += task.points;
      points += (score ?? 0) * task.points;
      return count(recorded(score));
    }).every(Boolean);

    let requiredDone = appliedDone && verified && requiredWorkbookDone && drillDone;
    if (day.selfTest) requiredDone = attempted;
    if (parts.length) requiredDone = scored;
    let status = checked || attempted || state.actualHours || state.notes?.trim() ? 'in-progress' : 'pending';
    if (requiredDone || state.manual === 'done') status = 'done';
    if (state.manual === 'missed') status = 'missed';

    return { total, checked, status, workbook, correct, attempted, points, possible };
  }

  function chooseDateView() {
    const dates = calendarDates(progress.startDate);
    const todayKey = localDateKey(new Date());
    const today = plan.days.find(day => dates.has(day.n) && localDateKey(dates.get(day.n)) === todayKey);
    if (today) {
      progress.ui.week = today.week;
      progress.ui.openDay = today.n;
    } else if (dates.size && todayKey > localDateKey(dates.get(plan.days.at(-1).n))) {
      progress.ui.week = weekNumbers.at(-1);
      if (dayByNumber.get(progress.ui.openDay)?.week !== progress.ui.week) progress.ui.openDay = null;
    }
  }

  function syncView(revealTab = false) {
    for (const [week, controls] of weekControls) {
      const active = week === progress.ui.week;
      controls.tab.setAttribute('aria-selected', String(active));
      controls.tab.tabIndex = active ? 0 : -1;
      controls.panel.hidden = !active;
      if (active && revealTab) {
        const nav = byId('week-tabs');
        const tabBox = controls.tab.getBoundingClientRect();
        const navBox = nav.getBoundingClientRect();
        if (tabBox.right > navBox.right) nav.scrollLeft += tabBox.right - navBox.right + 4;
        if (tabBox.left < navBox.left) nav.scrollLeft -= navBox.left - tabBox.left + 4;
      }
    }
    for (const [n, controls] of dayControls) controls.card.open = n === progress.ui.openDay;
  }

  function clearDayLink() {
    if (/^#day-\d+$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  }

  function showWeek(week) {
    if (progress.ui.week === week) return;
    clearDayLink();
    progress.ui.week = week;
    progress.ui.openDay = null;
    syncView(true);
    saveProgress();
  }

  function jumpToDay(day) {
    progress.ui.week = day.week;
    progress.ui.openDay = day.n;
    syncView(true);
    saveProgress();
    const { card, summary } = dayControls.get(day.n);
    summary.focus({ preventScroll: true });
    card.scrollIntoView({ block: 'start' });
  }

  function openLinkedDay() {
    const match = /^#day-(\d+)$/.exec(location.hash);
    const day = match && dayByNumber.get(Number(match[1]));
    if (day) jumpToDay(day);
  }

  function tableScroll(table, label) {
    const wrapper = element('div', 'table-scroll', table);
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', label);
    return wrapper;
  }

  function tableHeader(headings) {
    return element('thead', '', element('tr', '', ...headings.map(label => {
      const cell = element('th', '', label);
      cell.scope = 'col';
      return cell;
    })));
  }

  function overviewTable() {
    const rows = plan.days.map(day => {
      const link = element('a', '', 'Day ' + day.n);
      link.href = '../#day-' + day.n;
      const status = element('td');
      overviewStatuses.set(day.n, status);
      const row = element('tr', 'overview-row ' + day.type, element('td', '', link),
        ...[day.weekday, day.subject, day.title, minutesLabel(day.total)].map(text => element('td', '', text)), status);
      row.addEventListener('click', event => {
        if (event.target.closest('a') || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        location.assign(link.href);
      });
      return row;
    });
    return tableScroll(element('table', '', tableHeader(['Day', 'Weekday', 'Subject', 'Focus', 'Planned time', 'Status']),
      element('tbody', '', ...rows)), '30-day overview table');
  }

  function introBlock(block, title) {
    switch (block.t) {
      case 'h': return element('h3', '', block.x);
      case 'p': return element('p', '', block.x);
      case 'note': return element('p', 'callout', block.x);
      case 'ul':
      case 'ol': return element(block.t, '', ...block.items.map(item => element('li', '', item)));
      case 'table': {
        const rows = block.rows.map(row => element('tr', '', ...row.map(cell => element('td', '', cell))));
        return tableScroll(element('table', '', tableHeader(block.head), element('tbody', '', ...rows)), title + ' table');
      }
      case 'links': return element('div', 'downloads', ...block.items.map(([label, href]) => {
        const link = element('a', 'download', label);
        link.href = '../' + href;
        link.download = '';
        return link;
      }));
      case 'overview': return overviewTable();
    }
  }

  function renderIntro() {
    detailsPage.replaceChildren(...plan.intro.map(section => {
      const summary = element('summary', '', section.title);
      const content = element('div', 'intro-body', ...section.blocks.map(block => introBlock(block, section.title)));
      const details = element('details', 'intro-card', summary, content);
      details.id = section.id;
      introControls.set(section.id, details);
      summary.addEventListener('click', event => {
        event.preventDefault();
        setIntroOpen(section.id, !details.open);
      });
      return details;
    }));
  }

  function refreshDetails() {
    for (const [id, details] of introControls) details.open = !!progress.ui.introOpen[id];
    for (const day of plan.days) {
      const { status, checked, total } = getDayMetrics(day);
      const cell = overviewStatuses.get(day.n);
      const pct = percent(checked, total) + '%';
      cell.textContent = status === 'done' ? '✓' : status === 'missed' ? '✗' : pct;
      cell.className = status;
      cell.setAttribute('aria-label', dayLabels[status] + ' · ' + pct);
    }
  }

  function setIntroOpen(id, open) {
    progress = readStorage(progressKey, validProgress) ?? progress;
    progress.ui.introOpen[id] = open;
    writeStorage(progressKey, progress);
    refreshDetails();
  }

  function openLinkedIntro() {
    const id = location.hash.slice(1);
    const details = introControls.get(id);
    if (!details) return;
    if (!details.open) setIntroOpen(id, true);
    details.scrollIntoView({ block: 'start' });
  }

  function updateDay(n, field, value, key) {
    const state = editableDay(n);
    if (key === undefined) state[field] = value;
    else {
      state[field] ??= {};
      if (value === undefined) delete state[field][key];
      else state[field][key] = value;
    }
    saveProgress();
    refreshMetrics();
  }

  function check(day, field, label, key, orderedLabel) {
    const state = dayState(day.n);
    const input = element('input');
    input.type = 'checkbox';
    input.checked = field === 'handbookDone' || field === 'udemyDone' ? sectionDone(day, field)
      : !!(key === undefined ? state[field] : state[field]?.[key]);
    if (orderedLabel) input.setAttribute('aria-label', orderedLabel);
    input.addEventListener('change', () => updateDay(day.n, field, input.checked, key));
    return element('label', 'check', input, element('span', '', label));
  }

  function section(title, ...content) {
    return element('section', 'day-section', element('h3', '', title), ...content);
  }

  function labeledField(id, label, control) {
    const caption = element('label', 'field-label', label);
    caption.htmlFor = id;
    control.id = id;
    return element('div', '', caption, control);
  }

  function timePlan(day) {
    const rows = day.blocks.map(block => element('div', 'block-row',
      element('dt', '', block.label), element('dd', 'duration', minutesLabel(block.min))));
    rows.push(element('div', 'block-row time-total total', element('dt', '', 'Total'),
      element('dd', 'duration', minutesLabel(day.total))));
    const hours = element('input');
    hours.type = 'number';
    hours.min = '0';
    hours.step = '0.25';
    hours.inputMode = 'decimal';
    hours.value = dayState(day.n).actualHours ?? '';
    hours.addEventListener('input', () => {
      if (hours.validity.badInput) return;
      const value = hours.value === '' ? 0 : hours.valueAsNumber;
      if (validHours(value)) updateDay(day.n, 'actualHours', value);
    });
    return section('Time plan', element('dl', 'time-blocks', ...rows),
      labeledField('hours-' + day.n, 'Actual hours today', hours));
  }

  function studySection(day, title, field, ...content) {
    const toggle = check(day, field, 'Done', undefined, title + ' done');
    toggle.classList.add('section-check');
    return element('section', 'day-section',
      element('div', 'day-section-heading', element('h3', '', title), toggle), ...content);
  }

  function handbookTopics(day) {
    return studySection(day, 'Handbook topics', 'handbookDone', ...day.handbook.flatMap(book => [
      element('p', 'group-title', book.book),
      element('ul', '', ...book.topics.map(topic => element('li', '', topic)))
    ]));
  }

  function udemyLectures(day) {
    const rows = day.udemy.map(item => element('tr', '',
      element('td', '', item.section), element('td', '', item.lecture),
      element('td', '', item.duration)));
    const totalLabel = element('td', '', 'Total');
    totalLabel.colSpan = 2;
    const table = element('table', '', tableHeader(['Section', 'Lecture', 'Duration']),
      element('tbody', '', ...rows), element('tfoot', 'total',
        element('tr', '', totalLabel, element('td', '', minutesLabel(day.udemyMin)))));
    const content = [tableScroll(table, 'Day ' + day.n + ' Udemy lectures')];
    if (day.udemy_note) content.push(element('p', 'muted small', day.udemy_note));
    return studySection(day, 'Udemy lectures', 'udemyDone', ...content);
  }

  function appliedPractice(day) {
    const content = [];
    if (day.applied) {
      content.push(element('ol', 'check-list', ...day.applied.map((task, index) =>
        element('li', '', check(day, 'applied', task, index)))));
    }
    if (day.done) {
      content.push(element('div', 'callout verified-box', element('p', '', element('strong', '', 'Done when: '), day.done),
        check(day, 'verified', 'Verified')));
    }
    return section('Applied Practice', ...content);
  }

  function assessment(day, controls) {
    const content = assessments.get(day.n).flatMap(part => {
      const nodes = [element('p', 'group-title', part.title)];
      if (part.instruction) nodes.push(element('p', '', part.instruction));
      for (const task of part.tasks) {
        const select = element('select');
        select.setAttribute('aria-label', 'Score for ' + task.label);
        for (const mark of ['', '0', '0.5', '1']) {
          const option = element('option', '', mark || '—');
          option.value = mark;
          select.append(option);
        }
        select.value = dayState(day.n).scores?.[task.key] ?? '';
        select.addEventListener('change', () => updateDay(day.n, 'scores',
          select.value === '' ? undefined : Number(select.value), task.key));
        const text = task.points === 1 ? task.label : task.label + ' (' + task.points + ' marks)';
        nodes.push(element('label', 'score-row', element('span', '', text), select));
      }
      return nodes;
    });
    controls.score = element('p', 'total');
    controls.score.setAttribute('aria-live', 'polite');
    return section('Assessment tasks', ...content, controls.score, element('p', 'callout small', day.scoring));
  }

  function weeklyTest(day, controls) {
    controls.selfTest = element('p', 'total');
    controls.selfTest.setAttribute('aria-live', 'polite');
    controls.recordTest = button('Record self-test attempt', '', () => {
      const state = editableDay(day.n);
      state.selfTest = Object.fromEntries(day.selfTest.map((_, index) => [index, !!state.selfTest?.[index]]));
      saveProgress();
      refreshMetrics();
    });
    controls.review = element('div', 'review-list');
    controls.reviewTitle = element('p', 'group-title', 'Workbook questions to revisit');
    controls.reviewTitle.tabIndex = -1;
    return section('Weekly self-test', element('p', 'muted', day.sun_focus),
      element('ol', 'check-list', ...day.selfTest.map((task, index) =>
        element('li', '', check(day, 'selfTest', task, index, 'Correct: ' + task)))),
      controls.selfTest, element('div', '', controls.recordTest), controls.reviewTitle, controls.review);
  }

  function cycleWorkbook(n, id, reviewWeek) {
    updateDay(n, 'wb', reviewWeek ? 'got' : nextWorkbookStatus[workbookStatus(n, id)], id);
    if (reviewWeek) dayControls.get(reviewWeek).reviewTitle.focus({ preventScroll: true });
    refreshWorkbookReview(dayByNumber.get(n).week);
  }

  function workbookButton(n, item, reviewDay) {
    const toggle = button('', 'workbook-button', () => cycleWorkbook(n, item.id, reviewDay));
    setWorkbookButton(toggle, n, item.id, reviewDay);
    return toggle;
  }

  function setWorkbookButton(toggle, n, id, reviewDay) {
    const current = workbookStatus(n, id);
    const next = reviewDay ? 'got' : nextWorkbookStatus[current];
    toggle.dataset.status = current;
    toggle.textContent = workbookLabels[current];
    toggle.setAttribute('aria-label', id + ' · ' + workbookLabels[current] + ' · change to ' + workbookLabels[next]);
    toggle.title = 'Change to ' + workbookLabels[next];
  }

  function refreshWorkbookReview(week) {
    const sunday = plan.days.find(day => day.week === week && day.selfTest);
    if (!sunday) return;
    const controls = dayControls.get(sunday.n);
    const rows = plan.days.filter(day => day.week === week && day.n < sunday.n).flatMap(day =>
      (day.workbook ?? []).filter(item => workbookStatus(day.n, item.id) === 'practice').map(item =>
        element('div', 'review-row', element('span', '', item.id + ' · Day ' + day.n), workbookButton(day.n, item, sunday.n))));
    if (!rows.length) rows.push(element('p', 'muted small', 'No questions marked Needs Practice this week.'));
    controls.review.replaceChildren(...rows);
  }

  function workbookSection(day, controls) {
    const items = day.workbook.map(item => {
      const id = element('span', 'workbook-id', item.id);
      const header = element('div', '', id);
      if (item.stretch) header.append(element('span', 'chip', 'Stretch'));
      header.append(element('p', 'muted small', [item.level, item.ref, item.type, item.min + ' min'].join(' · ')));
      const toggle = workbookButton(day.n, item);
      const question = element('div', 'question');
      controls.workbook.set(item.id, { toggle, question });
      return element('div', 'workbook-item', header, toggle, question);
    });
    return section('Workbook questions', element('div', 'workbook-list', ...items));
  }

  function refreshQuestions() {
    const count = Object.keys(questions).length;
    byId('question-count').textContent = count + (count === 1 ? ' question loaded' : ' questions loaded');
    byId('question-count').hidden = !count;
    byId('remove-questions').hidden = !count;
    for (const controls of dayControls.values()) {
      for (const [id, { question }] of controls.workbook) {
        const content = Object.hasOwn(questions, id)
          ? element('details', '', element('summary', 'small', 'Show question'), element('p', '', questions[id]))
          : element('p', 'muted small', 'Question text: see Workbook (ref above) or import questions');
        question.replaceChildren(content);
      }
    }
  }

  function dayCard(day) {
    const date = element('span', 'day-date');
    const badge = element('span', 'today-badge', 'TODAY');
    const status = element('span', 'status');
    const bar = element('progress');
    bar.max = 100;
    bar.setAttribute('aria-label', 'Day ' + day.n + ' progress');
    const percentLabel = element('span', 'day-percent');
    const summary = element('summary', '',
      element('span', 'day-top', 'Day ' + day.n + ' · ' + day.weekday, date, badge),
      element('span', 'day-title', day.title),
      element('span', 'day-meta', element('span', 'chip', day.subject), minutesLabel(day.total) + ' planned',
        bar, percentLabel, status));
    const body = element('div', 'day-body');
    const card = element('details', 'day-card', summary, body);
    card.id = 'day-' + day.n;
    summary.addEventListener('click', event => {
      event.preventDefault();
      clearDayLink();
      progress.ui.openDay = card.open ? null : day.n;
      syncView();
      saveProgress();
    });

    const controls = { card, summary, date, badge, status, bar, percentLabel, workbook: new Map() };
    dayControls.set(day.n, controls);
    const brief = element('div', 'day-brief');
    if (day.why) brief.append(section('Why today matters', element('p', '', day.why)));
    if (day.blocks) brief.append(timePlan(day));
    if (brief.childElementCount) body.append(brief);
    if (day.handbook?.length) body.append(handbookTopics(day));
    if (day.udemy?.length) body.append(udemyLectures(day));
    if (day.applied || day.done) body.append(appliedPractice(day));
    if (assessments.has(day.n)) body.append(assessment(day, controls));
    if (day.selfTest) body.append(weeklyTest(day, controls));
    if (day.workbook?.length) body.append(workbookSection(day, controls));
    if (day.drill) body.append(section('Interview drill', check(day, 'drill', day.drill)));

    const notes = element('textarea');
    notes.value = dayState(day.n).notes ?? '';
    notes.addEventListener('input', () => {
      editableDay(day.n).notes = notes.value;
      clearTimeout(notesSaveTimer);
      notesSaveTimer = setTimeout(saveProgress, 350);
    });
    notes.addEventListener('blur', () => {
      if (notesSaveTimer !== undefined) saveProgress();
      refreshMetrics();
    });
    controls.complete = button('Mark day complete', '', () => {
      updateDay(day.n, 'manual', dayState(day.n).manual === 'done' ? null : 'done');
    });
    controls.miss = button('Mark day missed', 'danger', () => {
      updateDay(day.n, 'manual', dayState(day.n).manual === 'missed' ? null : 'missed');
    });
    body.append(element('div', 'day-section', labeledField('notes-' + day.n, 'Notes', notes)),
      element('div', 'day-actions', controls.complete, controls.miss));
    return card;
  }

  function renderWeeks() {
    dayControls.clear();
    weekControls.clear();
    const tabs = [];
    const panels = [];
    for (const week of weekNumbers) {
      const tab = button('Week ' + week, 'week-tab', () => showWeek(week));
      tab.id = 'tab-' + week;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'week-' + week);
      tab.addEventListener('keydown', event => {
        const index = weekNumbers.indexOf(week);
        let target;
        if (event.key === 'ArrowLeft') target = weekNumbers.at(index - 1);
        if (event.key === 'ArrowRight') target = weekNumbers[(index + 1) % weekNumbers.length];
        if (event.key === 'Home') target = weekNumbers[0];
        if (event.key === 'End') target = weekNumbers.at(-1);
        if (target === undefined) return;
        event.preventDefault();
        showWeek(target);
        weekControls.get(target).tab.focus({ preventScroll: true });
      });
      const panel = element('section', 'week-panel', ...plan.days.filter(day => day.week === week).map(dayCard));
      panel.id = 'week-' + week;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      weekControls.set(week, { tab, panel });
      tabs.push(tab);
      panels.push(panel);
    }
    byId('week-tabs').replaceChildren(...tabs);
    byId('weeks').replaceChildren(...panels);
  }

  function refreshMetrics() {
    const dates = calendarDates(progress.startDate);
    const todayKey = localDateKey(new Date());
    const weeks = new Map(weekNumbers.map(week => [week, { checked: 0, total: 0 }]));
    const workbook = { got: 0, practice: 0, unstarted: 0 };
    let total = 0;
    let checked = 0;
    let done = 0;
    let hours = 0;
    let streak = 0;

    for (const day of plan.days) {
      const metrics = getDayMetrics(day);
      const controls = dayControls.get(day.n);
      const state = dayState(day.n);
      const date = dates.get(day.n);
      const dateKey = date ? localDateKey(date) : '';
      const today = dateKey === todayKey;
      controls.date.textContent = date ? '· ' + dateFormat.format(date) : '';
      controls.date.hidden = !date;
      controls.badge.hidden = !today;
      controls.card.classList.toggle('today', today);
      const pct = percent(metrics.checked, metrics.total);
      controls.bar.value = pct;
      controls.percentLabel.textContent = pct + '%';
      controls.status.textContent = dayLabels[metrics.status];
      controls.status.dataset.status = metrics.status;
      controls.complete.textContent = state.manual === 'done' ? 'Clear complete override' : 'Mark day complete';
      controls.miss.textContent = state.manual === 'missed' ? 'Clear missed override' : 'Mark day missed';

      if (controls.score) controls.score.textContent = 'Score · ' + metrics.points + ' / ' + metrics.possible;
      if (controls.selfTest) {
        controls.selfTest.textContent = metrics.correct + '/' + day.selfTest.length + (metrics.correct >= 5 ? ' · Pass ✓' : '');
        controls.recordTest.textContent = metrics.attempted ? 'Self-test attempt recorded' : 'Record self-test attempt';
        controls.recordTest.disabled = metrics.attempted;
      }
      for (const [id, { toggle }] of controls.workbook) setWorkbookButton(toggle, day.n, id);

      total += metrics.total;
      checked += metrics.checked;
      weeks.get(day.week).checked += metrics.checked;
      weeks.get(day.week).total += metrics.total;
      if (metrics.status === 'done') done += 1;
      hours += state.actualHours ?? 0;
      for (const key of Object.keys(workbook)) workbook[key] += metrics.workbook[key];
      if (dateKey && dateKey <= todayKey) streak = metrics.status === 'done' ? streak + 1 : 0;
    }

    for (const [week, { tab }] of weekControls) {
      const counts = weeks.get(week);
      tab.textContent = 'Week ' + week + ' (' + percent(counts.checked, counts.total) + '%)';
    }
    byId('completed-stat').textContent = done + ' / ' + plan.days.length;
    byId('progress-stat').textContent = percent(checked, total) + '%';
    byId('hours-stat').textContent = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(hours) + ' h';
    byId('got-stat').textContent = workbook.got;
    byId('practice-stat').textContent = workbook.practice;
    byId('unstarted-stat').textContent = workbook.unstarted;
    byId('streak-stat').textContent = streak + (streak === 1 ? ' day' : ' days');
  }

  function syncDate() {
    syncDatePicker(byId('start-date'), byId('start-warning'), progress.startDate);
  }

  function applyStartDate(date) {
    clearDayLink();
    progress.startDate = date;
    progress.ui.week = 1;
    progress.ui.openDay = null;
    chooseDateView();
    syncDate();
    syncView(true);
    refreshMetrics();
  }

  function updateSharedStartDate(date) {
    if (date === savedStartDate) return;
    savedStartDate = date;
    if (date !== progress.startDate) applyStartDate(date);
  }

  function syncSharedStartDate() {
    const saved = readStorage(progressKey, validProgress);
    updateSharedStartDate(saved?.startDate ?? '');
  }

  function render() {
    syncDate();
    renderWeeks();
    syncView(true);
    refreshMetrics();
    refreshQuestions();
    weekNumbers.forEach(refreshWorkbookReview);
  }

  function message(text, warning = false) {
    const notice = byId('message');
    notice.hidden = false;
    notice.textContent = text;
    notice.classList.toggle('warning', warning);
  }

  function filePicker(buttonId, inputId, validate, apply, errorMessage) {
    const input = byId(inputId);
    byId(buttonId).addEventListener('click', () => input.click());
    input.addEventListener('change', async () => {
      const [file] = input.files;
      input.value = '';
      if (!file) return;
      let data;
      try {
        data = JSON.parse(await file.text());
        if (!validate(data)) throw new Error();
      } catch {
        message(errorMessage, true);
        return;
      }
      apply(data);
    });
  }

  if (detailsPage) {
    byId('details-plan-title').textContent = plan.title;
    renderIntro();
    refreshDetails();
    openLinkedIntro();
    window.addEventListener('hashchange', openLinkedIntro);
    const syncDetails = () => {
      progress = readStorage(progressKey, validProgress) ?? freshProgress();
      refreshDetails();
    };
    window.addEventListener('storage', event => {
      if (event.key === progressKey || event.key === null) syncDetails();
    });
    window.addEventListener('pageshow', event => {
      if (event.persisted) syncDetails();
    });
    return;
  }

  byId('plan-title').textContent = plan.title;
  byId('plan-target').textContent = plan.target;
  byId('start-date').addEventListener('change', event => {
    const date = event.target.value;
    if (event.target.validity.badInput || (date && !parseLocalDate(date))) {
      syncDate();
      return;
    }
    if (date === progress.startDate) return;
    applyStartDate(date);
    saveProgress({ keepStartDate: false });
  });

  byId('export-progress').addEventListener('click', () => {
    syncSavedPreferences();
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = element('a');
    link.href = url;
    link.download = 'da30-plan-progress-' + localDateKey(new Date()) + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  filePicker('import-progress', 'progress-file', validProgress, data => {
    if (!window.confirm('Replace the current plan progress with this backup?')) return;
    clearDayLink();
    progress = data;
    saveProgress({ keepIntro: false, keepStartDate: false });
    render();
    message('Progress imported.');
  }, 'That file is not a valid DA Plan progress backup.');

  filePicker('import-questions', 'questions-file', validQuestions, data => {
    questions = data.questions;
    writeStorage(questionsKey, { version: 1, questions });
    byId('message').hidden = true;
    refreshQuestions();
  }, 'That file is not a valid Workbook questions file.');

  byId('remove-questions').addEventListener('click', () => {
    questions = {};
    writeStorage(questionsKey, null);
    refreshQuestions();
    byId('import-questions').focus();
    message('Workbook question text removed.');
  });

  byId('reset-progress').addEventListener('click', () => {
    if (!window.confirm('Reset DA Plan progress and clear the shared start date in this browser?')) return;
    clearDayLink();
    progress = freshProgress();
    clearTimeout(notesSaveTimer);
    notesSaveTimer = undefined;
    if (writeStorage(progressKey, null)) savedStartDate = '';
    render();
    message('Plan progress reset.');
  });

  window.addEventListener('pagehide', () => {
    if (notesSaveTimer !== undefined) saveProgress();
  });
  window.addEventListener('storage', event => {
    if (event.key === progressKey || event.key === null) syncSharedStartDate();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) syncSharedStartDate();
  });
  chooseDateView();
  render();
  window.addEventListener('load', openLinkedDay, { once: true });
  window.addEventListener('hashchange', openLinkedDay);
})();
