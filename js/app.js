(function () {
  'use strict';

  const STORAGE_KEY = 'study-accountability-aug2026';

  const { progressKey, localDateKey, parseLocalDate, dateAfter, syncDatePicker, readStartDate, writeStartDate } = window.StudyCalendar;
  const WEEK_COUNT = 4;
  const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const SLOT_TIMES = [
    ['10:00', '11:30'],
    ['12:00', '13:30'],
    ['14:30', '16:30'],
    ['18:30', '20:30']
  ];
  const dailyMinutes = SLOT_TIMES.reduce((total, [start, end]) => total + minuteOfDay(end) - minuteOfDay(start), 0);
  const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const weekdayFormat = new Intl.DateTimeFormat('en-IN', { weekday: 'long' });
  const startPicker = document.getElementById('start-date');
  const startWarning = document.getElementById('start-warning');
  const storageWarning = document.getElementById('date-storage-warning');

  const STATUS_CYCLE = ['pending', 'done', 'missed'];
  const STATUS_ICON = { pending: '○', done: '✓', missed: '✗' };

  let data = loadData();
  let startDate = '';
  let weeks = [];
  let activeWeek;

  function minuteOfDay(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    return hours + ' h' + (remainder ? ' ' + remainder + ' min' : '');
  }

  function buildWeeks(start, todayKey) {
    return Array.from({ length: WEEK_COUNT }, (_, weekIndex) => {
      const id = weekIndex + 1;
      const days = WEEKDAYS.map((name, dayIndex) => {
        const date = start ? dateAfter(start, weekIndex * 7 + dayIndex) : null;
        const day = {
          name: date ? weekdayFormat.format(date) : name,
          date,
          today: date ? localDateKey(date) === todayKey : false
        };
        const dayId = 'w' + id + '-d' + (dayIndex + 1);
        if (dayIndex === WEEKDAYS.length - 1) return { ...day, testId: dayId + '-test' };
        const slots = SLOT_TIMES.map(([from, to], slotIndex) => ({
          id: dayId + '-s' + (slotIndex + 1),
          label: 'Slot ' + (slotIndex + 1),
          time: from + ' – ' + to
        }));
        return { ...day, slots };
      });
      const range = start ? dateFormat.format(days[0].date) + ' – ' + dateFormat.format(days.at(-1).date) : '';
      return { id, days, range, label: 'Week ' + id };
    });
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getEntry(id) {
    if (!data[id]) {
      data[id] = { status: 'pending', subject: '' };
    }
    return data[id];
  }

  function loadStartDate() {
    try {
      const date = readStartDate();
      storageWarning.hidden = true;
      return date;
    } catch {
      storageWarning.hidden = false;
      return startDate;
    }
  }

  function getCurrentWeekId(todayKey) {
    if (!startDate || todayKey < startDate) return 1;
    return weeks.find(week => week.days.some(day => day.today))?.id ?? weeks.at(-1).id;
  }

  function dayHeading(day) {
    const date = day.date ? ' <span class="day-date">' + dateFormat.format(day.date) + '</span>' : '';
    const badge = day.today ? ' <span class="day-today">TODAY</span>' : '';
    return '<span class="day-name">' + day.name + '</span>' + date + badge;
  }

  function getAllSlotIds(week) {
    const ids = [];
    week.days.forEach(function (day) {
      if (day.testId) {
        ids.push(day.testId);
      } else {
        day.slots.forEach(function (slot) {
          ids.push(slot.id);
        });
      }
    });
    return ids;
  }

  function getWeekStats(week) {
    const ids = getAllSlotIds(week);
    let done = 0, missed = 0, pending = 0;
    ids.forEach(function (id) {
      const status = getEntry(id).status;
      if (status === 'done') done++;
      else if (status === 'missed') missed++;
      else pending++;
    });
    const total = ids.length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    return { done, missed, pending, total, percent };
  }

  function getOverallStats() {
    let done = 0, missed = 0, pending = 0, total = 0;
    weeks.forEach(function (week) {
      const s = getWeekStats(week);
      done += s.done;
      missed += s.missed;
      pending += s.pending;
      total += s.total;
    });
    const percent = total ? Math.round((done / total) * 100) : 0;
    return { done, missed, pending, total, percent };
  }

  function cycleStatus(current) {
    const idx = STATUS_CYCLE.indexOf(current);
    return STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
  }

  function renderStatusButton(id, entry) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'status-toggle ' + entry.status;
    btn.dataset.id = id;
    btn.title = 'Click: Pending → Done ✓ → Missed ✗';
    btn.textContent = STATUS_ICON[entry.status];
    btn.addEventListener('click', function () {
      const e = getEntry(id);
      e.status = cycleStatus(e.status);
      saveData();
      btn.className = 'status-toggle ' + e.status;
      btn.textContent = STATUS_ICON[e.status];
      updateAllStats();
    });
    return btn;
  }

  function renderSlotRow(slot) {
    const entry = getEntry(slot.id);
    const row = document.createElement('div');
    row.className = 'slot-row';

    row.appendChild(renderStatusButton(slot.id, entry));

    const label = document.createElement('span');
    label.className = 'slot-label';
    label.textContent = slot.label;
    row.appendChild(label);

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'subject-input';
    input.placeholder = 'Subject name (fill later)';
    input.value = entry.subject;
    input.dataset.id = slot.id;
    input.addEventListener('input', function () {
      getEntry(slot.id).subject = input.value;
      saveData();
    });
    row.appendChild(input);

    const time = document.createElement('span');
    time.className = 'slot-time';
    time.textContent = slot.time;
    row.appendChild(time);

    return row;
  }

  function renderTestDay(day) {
    const entry = getEntry(day.testId);
    const card = document.createElement('article');
    card.className = 'day-card';

    const header = document.createElement('div');
    header.className = 'day-header';
    header.innerHTML = '<div>' + dayHeading(day) + '</div>';
    card.appendChild(header);

    const body = document.createElement('div');
    body.className = 'sunday-card';

    const testBlock = document.createElement('div');
    testBlock.className = 'sunday-test';

    const testTitle = document.createElement('div');
    testTitle.className = 'sunday-test-title';
    testTitle.textContent = '📝 Weekly Test — 9:00 AM to 12:00 PM';
    testBlock.appendChild(testTitle);

    const testRow = document.createElement('div');
    testRow.className = 'slot-row';
    testRow.style.gridTemplateColumns = 'auto 1fr auto';

    testRow.appendChild(renderStatusButton(day.testId, entry));

    const testInput = document.createElement('input');
    testInput.type = 'text';
    testInput.className = 'subject-input';
    testInput.placeholder = 'Test subjects (fill later)';
    testInput.value = entry.subject;
    testInput.addEventListener('input', function () {
      getEntry(day.testId).subject = testInput.value;
      saveData();
    });
    testRow.appendChild(testInput);

    const testTime = document.createElement('span');
    testTime.className = 'slot-time';
    testTime.textContent = '9:00 AM – 12:00 PM';
    testRow.appendChild(testTime);

    testBlock.appendChild(testRow);
    body.appendChild(testBlock);

    const enjoy = document.createElement('div');
    enjoy.className = 'enjoy-message';
    enjoy.innerHTML =
      '<span>🌴</span>' +
      'Test done? Ab rest karo — enjoy your day!<br>' +
      '<small style="opacity:0.7">You earned it. Kal se phir grind. 💪</small>';
    body.appendChild(enjoy);

    card.appendChild(body);
    return card;
  }

  function renderWeekday(day) {
    const card = document.createElement('article');
    card.className = 'day-card';

    const dayIds = day.slots.map(function (s) { return s.id; });
    let dayDone = 0;
    dayIds.forEach(function (id) {
      if (getEntry(id).status === 'done') dayDone++;
    });

    const header = document.createElement('div');
    header.className = 'day-header';
    header.innerHTML =
      '<div>' + dayHeading(day) + '</div>' +
      '<span class="day-progress">' + dayDone + '/' + day.slots.length + ' done</span>';
    card.appendChild(header);

    const list = document.createElement('div');
    list.className = 'slots-list';
    day.slots.forEach(function (slot) {
      list.appendChild(renderSlotRow(slot));
    });

    const hint = document.createElement('p');
    hint.className = 'status-hint';
    hint.textContent = 'Tip: Button click karo — ○ pending → ✓ studied → ✗ missed';
    list.appendChild(hint);

    card.appendChild(list);
    return card;
  }

  function renderDonut(stats) {
    const total = stats.total || 1;
    const donePct = (stats.done / total) * 100;
    const missedPct = (stats.missed / total) * 100;
    const pendingPct = 100 - donePct - missedPct;

    const gradient =
      'conic-gradient(' +
      'var(--done) 0% ' + donePct + '%, ' +
      'var(--missed) ' + donePct + '% ' + (donePct + missedPct) + '%, ' +
      'var(--pending) ' + (donePct + missedPct) + '% 100%)';

    return (
      '<div class="donut-wrap">' +
        '<div class="donut" style="background:' + gradient + '">' +
          '<div class="donut-hole">' + stats.percent + '%</div>' +
        '</div>' +
        '<div class="legend">' +
          '<div class="legend-item"><span class="legend-dot done"></span> Done: ' + stats.done + '</div>' +
          '<div class="legend-item"><span class="legend-dot missed"></span> Missed: ' + stats.missed + '</div>' +
          '<div class="legend-item"><span class="legend-dot pending"></span> Pending: ' + stats.pending + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderWeekPanel(week) {
    const stats = getWeekStats(week);
    const total = stats.total || 1;

    const panel = document.createElement('section');
    panel.className = 'week-panel' + (week.id === activeWeek ? ' active' : '');
    panel.id = 'week-' + week.id;

    panel.innerHTML =
      '<div class="week-header">' +
        '<div class="week-title">' + week.label + (week.range ? ' · ' + week.range : '') + '</div>' +
        '<div class="week-meta">Four slots per study day · Weekly test on Day 7</div>' +
        '<div class="progress-section">' +
          '<div class="progress-label-row">' +
            '<span>Week Progress</span>' +
            '<span><strong>' + stats.done + '</strong> / ' + stats.total + ' slots completed (' + stats.percent + '%)</span>' +
          '</div>' +
          '<div class="progress-bar-track">' +
            '<div class="progress-segment done" style="width:' + (stats.done / total * 100) + '%"></div>' +
            '<div class="progress-segment missed" style="width:' + (stats.missed / total * 100) + '%"></div>' +
            '<div class="progress-segment pending" style="width:' + (stats.pending / total * 100) + '%"></div>' +
          '</div>' +
          '<div class="chart-row">' +
            '<div class="mini-chart">' +
              '<div class="mini-chart-title">Completion Breakdown</div>' +
              renderDonut(stats) +
            '</div>' +
            '<div class="mini-chart">' +
              '<div class="mini-chart-title">Daily Target</div>' +
              '<div style="font-size:0.85rem;color:var(--text-muted);padding:0.5rem 0">' +
                '<strong style="color:var(--accent)">' + formatDuration(dailyMinutes) + '</strong> per study day<br><br>' +
                'Study time (6 days): <strong style="color:var(--text)">' + formatDuration(dailyMinutes * 6) + '</strong><br>' +
                'Plus weekly test (3 hours)' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    week.days.forEach(function (day) {
      if (day.testId) {
        panel.appendChild(renderTestDay(day));
      } else {
        panel.appendChild(renderWeekday(day));
      }
    });

    return panel;
  }

  function renderWeekNav() {
    const nav = document.getElementById('weekNav');
    nav.innerHTML = '';
    weeks.forEach(function (week) {
      const stats = getWeekStats(week);
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'week-tab' + (week.id === activeWeek ? ' active' : '');
      tab.textContent = week.label + ' (' + stats.percent + '%)';
      tab.addEventListener('click', function () {
        activeWeek = week.id;
        document.querySelectorAll('.week-tab').forEach(function (t) { t.classList.remove('active'); });
        document.querySelectorAll('.week-panel').forEach(function (p) { p.classList.remove('active'); });
        tab.classList.add('active');
        document.getElementById('week-' + week.id).classList.add('active');
      });
      nav.appendChild(tab);
    });
  }

  function updateAllStats() {
    const overall = getOverallStats();
    document.getElementById('totalDone').textContent = overall.done;
    document.getElementById('totalMissed').textContent = overall.missed;
    document.getElementById('totalPending').textContent = overall.pending;
    document.getElementById('overallPercent').textContent = overall.percent + '%';

    weeks.forEach(function (week) {
      const panel = document.getElementById('week-' + week.id);
      if (!panel) return;

      const stats = getWeekStats(week);
      const total = stats.total || 1;

      const doneSeg = panel.querySelector('.progress-segment.done');
      const missedSeg = panel.querySelector('.progress-segment.missed');
      const pendingSeg = panel.querySelector('.progress-segment.pending');
      if (doneSeg) doneSeg.style.width = (stats.done / total * 100) + '%';
      if (missedSeg) missedSeg.style.width = (stats.missed / total * 100) + '%';
      if (pendingSeg) pendingSeg.style.width = (stats.pending / total * 100) + '%';

      const labelRow = panel.querySelector('.progress-label-row span:last-child');
      if (labelRow) {
        labelRow.innerHTML = '<strong>' + stats.done + '</strong> / ' + stats.total + ' slots completed (' + stats.percent + '%)';
      }

      const donut = panel.querySelector('.donut');
      const donutHole = panel.querySelector('.donut-hole');
      if (donut && donutHole) {
        const donePct = (stats.done / total) * 100;
        const missedPct = (stats.missed / total) * 100;
        donut.style.background =
          'conic-gradient(var(--done) 0% ' + donePct + '%, var(--missed) ' + donePct + '% ' + (donePct + missedPct) + '%, var(--pending) ' + (donePct + missedPct) + '% 100%)';
        donutHole.textContent = stats.percent + '%';
      }

      const legend = panel.querySelector('.legend');
      if (legend) {
        legend.innerHTML =
          '<div class="legend-item"><span class="legend-dot done"></span> Done: ' + stats.done + '</div>' +
          '<div class="legend-item"><span class="legend-dot missed"></span> Missed: ' + stats.missed + '</div>' +
          '<div class="legend-item"><span class="legend-dot pending"></span> Pending: ' + stats.pending + '</div>';
      }

      week.days.forEach(function (day) {
        if (day.testId) return;
        const dayDone = day.slots.filter(function (s) { return getEntry(s.id).status === 'done'; }).length;
        const cards = panel.querySelectorAll('.day-card');
        cards.forEach(function (card) {
          const nameEl = card.querySelector('.day-name');
          if (nameEl && nameEl.textContent === day.name) {
            const prog = card.querySelector('.day-progress');
            if (prog) prog.textContent = dayDone + '/' + day.slots.length + ' done';
          }
        });
      });
    });

    const tabs = document.querySelectorAll('.week-tab');
    weeks.forEach(function (week, i) {
      const stats = getWeekStats(week);
      if (tabs[i]) tabs[i].textContent = week.label + ' (' + stats.percent + '%)';
    });
  }

  function renderCalendar(date) {
    startDate = date;
    syncDatePicker(startPicker, startWarning, startDate);
    const todayKey = localDateKey(new Date());
    weeks = buildWeeks(parseLocalDate(startDate), todayKey);
    activeWeek = getCurrentWeekId(todayKey);
    document.getElementById('mainContent').replaceChildren(...weeks.map(renderWeekPanel));
    renderWeekNav();
    updateAllStats();
  }

  function syncSharedStartDate() {
    const date = loadStartDate();
    if (date !== startDate) renderCalendar(date);
  }

  function init() {
    renderCalendar(loadStartDate());

    startPicker.addEventListener('change', function () {
      const date = startPicker.value;
      if (startPicker.validity.badInput || (date && !parseLocalDate(date))) {
        syncDatePicker(startPicker, startWarning, startDate);
        return;
      }
      if (date === startDate) return;
      try {
        writeStartDate(date);
        storageWarning.hidden = true;
      } catch {
        storageWarning.hidden = false;
        syncDatePicker(startPicker, startWarning, startDate);
        return;
      }
      renderCalendar(date);
    });

    window.addEventListener('storage', event => {
      if (event.key === progressKey || event.key === null) syncSharedStartDate();
    });
    window.addEventListener('pageshow', event => {
      if (event.persisted) syncSharedStartDate();
    });

    document.getElementById('resetBtn').addEventListener('click', function () {
      if (confirm('Saara saved data delete ho jayega. Sure ho?')) {
        localStorage.removeItem(STORAGE_KEY);
        data = {};
        location.reload();
      }
    });
  }

  init();
})();
